import React from 'react';
import {AVATAR, C, CUE, outCubic, outCubic, ramp} from '../clock';
import {GRID, MEMBERS, SEATS, countAt, joinAt, tileAt} from './members';

export const CARD = {x: 200, y: 130, w: 1520, h: 820};
const GRID_X = (CARD.w - (GRID.cols * GRID.w + (GRID.cols - 1) * GRID.gap)) / 2;
const GRID_Y = 300;

const abs = (x: number, y: number, w: number, h: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});

// A whole line that settles in: opacity, a small rise and a blur that ends at none.
const lineIn = (t: number, a: number, rise = 8): React.CSSProperties => {
  const k = ramp(t, a, a + 0.4);
  return {opacity: k, transform: `translateY(${Math.round(rise * (1 - k))}px)`, filter: k < 1 ? `blur(${(2.5 * (1 - k)).toFixed(2)}px)` : 'none'};
};

const initials = (name: string) => name.slice(0, 2).toUpperCase();

function Tile({t, k}: {t: number; k: number}) {
  const m = MEMBERS[k];
  const a = joinAt(k) + CUE.popDelay;
  if (t < a) return null;
  const pop = ramp(t, a, a + CUE.pop, 0, 1, outCubic);
  const fade = ramp(t, a, a + 0.2);
  const ring = ramp(t, a + 0.1, a + 0.75, 0, 1, outCubic);
  const {x, y, alpha} = tileAt(k, t);
  const color = AVATAR[k % AVATAR.length];
  return (
    <div style={{...abs(0, 0, GRID.w, GRID.h), opacity: alpha, transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: C.tile, border: `1px solid ${C.line}`, opacity: fade}} />
      {/* The pop scales the avatar only. Text never scales: it fades in at its final size. */}
      <div style={{...abs((GRID.w - 104) / 2, 26, 104, 104), transform: `scale(${pop.toFixed(4)})`, opacity: fade}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 52, border: `3px solid ${color}`, opacity: 0.5 * (1 - ring), transform: `scale(${(1 + 0.4 * ring).toFixed(4)})`}} />
        <div style={{position: 'absolute', inset: 0, borderRadius: 52, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 600, color: '#FFFFFF', letterSpacing: 0.5}}>
          {initials(m.name)}
        </div>
      </div>
      <div style={{...abs(0, 146, GRID.w, 26), textAlign: 'center', fontSize: 20, fontWeight: 600, color: C.ink, ...lineIn(t, a + 0.1, 6)}}>{m.name}</div>
      <div style={{...abs(0, 178, GRID.w, 22), display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, fontSize: 15, color: k === 0 ? C.ink2 : C.green, ...lineIn(t, a + CUE.joinedDelay - CUE.popDelay, 6)}}>
        {k === 0 ? null : <span style={{width: 7, height: 7, borderRadius: 4, background: C.green}} />}
        {k === 0 ? 'Owner' : `Joined as ${m.role.toLowerCase()}`}
      </div>
    </div>
  );
}

// Odometer digits: each place is a column of figures that slides with translateY.
// The tens column moves only while the ones column rolls from 9 to the next 0.
function Odometer({value, size}: {value: number; size: number}) {
  const lh = Math.round(size * 1.1);
  const ones = value - 10 * Math.floor(value / 10);
  const tens = Math.floor(value / 10) + Math.max(0, ones - 9);
  const column = (pos: number, digits: string[], show: number) => (
    <span style={{display: 'inline-block', height: lh, overflow: 'hidden', verticalAlign: 'top', opacity: show}}>
      <span style={{display: 'block', transform: `translateY(${(-pos * lh).toFixed(2)}px)`}}>
        {digits.map((d, i) => (
          <span key={i} style={{display: 'block', height: lh, lineHeight: `${lh}px`}}>{d}</span>
        ))}
      </span>
    </span>
  );
  const figures = '01234567890'.split('');
  return (
    <span style={{fontSize: size, fontWeight: 700, color: C.ink, fontVariantNumeric: 'tabular-nums', letterSpacing: -1, display: 'inline-flex'}}>
      {column(tens, figures, Math.min(1, Math.max(0, tens)))}
      {column(ones, figures, 1)}
    </span>
  );
}

export const Team: React.FC<{t: number}> = ({t}) => {
  const n = countAt(t);
  const seats = n / SEATS;
  return (
    <div style={{position: 'absolute', inset: 0, background: C.card, borderRadius: 24, border: `1px solid ${C.line}`, boxShadow: '0 30px 80px rgba(20, 28, 44, 0.14), 0 4px 14px rgba(20, 28, 44, 0.06)'}}>
      <div style={{...abs(64, 56, 800, 46), fontSize: 38, fontWeight: 700, color: C.ink, letterSpacing: -0.8, ...lineIn(t, 0.1)}}>Project Atlas team</div>
      <div style={{...abs(64, 110, 800, 26), fontSize: 19, color: C.ink2, ...lineIn(t, 0.2)}}>People with access to this workspace</div>

      <div style={{...abs(CARD.w - 64 - 380, 48, 380, 140), ...lineIn(t, 0.25)}}>
        <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', gap: 14}}>
          <Odometer value={n} size={64} />
          <div style={{fontSize: 20, color: C.ink2, paddingBottom: 12}}>members</div>
        </div>
        <div style={{position: 'relative', height: 8, borderRadius: 4, background: C.track, marginTop: 14, overflow: 'hidden'}}>
          <div style={{position: 'absolute', inset: 0, background: C.accent, transform: `scaleX(${seats.toFixed(4)})`, transformOrigin: '0 50%'}} />
        </div>
        <div style={{fontSize: 15, color: C.muted, marginTop: 10, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>{`${Math.round(n)} of ${SEATS} seats used`}</div>
      </div>

      <div style={{...abs(64, 236, CARD.w - 128, 1), background: C.line, ...lineIn(t, 0.3, 0)}} />
      <div style={{...abs(GRID_X, GRID_Y, 0, 0)}}>
        {MEMBERS.map((_, k) => (
          <Tile key={k} t={t} k={k} />
        ))}
      </div>
    </div>
  );
};
