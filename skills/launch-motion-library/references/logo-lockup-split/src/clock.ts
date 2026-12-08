// The one clock. Every layer reads the same t (seconds of the whole film).
export const FPS = 30;
export const DURATION = 5;

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const outCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const inOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const inOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;
export const ramp = (t: number, a: number, b: number, ease: (x: number) => number = outCubic) =>
  ease(clamp((t - a) / (b - a)));

export const CUE = {
  pop: 0.4, // the mark pops in at the center
  slide: [1.5, 2.3], // the mark slides to its place in the lockup
  open: [1.65, 2.55], // the wordmark opens from behind the mark
  tagline: 2.8,
} as const;
