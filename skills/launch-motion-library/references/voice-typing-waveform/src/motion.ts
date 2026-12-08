import { interpolate } from "remotion";

import { GLIDE } from "./easing";

type Ease = (progress: number) => number;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Every length is in seconds; this is the only place a second becomes a frame count. */
export const frames = (seconds: number) => Math.round(seconds * FPS);

/** `from` before `range[0]`, `to` after `range[1]`, and the eased value between. */
export function tween(t: number, range: readonly [number, number], from: number, to: number, easing: Ease = GLIDE) {
  return interpolate(t, [range[0], range[1]], [from, to], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/** 0 before `start`, 1 after `start + seconds`. */
export const progress = (t: number, start: number, seconds: number, easing: Ease = GLIDE) =>
  tween(t, [start, start + seconds], 0, 1, easing);

export const mix = (a: number, b: number, amount: number) => a + (b - a) * amount;

/** A smooth value noise in [-1, 1], the same for the same arguments on every frame. */
export function noise(x: number, seed = 0) {
  const hash = (n: number) => {
    const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const i = Math.floor(x);
  const f = x - i;
  const u = f * f * (3 - 2 * f);
  return (hash(i) * (1 - u) + hash(i + 1) * u) * 2 - 1;
}

/** The pastel inks a fresh letter is written in before it dries to black, cycled every three letters. */
export const FRESH_INKS = ["#e3a3e8", "#a9b2f0", "#8fc7d8", "#b4d46e"] as const;
export const INK = "#1c1c1c";

/** How long a letter keeps its fresh colour before it turns to ink. */
export const DRY = 0.16;
