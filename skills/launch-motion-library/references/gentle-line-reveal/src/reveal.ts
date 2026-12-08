import type {CSSProperties} from 'react';
import {clamp, inCubic, outCubic} from './clock';

// One look for every line in the film. Change it here, never per word.
export const REVEAL = {
  inDur: 0.5, // seconds from invisible to rest
  outDur: 0.3, // exits are faster than entrances
  blur: 4, // px of blur at the start of the entrance and the end of the exit
  rise: 6, // px the line rises while it appears
  exitRise: 6, // px the line keeps rising while it leaves
};

// Style for a whole line that enters at `inAt` and leaves at `outAt` (seconds on the global clock).
// The whole line gets the same values at the same time: no letter or word stagger.
export function lineStyle(t: number, inAt: number, outAt = Infinity, r = REVEAL): CSSProperties {
  const a = outCubic(clamp((t - inAt) / r.inDur));
  const b = inCubic(clamp((t - outAt) / r.outDur));
  const opacity = a * (1 - b);
  const y = (1 - a) * r.rise - b * r.exitRise;
  const blur = (1 - a) * r.blur + b * r.blur;
  return {
    opacity,
    transform: `translate3d(0, ${y.toFixed(3)}px, 0)`,
    // Remove the filter at rest. A left-over blur(0.001px) keeps the text on a soft layer.
    filter: blur > 0.01 ? `blur(${blur.toFixed(3)}px)` : 'none',
    visibility: opacity <= 0 ? 'hidden' : 'visible',
  };
}
