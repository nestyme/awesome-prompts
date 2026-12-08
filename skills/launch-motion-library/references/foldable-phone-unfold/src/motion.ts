import { Easing, interpolate } from "remotion";

export const FPS = 60;
export const frames = (seconds: number) => Math.round(seconds * FPS);

/** The camera's curve: slow off the mark, long soft landing. */
export const GLIDE = Easing.bezier(0.65, 0, 0.25, 1);

type Ease = (progress: number) => number;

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

/**
 * A spring from 0 to 1 over a move, for `interpolate`'s `easing`. `bounce` is how far past its target
 * it carries, as a share of the move. The last thousandth is eased out so the value lands on 1.
 */
export function springEasing(bounce: number): Ease {
  const rest = 0.001;
  const log = Math.log(bounce);
  const damping = -log / Math.sqrt(Math.PI ** 2 + log ** 2);
  const decay = -Math.log(rest);
  const ringing = (decay / damping) * Math.sqrt(1 - damping ** 2);
  const position = (p: number) =>
    1 - Math.exp(-decay * p) * (Math.cos(ringing * p) + (decay / ringing) * Math.sin(ringing * p));
  const smooth = (p: number) => p ** 3 * (10 - 15 * p + 6 * p ** 2);
  const miss = 1 - position(1);
  return (p) => (p <= 0 ? 0 : p >= 1 ? 1 : position(p) + miss * smooth(p));
}

/** 8% past the target, 90% of the way in the first fifth of the move. */
export const SPRING = springEasing(0.08);

/** The pastel inks a fresh letter is written in before it dries to black. */
export const FRESH_INKS = ["#e3a3e8", "#a9b2f0", "#8fc7d8", "#b4d46e"] as const;
export const INK = "#1c1c1c";

/** How long a letter keeps its fresh colour before it turns to ink. */
export const DRY = 0.16;
