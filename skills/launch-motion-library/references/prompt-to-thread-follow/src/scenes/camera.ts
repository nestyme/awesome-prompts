import {H, W} from '../clock';

// No push: the stage stays at scale 1.0. A constant-speed zoom reads as a slow creep and shimmers live text.
export const pushScale = (_t: number, _from: number) => 1.0;

// How quickly the camera catches its target. Higher is tighter and faster.
export const FOLLOW_OMEGA = 2.5;
const STEPS_PER_S = 240;

// Target between keys: a straight glide from one key to the next, held after the last key.
const targetAt = (t: number, keys: [number, number][]) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [ta, ya] = keys[i - 1];
    const [tb, yb] = keys[i];
    if (t < tb) return ya + ((yb - ya) * (t - ta)) / (tb - ta);
  }
  return keys[keys.length - 1][1];
};

// A critically damped spring that chases the gliding target. It is integrated from t = 0 on every
// frame with a fixed step, so any frame renders the same value in any order and on any worker.
// The result is rounded to whole pixels so text never sits on a sub-pixel position.
export function follow(t: number, keys: [number, number][], omega = FOLLOW_OMEGA) {
  const dt = 1 / STEPS_PER_S;
  const n = Math.round(t * STEPS_PER_S);
  let y = keys[0][1];
  let v = 0;
  for (let i = 0; i < n; i++) {
    const a = omega * omega * (targetAt(i * dt, keys) - y) - 2 * omega * v;
    v += a * dt;
    y += v * dt;
  }
  return Math.round(y);
}

// Transform for a world layer that puts world point (x, y) at the screen center at scale s.
export const frame = (x: number, y: number, s: number) =>
  `translate(${Math.round(W / 2 - x * s)}px, ${Math.round(H / 2 - y * s)}px) scale(${s.toFixed(5)})`;
