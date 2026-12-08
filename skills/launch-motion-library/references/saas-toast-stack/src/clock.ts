import {loadFont} from '@remotion/google-fonts/Inter';

export const {fontFamily: INTER} = loadFont('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});

export const FPS = 30;
export const W = 1920;
export const H = 1080;

export type Ease = (x: number) => number;
export const linear: Ease = (x) => x;
export const outCubic: Ease = (x) => 1 - Math.pow(1 - x, 3);
export const inOutCubic: Ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const inOutSine: Ease = (x) => -(Math.cos(Math.PI * x) - 1) / 2;

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Eased value from `from` to `to` while t runs from a to b. Holds the end values outside [a, b].
export function ramp(t: number, a: number, b: number, from = 0, to = 1, ease: Ease = outCubic) {
  if (t <= a) return from;
  if (t >= b) return to;
  return from + (to - from) * ease((t - a) / (b - a));
}

// Camera: the stage point (x, y) lands at the frame center, scaled by s.
export type Shot = {t: number; x: number; y: number; s: number};

export function camera(t: number, shots: Shot[], ease: Ease = inOutCubic): Shot {
  if (t <= shots[0].t) return shots[0];
  for (let i = 1; i < shots.length; i++) {
    const a = shots[i - 1];
    const b = shots[i];
    if (t < b.t) {
      const k = ease((t - a.t) / (b.t - a.t));
      return {t, x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), s: mix(a.s, b.s, k)};
    }
  }
  return shots[shots.length - 1];
}

// Use with transformOrigin '0 0' on a full-frame layer.
export const cameraTransform = (c: Shot) =>
  `translate(${W / 2 - c.x * c.s}px, ${H / 2 - c.y * c.s}px) scale(${c.s})`;

export const DURATION_S = 6;
export const DURATION_FRAMES = Math.round(DURATION_S * FPS);

// Every beat, in seconds.
export const CUE = {
  firstToast: 0.45, // the first toast starts to enter
  every: 0.8, // one new toast per this many seconds
  enter: 0.55, // slide-in length
  push: 0.5, // older toasts step back over this long
  iconDelay: 0.18, // icon ring starts after the toast starts
  iconDraw: 0.45, // ring draw, then the glyph draws in the same length
  bar: 2.6, // progress bar fills over this long
};

export const C = {
  bg: '#E9EDF3',
  app: '#F7F8FA',
  side: '#EEF1F5',
  line: '#DDE2EA',
  rowAlt: '#F1F3F7',
  ink: '#151A22',
  ink2: '#5B6474',
  muted: '#8A93A3',
  toast: '#161A21',
  toastLine: '#2A303B',
  toastInk: '#F4F6F9',
  toastInk2: '#9AA3B2',
  blue: '#3B82F6',
  green: '#22C55E',
  amber: '#F59E0B',
  teal: '#14B8A6',
  rose: '#F43F5E',
};
