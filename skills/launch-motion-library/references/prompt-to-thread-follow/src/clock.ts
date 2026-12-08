import {loadFont} from '@remotion/google-fonts/Inter';

export const SANS = loadFont('normal', {weights: ['400', '500', '600'], subsets: ['latin']}).fontFamily;

export const FPS = 30;
export const LENGTH_S = 8;
export const W = 1920;
export const H = 1080;

export type Ease = (x: number) => number;
export const linear: Ease = (x) => x;
export const outCubic: Ease = (x) => 1 - (1 - x) ** 3;
export const inOutCubic: Ease = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

export const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

// Eased value from `from` to `to` while t runs from a to b; holds the end values outside [a, b].
export function ramp(t: number, a: number, b: number, from = 0, to = 1, ease: Ease = outCubic) {
  return mix(from, to, ease(clamp((t - a) / (b - a))));
}

// 0 -> 1 -> 0 over `len` seconds from `at`. Exactly 0 outside.
export const bump = (t: number, at: number, len: number) => {
  const k = (t - at) / len;
  return k <= 0 || k >= 1 ? 0 : Math.sin(Math.PI * k);
};

// A blur that is exactly 'none' once it reaches zero.
export const blurOf = (px: number) => (px > 0.05 ? `blur(${px.toFixed(2)}px)` : 'none');

// Every beat of the film, in seconds.
export const CUE = {
  fieldIn: 0.1,
  type: 0.4,
  typeEnd: 1.95,
  send: 2.1,
  morphEnd: 2.65,
  avatar: 2.4,
  head: 2.55,
  check: 2.85,
  checkStep: 0.3,
  checkDone: 0.35,
  cardIn: 3.85,
  rows: 4.1,
  rowStep: 0.25,
  ready: 5.45,
  fade: 6.05,
  fadeEnd: 6.55,
  field2: 6.45,
  type2: 6.8,
  type2End: 7.7,
};

export const C = {
  bg: '#f2f3f6',
  card: '#ffffff',
  ink: '#16171b',
  dim: '#6b6f78',
  faint: '#a4a8b1',
  line: 'rgba(20,22,30,0.08)',
  bubble: '#e6e9ef',
  accent: '#3d63f5',
  accentSoft: 'rgba(61,99,245,0.12)',
  green: '#1f9d63',
  greenSoft: 'rgba(31,157,99,0.12)',
};
