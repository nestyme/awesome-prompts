import { Easing } from "remotion";

/** Decelerating curve for entrances. */
export const EXPO_OUT = Easing.bezier(0.16, 1, 0.3, 1);
/** Softer decelerating curve for larger objects. */
export const SOFT_OUT = Easing.bezier(0.22, 1, 0.36, 1);
/** Accelerating curve for exits. */
export const EXPO_IN = Easing.bezier(0.7, 0, 0.84, 0);
/** A gentle start and a long, soft landing, so a move never starts or stops on a visible step. */
export const GLIDE = Easing.bezier(0.65, 0, 0.25, 1);

/** How far from its target a spring may still be when its seconds are up, as a share of the move. */
const REST = 0.001;

/** 0 to 1 with no speed and no acceleration at either end. */
const smooth = (progress: number) => progress ** 3 * (10 - 15 * progress + 6 * progress ** 2);

function underdamped(bounce: number) {
  const log = Math.log(bounce);
  const damping = -log / Math.sqrt(Math.PI ** 2 + log ** 2);
  const decay = -Math.log(REST);
  const ringing = (decay / damping) * Math.sqrt(1 - damping ** 2);
  return (progress: number) =>
    1 - Math.exp(-decay * progress) * (Math.cos(ringing * progress) + (decay / ringing) * Math.sin(ringing * progress));
}

function critical() {
  // Solves (1 + rate) * e^-rate = REST for the rate, by Newton's method on its logarithm.
  let rate = 10;
  for (let step = 0; step < 32; step++) rate += ((Math.log1p(rate) - rate - Math.log(REST)) * (1 + rate)) / rate;
  return (progress: number) => 1 - Math.exp(-rate * progress) * (1 + rate * progress);
}

/**
 * A spring from 0 to 1, as an `interpolate` easing. The move's seconds are where it comes to rest;
 * the last thousandth is eased out over the whole move, so the value lands on 1 instead of stepping.
 *
 * `bounce` is how far past its target it carries, as a share of the move. 0 for anything that meets a stop.
 */
export function springEasing(bounce: number): (progress: number) => number {
  if (!(bounce >= 0 && bounce < 1)) throw new RangeError(`bounce must be in [0, 1), got ${bounce}`);
  const position = bounce === 0 ? critical() : underdamped(bounce);
  const miss = 1 - position(1);
  return (progress) => {
    if (progress <= 0) return 0;
    if (progress >= 1) return 1;
    return position(progress) + miss * smooth(progress);
  };
}

/** 8% past the target, 90% of the way after about a fifth of the move. */
export const SPRING = springEasing(0.08);
