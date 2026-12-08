import { Easing } from "remotion";

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const progress = (frame: number, start: number, duration: number): number => {
  if (duration <= 0) return frame >= start ? 1 : 0;
  return clamp01((frame - start) / duration);
};

export const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const SOFT_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const GLIDE = Easing.bezier(0.65, 0, 0.25, 1);
export const POINTER = Easing.bezier(0.3, 0.05, 0.3, 1);
export const BACK_OUT = Easing.bezier(0.34, 1.56, 0.64, 1);

export const easeRange = (
  frame: number,
  start: number,
  duration: number,
  ease: (t: number) => number = EXPO_OUT
): number => {
  const p = progress(frame, start, duration);
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  return ease(p);
};
