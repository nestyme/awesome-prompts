import React from 'react';
import {C, CUE, ramp} from '../clock';

// Near layer: small status chips. They move most with the camera, which sells the depth.
const CHIPS = [
  {x: 230, y: 230, w: 250, label: 'Synced 2m ago', dot: C.green},
  {x: 1470, y: 250, w: 230, label: '3 editors here', dot: C.accent},
  {x: 260, y: 840, w: 230, label: 'Q3 report.pdf', dot: C.coral},
  {x: 1480, y: 860, w: 220, label: 'Up 18% this week', dot: C.teal},
];

export const Chips: React.FC<{t: number}> = ({t}) => (
  <>
    {CHIPS.map((c, i) => {
      const k = ramp(t, CUE.chipsIn + i * 0.12, CUE.chipsIn + i * 0.12 + 0.5);
      const bob = Math.sin(t * 1.3 + i * 1.7) * 6;
      return (
        <div
          key={c.label}
          style={{
            position: 'absolute',
            left: c.x,
            top: c.y,
            width: c.w,
            height: 56,
            borderRadius: 14,
            background: 'rgba(255,255,255,0.96)',
            border: `1px solid ${C.line}`,
            boxShadow: '0 18px 40px rgba(15,23,42,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            paddingLeft: 18,
            boxSizing: 'border-box',
            fontSize: 17,
            fontWeight: 500,
            color: C.ink,
            opacity: k,
            transform: `translateY(${(bob + 16 * (1 - k)).toFixed(2)}px)`,
          }}
        >
          <div style={{width: 10, height: 10, borderRadius: 5, background: c.dot}} />
          {c.label}
        </div>
      );
    })}
  </>
);
