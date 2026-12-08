#!/usr/bin/env node
// Clipped-text check for a Remotion film, without the Studio. Run it from the film folder (it uses the
// film's own remotion packages).
//
//   node <library>/checks/clip-guard/render-clip-check.mjs src/index.ts Film --at 2.4,6.2,9.8 [--every 0.5] [--gap-x 24 --gap-y 16]
//
// The film wraps its shots like this (copy ClipGuard.tsx, clip-scan.js and clip-scan.d.ts into src/):
//   import {getInputProps} from 'remotion';
//   <ClipGuard enabled={getInputProps().clipCheck === true} gapX={24} gapY={16}> ... </ClipGuard>
//
// For every requested second it renders one frame with the input prop clipCheck = true and collects the
// [ClipGuard] lines the film prints. It exits 1 when a text is cut by a card or a window, sits closer
// than the gap to an edge, or crosses the frame edge.
// --at   the seconds to check. Give the end of every hold: that is where the viewer reads.
// --every also check every N seconds. During a slide or a wipe text crosses the frame edge on purpose,
//        so with --every those "viewport-cut" lines are listed as notes and do not fail.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
const [entry, comp] = pos;
if (!entry || !comp) {
  console.error('usage: render-clip-check.mjs <entry> <composition> --at 2.4,6.2 [--every 0.5]');
  process.exit(2);
}
const req = createRequire(path.join(process.cwd(), 'noop.js'));
const load = async (name) => import(pathToFileURL(req.resolve(name)).href);
const {bundle} = await load('@remotion/bundler');
const {selectComposition, renderStill, openBrowser} = await load('@remotion/renderer');

const inputProps = {clipCheck: true};
const serveUrl = await bundle({entryPoint: path.resolve(entry)});
const composition = await selectComposition({serveUrl, id: comp, inputProps});
const fps = composition.fps;
const last = composition.durationInFrames - 1;
const holds = String(opt('--at', '')).split(',').filter(Boolean).map(Number);
const every = opt('--every') ? Number(opt('--every')) : null;
const frames = new Map();
for (const s of holds) frames.set(Math.min(last, Math.round(s * fps)), 'hold');
if (every) for (let s = 0; s * fps <= last; s += every) if (!frames.has(Math.round(s * fps))) frames.set(Math.round(s * fps), 'sample');
if (!frames.size) for (let s = 0.5; s * fps <= last; s += 1) frames.set(Math.round(s * fps), 'sample');

const browser = await openBrowser('chrome');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'clip-check-'));
const fails = [];
const notes = [];
try {
  for (const [frame, kind] of [...frames.entries()].sort((a, b) => a[0] - b[0])) {
    const lines = [];
    await renderStill({
      serveUrl, composition, frame, inputProps, puppeteerInstance: browser, scale: 0.5, logLevel: 'error',
      output: path.join(tmp, `f${frame}.png`),
      onBrowserLog: (log) => {
        if (log.text.includes('[ClipGuard]')) lines.push(log.text.replace(/^.*\[ClipGuard\]/, '').trim());
      },
    });
    for (const l of lines) {
      const text = `${(frame / fps).toFixed(2)} s  ${l}`;
      if (kind === 'sample' && l.includes('viewport-cut')) notes.push(text);
      else fails.push(text);
    }
  }
} finally {
  await browser.close({silent: true}).catch(() => {});
  fs.rmSync(tmp, {recursive: true, force: true});
}
console.log(`clip check: ${comp}, ${frames.size} frames (${holds.length} holds)`);
// one line per problem: the first second it shows, and on how many checked frames
const group = (list) => {
  const m = new Map();
  for (const l of list) {
    const key = l.replace(/^[0-9.]+ s\s+frame \d+: /, '');
    const at = l.split(' s')[0];
    if (!m.has(key)) m.set(key, {at, n: 0});
    m.get(key).n++;
  }
  return [...m.entries()].map(([k, v]) => `from ${v.at} s, on ${v.n} checked frame(s): ${k}`);
};
const failLines = group(fails);
for (const n of group(notes)) console.log('note  ' + n);
for (const f of failLines) console.log('FAIL  ' + f);
if (fails.length) {
  console.log(`${failLines.length} problem(s). Give every text 24 px to the sides and 16 px to the top and bottom of its card, and let no window cut a word.`);
  process.exit(1);
}
console.log('OK: no text is cut, and every text keeps its gap to the card edge.');
