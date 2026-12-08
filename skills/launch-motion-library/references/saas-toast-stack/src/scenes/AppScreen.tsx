import React from 'react';
import {C} from '../clock';

// The app is larger than the frame, so its slow pan never shows an edge.
export const APP = {x: -200, y: -120, w: 2360, h: 1340};
const SIDE = 300;

const NAV = ['Home', 'Projects', 'Files', 'Members', 'Calendar', 'Settings'];
const ROWS = [
  {name: 'Q3 report', owner: 'Avery', size: '2.4 MB', when: 'Just now', color: C.blue},
  {name: 'Launch plan', owner: 'Riley', size: '860 KB', when: '4 min ago', color: C.teal},
  {name: 'Design assets', owner: 'Jordan', size: '48 MB', when: '12 min ago', color: C.amber},
  {name: 'Roadmap draft', owner: 'Sam', size: '1.1 MB', when: '1 hour ago', color: C.rose},
  {name: 'Pricing notes', owner: 'Avery', size: '320 KB', when: 'Yesterday', color: C.green},
  {name: 'Onboarding guide', owner: 'Riley', size: '3.8 MB', when: 'Yesterday', color: C.blue},
  {name: 'Research summary', owner: 'Jordan', size: '640 KB', when: 'Monday', color: C.teal},
  {name: 'Team handbook', owner: 'Sam', size: '5.2 MB', when: 'Last week', color: C.amber},
];

const abs = (x: number, y: number, w: number, h: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});

export const AppScreen: React.FC = () => {
  // Content starts inside the frame, past the overscan.
  const ox = -APP.x;
  const oy = -APP.y;
  const mainX = ox + SIDE + 56;
  const mainW = 1340;
  return (
    <div style={{...abs(APP.x, APP.y, APP.w, APP.h), background: C.app}}>
      <div style={{...abs(0, 0, ox + SIDE, APP.h), background: C.side, borderRight: `1px solid ${C.line}`}} />
      <div style={{...abs(ox + 32, oy + 40, 240, 40), display: 'flex', alignItems: 'center', gap: 14}}>
        <div style={{width: 36, height: 36, borderRadius: 10, background: C.ink}} />
        <div style={{fontSize: 21, fontWeight: 600, color: C.ink}}>Workspace</div>
      </div>
      {NAV.map((label, k) => (
        <div
          key={label}
          style={{
            ...abs(ox + 20, oy + 120 + k * 52, SIDE - 40, 44),
            borderRadius: 10,
            background: k === 2 ? '#FFFFFF' : 'transparent',
            boxShadow: k === 2 ? '0 1px 2px rgba(16,22,34,0.08)' : 'none',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '0 14px',
            boxSizing: 'border-box',
            fontSize: 18,
            fontWeight: k === 2 ? 600 : 500,
            color: k === 2 ? C.ink : C.ink2,
          }}
        >
          <div style={{width: 18, height: 18, borderRadius: 5, border: `2px solid ${k === 2 ? C.ink : C.muted}`}} />
          {label}
        </div>
      ))}

      <div style={{...abs(mainX, oy + 44, 800, 44), fontSize: 34, fontWeight: 700, color: C.ink, letterSpacing: -0.6}}>Project Atlas</div>
      <div style={{...abs(mainX, oy + 96, 800, 26), fontSize: 18, color: C.ink2}}>Files shared with 6 members</div>

      <div style={{...abs(mainX, oy + 150, 520, 52), borderRadius: 12, background: '#FFFFFF', border: `1px solid ${C.line}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 18px', gap: 12, fontSize: 17, color: C.muted}}>
        <svg width={20} height={20} viewBox="0 0 20 20">
          <circle cx={8.5} cy={8.5} r={6} fill="none" stroke={C.muted} strokeWidth={2} />
          <path d="M13 13 L18 18" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
        </svg>
        Search files
      </div>
      <div style={{...abs(mainX + 540, oy + 150, 150, 52), borderRadius: 12, background: C.ink, color: '#FFFFFF', fontSize: 17, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Upload</div>

      <div style={{...abs(mainX, oy + 236, mainW, 64 + ROWS.length * 72), background: '#FFFFFF', border: `1px solid ${C.line}`, borderRadius: 16, overflow: 'hidden', boxSizing: 'border-box'}}>
        <div style={{display: 'flex', height: 64, alignItems: 'center', padding: '0 28px', fontSize: 15, fontWeight: 600, color: C.muted, borderBottom: `1px solid ${C.line}`}}>
          <div style={{flex: 3}}>Name</div>
          <div style={{flex: 1.4}}>Owner</div>
          <div style={{flex: 1}}>Size</div>
          <div style={{flex: 1.2}}>Updated</div>
        </div>
        {ROWS.map((r, k) => (
          <div key={r.name} style={{display: 'flex', height: 72, alignItems: 'center', padding: '0 28px', fontSize: 18, color: C.ink, borderBottom: `1px solid ${C.rowAlt}`}}>
            <div style={{flex: 3, display: 'flex', alignItems: 'center', gap: 16, fontWeight: 500}}>
              <div style={{width: 36, height: 36, borderRadius: 9, background: r.color, opacity: 0.18}} />
              {r.name}
            </div>
            <div style={{flex: 1.4, color: C.ink2}}>{r.owner}</div>
            <div style={{flex: 1, color: C.ink2, fontVariantNumeric: 'tabular-nums'}}>{r.size}</div>
            <div style={{flex: 1.2, color: C.ink2}}>{r.when}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
