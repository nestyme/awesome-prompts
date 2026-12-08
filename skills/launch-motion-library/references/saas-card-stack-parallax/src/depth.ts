import {clamp} from './clock';

// Maps a stack depth (0 = front card, 1 = one slot back, fractions allowed) to its look.
// `spread` 0 keeps the stack tight, 1 fans it out.
export function depthLook(d: number, spread: number) {
  const gap = 30 + 34 * spread;
  const blur = Math.max(0, d - 0.2) * 1.1;
  const lift = clamp(1 - d / 4);
  return {
    scale: 1 - 0.06 * d,
    y: -gap * d,
    x: 26 * spread * d,
    rotate: -2.2 * spread * d,
    blur,
    filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none',
    shadow: `0 ${Math.round(8 + 22 * lift)}px ${Math.round(24 + 40 * lift)}px rgba(15,23,42,${(0.05 + 0.1 * lift).toFixed(3)})`,
    opacity: clamp(4.4 - d),
    z: 100 - Math.round(d * 10),
  };
}
