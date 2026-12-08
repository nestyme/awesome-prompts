#!/usr/bin/env node
// Plays Remotion compositions in a running Remotion Studio and collects the ClipGuard warnings.
//
//   npx remotion studio src/index.ts --port <PORT> --no-open    (in the film project, keep it running;
//   pick a free port of your own: another film may already run a Studio on 3123, and you would check its film)
//   node checks/clip-guard/studio-clip-check.mjs http://localhost:<PORT> Film [OtherComposition ...] [--seconds 12]
//
// For each composition it opens the Studio page, presses play, waits --seconds (default 10, set it to the
// film length), and prints every [ClipGuard] line. Exits 1 when there is any. The film must wrap its
// shots in <ClipGuard> (ClipGuard.tsx). A render does not print the warnings, so use the Studio.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath, pathToFileURL} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const si = args.indexOf('--seconds');
const seconds = si >= 0 ? Number(args[si + 1]) : 10;
const pos = args.filter((a, i) => !a.startsWith('--') && (si < 0 || i !== si + 1));
const [studio, ...comps] = pos;
if (!studio || !comps.length) {
  console.error('usage: node studio-clip-check.mjs <studio URL> <composition id> [...] [--seconds N]');
  process.exit(2);
}
const chrome = [process.env.CHROME_PATH, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Chromium.app/Contents/MacOS/Chromium', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((p) => p && fs.existsSync(p));
let pptr = null;
for (const base of [path.join(HERE, '..'), process.cwd()]) {
  try {
    pptr = await import(pathToFileURL(createRequire(path.join(base, 'noop.js')).resolve('puppeteer-core')).href);
    break;
  } catch {}
}
if (!pptr || !chrome) {
  console.error(!pptr ? 'puppeteer-core is missing. Run: cd checks && npm install' : 'no Chrome found: set CHROME_PATH');
  process.exit(2);
}
const browser = await (pptr.default ?? pptr).launch({executablePath: chrome, headless: true});
let total = 0;
try {
  for (const comp of comps) {
    const page = await browser.newPage();
    await page.setViewport({width: 1600, height: 1000});
    const lines = [];
    page.on('console', (m) => m.text().includes('[ClipGuard]') && lines.push(m.text()));
    await page.goto(`${studio.replace(/\/$/, '')}/${comp}`, {waitUntil: 'load'});
    await new Promise((r) => setTimeout(r, 6000)); // the Studio bundles and mounts the composition
    await page.keyboard.press('Space');
    await new Promise((r) => setTimeout(r, seconds * 1000 + 600));
    const seen = await page.evaluate(() => [...new Set(window.__clipGuardFrames ?? [])].length);
    console.log(`${comp}: ${seen} distinct frames scanned`);
    console.log(`${comp}: ${lines.length} warning(s)`);
    for (const l of lines) console.log('  ' + l);
    total += lines.length;
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(total ? `FAIL ${total} clipped or squeezed text warning(s)` : 'OK');
process.exit(total ? 1 : 0);
