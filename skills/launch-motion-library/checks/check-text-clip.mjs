#!/usr/bin/env node
// Clipped text check for an HTML film or a page used in a film.
//
//   node check-text-clip.mjs <page.html | URL> [--times 0,1,2.5 | --every 0.25 --duration 4]
//        [--gap 16] [--gap-x 24 --gap-y 16] [--size 1920x1080] [--focus SELECTOR] [--shots DIR] [--strict]
//
// Opens the page in the installed Chrome (puppeteer-core, or playwright when that is what is installed).
// For every time it calls window.setTime(t) when the page has it, waits two frames, and checks every
// visible text run and every small svg or img (icons, arrows):
//   FAIL cut           the text crosses the edge of its clipping box (overflow hidden or clip, clip-path, mask)
//   FAIL outside-card  the text crosses the edge of a card (border radius with a background, border or shadow)
//   FAIL tight         the text is closer than the gap to the edge of a clipping box or card of 160 x 80 CSS px
//                      or more. The gap is in that box's own CSS px, so a card keeps the rule at every zoom.
//   FAIL viewport-cut  the text crosses the edge of the frame
//   note hidden        the text is entirely outside a clipping box or the frame (fails with --strict)
// Every clipping box and card above the text is checked, nearest first. Exits 1 on any FAIL.
// --focus limits the check to text inside a selector, for example the card that the camera zooms into,
// so it can run at every frame of the move while neighbors slide out through the window edge.
// --shots writes one PNG per failing time with the text outlined in red and its box in blue.
// Install once: cd checks && npm install (adds puppeteer-core, no browser download). Set CHROME_PATH if
// Chrome is not in a usual place.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL, fileURLToPath} from 'node:url';
import {scanClippedText} from './clip-guard/clip-scan.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
if (!args[0] || args[0].startsWith('-')) {
  console.error(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 24).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(2);
}
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i > 0 && i + 1 < args.length ? args[i + 1] : fallback;
};
const target = /^(https?|file):/.test(args[0]) ? args[0] : pathToFileURL(path.resolve(args[0].split('?')[0])).href + (args[0].includes('?') ? '?' + args[0].split('?')[1] : '');
const gap = Number(opt('--gap', 16));
const gapX = Number(opt('--gap-x', gap));
const gapY = Number(opt('--gap-y', gap));
const [vw, vh] = opt('--size', '1920x1080').split('x').map(Number);
const focus = opt('--focus', null);
const shots = opt('--shots', null);
const strict = args.includes('--strict');
let times;
if (opt('--times')) times = opt('--times').split(',').map(Number);
else if (opt('--every')) {
  const step = Number(opt('--every'));
  const dur = Number(opt('--duration', 0));
  times = [];
  for (let t = 0; t <= dur + 1e-9; t += step) times.push(Math.round(t * 1000) / 1000);
} else times = [0];

function findChrome() {
  return [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].find((p) => p && fs.existsSync(p));
}

async function load(name) {
  for (const base of [HERE, process.cwd()]) {
    try {
      const req = createRequire(path.join(base, 'noop.js'));
      return await import(pathToFileURL(req.resolve(name)).href);
    } catch {}
  }
  try {
    return await import(name);
  } catch {}
  return null;
}

async function openBrowser() {
  const chrome = findChrome();
  const pptr = await load('puppeteer-core');
  if (pptr) {
    if (!chrome) throw new Error('no Chrome found: set CHROME_PATH');
    const browser = await (pptr.default ?? pptr).launch({executablePath: chrome, headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb']});
    const page = await browser.newPage();
    await page.setViewport({width: vw, height: vh, deviceScaleFactor: 1});
    return {browser, page, goto: (u) => page.goto(u, {waitUntil: 'load'}), shot: (p) => page.screenshot({path: p})};
  }
  const pw = await load('playwright');
  if (pw) {
    const browser = await (pw.chromium ?? pw.default.chromium).launch(chrome ? {executablePath: chrome} : {});
    const page = await browser.newPage({viewport: {width: vw, height: vh}});
    return {browser, page, goto: (u) => page.goto(u, {waitUntil: 'load'}), shot: (p) => page.screenshot({path: p})};
  }
  throw new Error('neither puppeteer-core nor playwright is installed. Run: cd checks && npm install');
}

const {browser, page, goto, shot} = await openBrowser();
let exit = 0;
try {
  await goto(target);
  await page.evaluate(() => document.fonts && document.fonts.ready);
  const hasSetTime = await page.evaluate(() => typeof window.setTime === 'function');
  if (!hasSetTime && times.length > 1) {
    console.log('note: the page has no window.setTime(t); checking it once as loaded');
    times = [times[0]];
  }
  const scanSrc = scanClippedText.toString();
  const found = new Map();
  let items = 0;
  for (const t of times) {
    const res = await page.evaluate(
      async ({src, t, hasSetTime, o}) => {
        if (hasSetTime) await window.setTime(t);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        const scan = new Function(`return (${src})`)();
        return scan(document.documentElement, o);
      },
      {src: scanSrc, t, hasSetTime, o: {gapX, gapY, focus}},
    );
    items = Math.max(items, res.items);
    const failing = res.issues.filter((i) => i.fail || (strict && i.kind === 'hidden'));
    for (const i of res.issues) {
      const key = `${i.kind}|${i.text}|${i.container}`;
      if (!found.has(key)) found.set(key, {...i, times: [], fail: i.fail || (strict && i.kind === 'hidden')});
      found.get(key).times.push(t);
    }
    if (shots && failing.length) {
      fs.mkdirSync(shots, {recursive: true});
      await page.evaluate((list) => {
        const layer = document.createElement('div');
        layer.id = '__clip_overlay';
        layer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647';
        for (const i of list) {
          for (const [r, c] of [[i.rect, '#ff2d2d'], [i.box, '#2d7bff']]) {
            if (!r) continue;
            const d = document.createElement('div');
            d.style.cssText = `position:absolute;left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px;outline:3px solid ${c};outline-offset:0`;
            layer.appendChild(d);
          }
        }
        document.body.appendChild(layer);
      }, failing);
      const file = path.join(shots, `clip-t${String(t).replace('.', '_')}.png`);
      await shot(file);
      await page.evaluate(() => document.getElementById('__clip_overlay')?.remove());
    }
  }
  const all = [...found.values()];
  const fails = all.filter((i) => i.fail);
  const notes = all.filter((i) => !i.fail);
  const fmtTimes = (ts) => (hasSetTime ? ` at t=${ts.join(',')}` : '');
  const fmtGaps = (g) => (g ? ` gaps px: left ${g.left}, right ${g.right}, top ${g.top}, bottom ${g.bottom}` : '');
  for (const i of notes) console.log(`note ${i.kind.padEnd(12)} "${i.text}" in ${i.container}${fmtTimes(i.times)}`);
  for (const i of fails) console.log(`FAIL ${i.kind.padEnd(12)} "${i.text}" ${i.edges.join('+')} of ${i.container}${fmtTimes(i.times)}.${fmtGaps(i.gaps)}`);
  console.log(`checked ${items} text runs and icons at ${times.length} time(s), gap ${gapX} px left and right, ${gapY} px top and bottom`);
  if (fails.length) {
    console.log(`${fails.length} problem(s). Give the card room: padding inside the card, and a crop that includes that padding.`);
    exit = 1;
  } else console.log('OK');
} finally {
  await browser.close();
}
process.exit(exit);
