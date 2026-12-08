import React from 'react';
import {C, CUE, inOutCubic, ramp} from '../clock';
import {TOGGLE, tabCenter} from './layout';

type P = {x: number; y: number};
type Glide = {a: number; b: number; from: P; to: P; bend: number};

const toggleTip = {x: TOGGLE.x + 6, y: TOGGLE.y};

const GLIDES: Glide[] = [
  {a: 0.2, b: 1.12, from: {x: 1560, y: 1010}, to: tabCenter(1), bend: -140},
  {a: 1.52, b: 2.24, from: tabCenter(1), to: tabCenter(2), bend: 50},
  {a: 2.62, b: 3.34, from: tabCenter(2), to: tabCenter(3), bend: 50},
  {a: 3.72, b: 4.34, from: tabCenter(3), to: toggleTip, bend: -90},
  {a: 4.76, b: 5.7, from: toggleTip, to: {x: 1300, y: 760}, bend: 80},
];

// Quadratic curve with the control point pushed sideways by `bend` px from the chord middle.
function along(g: Glide, k: number): P {
  const mx = (g.from.x + g.to.x) / 2;
  const my = (g.from.y + g.to.y) / 2;
  const dx = g.to.x - g.from.x;
  const dy = g.to.y - g.from.y;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx + (-dy / len) * g.bend;
  const cy = my + (dx / len) * g.bend;
  const u = 1 - k;
  return {x: u * u * g.from.x + 2 * u * k * cx + k * k * g.to.x, y: u * u * g.from.y + 2 * u * k * cy + k * k * g.to.y};
}

export function cursorAt(t: number): P {
  for (let i = 0; i < GLIDES.length; i++) {
    const g = GLIDES[i];
    if (t < g.a) return i === 0 ? g.from : GLIDES[i - 1].to;
    if (t <= g.b) return along(g, inOutCubic((t - g.a) / (g.b - g.a)));
  }
  return GLIDES[GLIDES.length - 1].to;
}

const ALL_CLICKS = [...CUE.clicks, CUE.toggleClick];

export const Cursor: React.FC<{t: number}> = ({t}) => {
  const p = cursorAt(t);
  const press = ALL_CLICKS.reduce((m, c) => Math.max(m, ramp(t, c, c + 0.07) - ramp(t, c + 0.07, c + 0.26)), 0);
  const scale = 1 - 0.1 * press;
  const show = ramp(t, CUE.cursorIn, CUE.cursorIn + 0.3);
  return (
    <>
      {ALL_CLICKS.map((c, i) => {
        const k = ramp(t, c, c + 0.55);
        if (k <= 0 || k >= 1) return null;
        const at = cursorAt(c);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: at.x - 40,
              top: at.y - 40,
              width: 80,
              height: 80,
              borderRadius: 40,
              border: `2px solid ${C.accent}`,
              transform: `scale(${0.15 + 0.85 * k})`,
              opacity: 0.55 * (1 - k),
            }}
          />
        );
      })}
      <svg
        width={30}
        height={34}
        viewBox="0 0 30 34"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate(${p.x - 3}px, ${p.y - 2}px) scale(${scale})`,
          transformOrigin: '3px 2px',
          opacity: show,
          filter: 'drop-shadow(0 4px 8px rgba(16,24,40,0.22))',
        }}
      >
        <path d="M3 2 L3 26 L9.5 20 L14 31 L18.5 29 L14 18.5 L23 18.5 Z" fill="#111827" stroke="#FFFFFF" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </>
  );
};
