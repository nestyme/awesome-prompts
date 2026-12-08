// Owner's zoom rule, checked on the same camera functions that draw the film, at every frame:
// at most 2 zooms, the next starts at least 4 s after the previous one ends, each lasts 0.6 to 1.4 s,
// changes scale by at most 30%, and eases in and out (speed near zero at both ends, highest in the middle).
// This file is a template: copy it into your film's checks/ folder and point the two imports and `tracks`
// at your film's own camera functions. The approved ending's 1.08 -> 1.00 pull-back is counted like any zoom.
import {DURATION, FPS} from '../src/clock';
import {endingScale, workshopCamera} from '../src/zooms';

const tracks: Record<string, (t: number) => number> = {workshop: (t) => workshopCamera(t).scale, ending: endingScale};
type Zoom = {track: string; a: number; b: number; from: number; to: number; speeds: number[]};
const zooms: Zoom[] = [];
for (const [name, f] of Object.entries(tracks)) {
  let cur: Zoom | null = null;
  for (let i = 0; i < DURATION * FPS; i++) {
    const t = i / FPS;
    const d = Math.abs(f(t + 1 / FPS) - f(t));
    if (d > 1e-6) {
      if (!cur) cur = {track: name, a: t, b: t, from: f(t), to: f(t), speeds: []};
      cur.b = t + 1 / FPS;
      cur.to = f(t + 1 / FPS);
      cur.speeds.push(d);
    } else if (cur) {
      zooms.push(cur);
      cur = null;
    }
  }
  if (cur) zooms.push(cur);
}
// A scale that changes within a single frame is a hard cut (a new shot), not a zoom.
for (let i = zooms.length - 1; i >= 0; i--) if (zooms[i].speeds.length <= 1) zooms.splice(i, 1);
zooms.sort((x, y) => x.a - y.a);
const fails: string[] = [];
if (zooms.length > 2) fails.push(`${zooms.length} zooms, the limit is 2`);
zooms.forEach((z, i) => {
  const len = z.b - z.a;
  const amount = Math.max(z.from, z.to) / Math.min(z.from, z.to) - 1;
  const s = z.speeds;
  const peak = Math.max(...s);
  const eased = s[0] < 0.2 * peak && s[s.length - 1] < 0.2 * peak && s.indexOf(peak) > s.length * 0.3 && s.indexOf(peak) < s.length * 0.7;
  console.log(`zoom ${i + 1} (${z.track}): ${z.a.toFixed(2)} to ${z.b.toFixed(2)} s, ${len.toFixed(2)} s, scale ${z.from.toFixed(3)} to ${z.to.toFixed(3)} (${(amount * 100).toFixed(1)}%), ease in and out: ${eased ? 'yes' : 'no'}`);
  if (len < 0.6 - 1 / FPS || len > 1.4 + 1 / FPS) fails.push(`zoom ${i + 1} lasts ${len.toFixed(2)} s, outside 0.6 to 1.4 s`);
  if (amount > 0.3 + 1e-9) fails.push(`zoom ${i + 1} changes scale by ${(amount * 100).toFixed(1)}%, the limit is 30%`);
  if (!eased) fails.push(`zoom ${i + 1} is not a smooth ease in and out`);
  if (i > 0 && z.a - zooms[i - 1].b < 4) fails.push(`zoom ${i + 1} starts ${(z.a - zooms[i - 1].b).toFixed(2)} s after zoom ${i} ends, the minimum is 4 s`);
});
for (const f of fails) console.log('FAIL ' + f);
console.log(fails.length ? `${fails.length} problem(s)` : 'OK: zoom rule kept');
process.exit(fails.length ? 1 : 0);
