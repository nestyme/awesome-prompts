import React from 'react';
import {C} from '../clock';

const Ghost: React.FC<{x: number; y: number; w: number; h: number}> = ({x, y, w, h}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 20, border: `1px solid ${C.line}`, background: 'rgba(255,255,255,0.4)', padding: 28, boxSizing: 'border-box'}}>
    {[0.5, 0.8, 0.65].map((f, i) => (
      <div key={i} style={{width: `${f * 100}%`, height: 12, borderRadius: 6, background: '#E2E6EC', marginTop: i === 0 ? 0 : 18}} />
    ))}
  </div>
);

// Far layer: a dot lattice and two ghost panels, larger than the frame so pans never show an edge.
export const Backdrop: React.FC = () => (
  <div style={{position: 'absolute', left: -200, top: -200, width: 2320, height: 1480}}>
    <div style={{position: 'absolute', inset: 0, backgroundImage: `radial-gradient(${C.dot} 1.6px, transparent 1.8px)`, backgroundSize: '40px 40px'}} />
    <Ghost x={240} y={330} w={500} h={300} />
    <Ghost x={1640} y={880} w={440} h={280} />
  </div>
);
