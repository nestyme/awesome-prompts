// The one clock. Every layer reads the same t (seconds of the whole film).
export const FPS = 30;
export const DURATION = 7;

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const outCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const inOutCubic = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const inOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;

// 0..1 progress between a and b seconds, clamped, then eased.
export const ramp = (t: number, a: number, b: number, ease: (x: number) => number = inOutCubic) =>
  ease(clamp((t - a) / (b - a)));

// Camera beats in seconds. Each move starts on a beat (0.5 s grid at 120 BPM).
export const CUE = {
  windowIn: [0, 0.6],
  toChart: [0.5, 1.9],
  toRow: [2.5, 3.8],
  click: 3.6,
  toKpi: [4.5, 5.5],
  toWide: [5.5, 6.4],
} as const;
