import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, CUE, SANS, ramp} from '../timeline';
import {Mark} from './Mark';

export function EndCard({t}: {t: number}) {
  if (t < CUE.logoIn - 0.05) return null;
  const logo = ramp(t, CUE.logoIn, CUE.logoIn + 0.22);
  const url = ramp(t, CUE.urlIn, CUE.urlIn + 0.25);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 960 - 46, top: 473 - 46, opacity: logo, transform: `scale(${0.7 + 0.3 * logo})`}}>
        <Mark size={92} color="#ffffff" cut={C.bg} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 552 + (1 - url) * 12, textAlign: 'center', fontFamily: SANS, fontSize: 87, letterSpacing: -2.2, lineHeight: '100px', color: C.lavender, opacity: url}}>
        Product Router
      </div>
    </AbsoluteFill>
  );
}
