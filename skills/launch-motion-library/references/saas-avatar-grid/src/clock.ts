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
  cardIn: 0, // team card rises in
  ownerIn: 0.3, // the first member is already there
  firstJoin: 0.7, // the first new member joins
  every: 0.45, // one join per this many seconds
  reflow: 0.42, // existing tiles slide to their next slot; keep it shorter than `every`
  popDelay: 0.3, // the new tile pops once its slot is nearly free
  pop: 0.45, // outBack pop length
  joinedDelay: 0.58, // the "joined" line fades in this long after the join starts
  count: 0.35, // counter roll length, starts with the pop
};

export const C = {
  bg: '#E6EAF0',
  card: '#FFFFFF',
  line: '#E1E5EC',
  tile: '#F6F7F9',
  ink: '#131821',
  ink2: '#5A6372',
  muted: '#8B94A3',
  green: '#16A34A',
  track: '#E8ECF1',
  accent: '#2563EB',
};

// Avatar fills: no purple, enough contrast for white initials.
export const AVATAR = ['#2563EB', '#0F766E', '#D97706', '#E11D48', '#059669', '#EA580C', '#0284C7', '#B45309', '#BE123C', '#0D9488'];
