import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {sans} from './fonts';

export const paper = '#f1f2ed';
export const ink = '#1c1c1c';
export const pink = '#dfc4d7';
export const teal = '#128f86';
export const gold = '#e0a322';
export const clay = '#c86b52';

export type MiniName = 'check' | 'play' | 'rewind' | 'frame' | 'note' | 'layers' | 'block' | 'menu';

// Small line icons drawn in code, for labels inside text. Sized in em so they follow the font size.
export const Mini: React.FC<{name: MiniName; size?: number | string; style?: React.CSSProperties}> = ({name, size = '1em', style}) => {
  const g: Record<MiniName, React.ReactNode> = {
    check: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12.5l3 3 5-6" /></>,
    play: <path d="M8 5.5v13l10-6.5z" fill="currentColor" />,
    rewind: <path d="M11 6.5v11L3.5 12zM20.5 6.5v11L13 12z" fill="currentColor" />,
    frame: <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" />,
    note: <><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>,
    layers: <><rect x="4.5" y="4.5" width="15" height="15" rx="2.5" /><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor" stroke="none" /></>,
    block: <rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none" />,
    menu: <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: '-0.15em', ...style}}>
      {g[name]}
    </svg>
  );
};

export const Paper: React.FC<{children?: React.ReactNode; plain?: boolean}> = ({children, plain = false}) => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: paper,
      backgroundImage: plain ? undefined : 'radial-gradient(#ddd9cf 1.15px, transparent 1.25px)',
      backgroundSize: '22px 22px',
      overflow: 'hidden',
      color: ink,
      fontFamily: sans,
    }}
  >
    {children}
  </div>
);

export const Arrow: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <svg width={28} height={34} viewBox="0 0 28 34" style={{position: 'absolute', left: x, top: y, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
    <path d="M3 2 L3 26 L9 20.5 L15.5 31 L19.5 29 L13 18.5 L22 18.5 Z" fill="#fff" stroke="#161616" strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
);

export const TimeBadge: React.FC<{time: string}> = ({time}) => (
  <div style={{background: '#161616', color: '#fff', borderRadius: 10, padding: '12px 16px 10px', width: 168, fontFamily: sans}}>
    <div style={{fontSize: 34, fontWeight: 600, letterSpacing: -1, lineHeight: 1}}>{time}</div>
    <div style={{marginTop: 6, fontSize: 13, opacity: 0.78}}>Typical weekday</div>
  </div>
);

export const StationLabel: React.FC<{title: string; sub: string}> = ({title, sub}) => (
  <div style={{background: '#fff', borderRadius: 8, boxShadow: '0 8px 18px rgba(40,30,20,0.12)', padding: '8px 12px 9px', fontFamily: sans, color: ink, minWidth: 116}}>
    <div style={{fontSize: 20, fontWeight: 600, letterSpacing: -0.4}}>{title}</div>
    <div style={{fontSize: 16, marginTop: 1}}>{sub}</div>
  </div>
);

export const PlayerChrome: React.FC<{
  children: React.ReactNode;
  progress: number;
  cursor?: {x: number; y: number} | null;
  rewind?: boolean;
  side?: React.ReactNode;
}> = ({children, progress, cursor, rewind = false, side}) => {
  const width = 1180;
  const left = side ? 150 : 370;
  return (
    <Paper>
      <div style={{position: 'absolute', left, top: 78, width, fontSize: 20, letterSpacing: -0.2}}>Assistant-Charts-Film-Announcement.mov</div>
      <div style={{position: 'absolute', left, top: 124, width, height: 690, border: '3px solid #1a1a1a', borderRadius: 28, overflow: 'hidden', background: '#d7d3cc'}}>
        {children}
        {rewind ? (
          <div style={{position: 'absolute', right: 28, top: 26, width: 74, height: 48, borderRadius: 14, border: '3px solid #1a1a1a', background: 'rgba(255,255,255,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22}}>
            <Mini name="rewind" />
          </div>
        ) : null}
      </div>
      {side ? <div style={{position: 'absolute', left: left + width + 28, top: 150}}>{side}</div> : null}
      <Transport left={left} width={width} progress={progress} />
      {cursor ? <Arrow x={cursor.x} y={cursor.y} /> : null}
    </Paper>
  );
};

const Transport: React.FC<{left: number; width: number; progress: number}> = ({left, width, progress}) => {
  const knob = interpolate(progress, [0, 1], [210, width - 250], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left, top: 838, width, height: 78, borderRadius: 40, border: '3px solid #1a1a1a', background: '#fff', display: 'flex', alignItems: 'center', padding: '0 22px', boxSizing: 'border-box'}}>
      <div style={{fontSize: 22, width: 28}}><Mini name="play" /></div>
      <div style={{fontSize: 20, width: 36, marginLeft: 8}}>↻</div>
      <div style={{position: 'relative', flex: 1, height: 8, margin: '0 16px'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 2, height: 4, background: '#e6e2da', borderRadius: 4}} />
        <div style={{position: 'absolute', left: 0, top: 2, height: 4, width: `${Math.max(8, progress * 100)}%`, background: '#c45b8a', borderRadius: 4}} />
        <div style={{position: 'absolute', left: knob, top: -7, width: 18, height: 18, borderRadius: 9, background: '#111', border: '3px solid #fff', boxShadow: '0 0 0 2px #111'}} />
      </div>
      <div style={{display: 'flex', gap: 16, fontSize: 18, width: 168, justifyContent: 'flex-end'}}>
        <Mini name="frame" /><Mini name="note" /><span>↓</span><span>↗</span><Mini name="layers" />
      </div>
    </div>
  );
};

export const useLocalTime = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return {frame, fps, t: frame / fps};
};
