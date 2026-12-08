// Scene contents. Each scene gets the GLOBAL t and its own start, and times its moves from there.
import React from 'react';
import {clamp, outCubic, outCubic, ramp} from './clock';

const card: React.CSSProperties = {background: '#fff', borderRadius: 18, boxShadow: '0 1px 0 rgba(16,24,40,0.04), 0 12px 32px rgba(16,24,40,0.08)', border: '1px solid #e6e8ec'};
const INK = '#14161b';
const MUTED = '#6b7280';
const ACCENT = '#2f6bff';

export function Inbox({t, start}: {t: number; start: number}) {
  const rows = ['Avery shared Q3 report', 'Jordan moved Project Atlas', 'Sam commented on Roadmap', 'Riley joined Design'];
  const pick = ramp(t, start + 1.2, start + 1.6);
  return (
    <div style={{...card, width: 980, padding: 36}}>
      <div style={{fontSize: 40, fontWeight: 700, color: INK, marginBottom: 24}}>Inbox</div>
      {rows.map((r, i) => {
        const a = ramp(t, start + 0.15 + i * 0.15, start + 0.6 + i * 0.15);
        const hi = i === 1 ? pick : 0;
        return (
          <div key={r} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '18px 20px', borderRadius: 14,
            background: `rgba(47,107,255,${0.08 * hi})`, opacity: a, transform: `translateX(${(1 - a) * 40}px)`}}>
            <div style={{width: 40, height: 40, borderRadius: 20, background: ['#f2b8a2', '#a8d5c2', '#b9c6f5', '#f3d38b'][i]}} />
            <div style={{fontSize: 28, fontWeight: 500, color: INK, flex: 1}}>{r}</div>
            <div style={{fontSize: 22, color: MUTED}}>{i + 1}m</div>
          </div>
        );
      })}
    </div>
  );
}

export function Board({t, start}: {t: number; start: number}) {
  const cols = ['To do', 'Doing', 'Done'];
  const move = ramp(t, start + 0.9, start + 1.6, (x) => outCubic(clamp(x)));
  return (
    <div style={{display: 'flex', gap: 28}}>
      {cols.map((c, ci) => (
        <div key={c} style={{...card, width: 330, height: 460, padding: 26, background: '#f8f9fb'}}>
          <div style={{fontSize: 28, fontWeight: 700, color: INK, marginBottom: 20}}>{c}</div>
          {[0, 1].map((k) => {
            const a = ramp(t, start + 0.1 + (ci * 2 + k) * 0.08, start + 0.5 + (ci * 2 + k) * 0.08);
            return <div key={k} style={{...card, height: 92, marginBottom: 16, opacity: a * (ci === 0 && k === 0 ? 0 : 1), transform: `translateY(${(1 - a) * 20}px)`}} />;
          })}
        </div>
      ))}
      {/* The moving card travels from column one to column two. */}
      <div style={{...card, position: 'absolute', left: 26, top: 74, width: 278, height: 92, padding: '0 20px', display: 'flex', alignItems: 'center',
        fontSize: 24, fontWeight: 600, color: INK, borderColor: ACCENT, boxShadow: `0 18px 40px rgba(47,107,255,${0.12 + 0.1 * Math.sin(Math.PI * clamp(move))})`,
        transform: `translate(${move * 358}px, ${-Math.sin(Math.PI * clamp(move)) * 18}px) rotate(${Math.sin(Math.PI * clamp(move)) * -3}deg)`,
        opacity: ramp(t, start + 0.1, start + 0.4)}}>Project Atlas</div>
    </div>
  );
}

export function Chart({t, start}: {t: number; start: number}) {
  const bars = [0.42, 0.58, 0.5, 0.71, 0.66, 0.84, 0.93];
  const n = Math.round(1280 * ramp(t, start + 0.3, start + 1.5));
  return (
    <div style={{...card, width: 980, padding: 36}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <div style={{fontSize: 40, fontWeight: 700, color: INK}}>Tasks done</div>
        <div style={{fontSize: 56, fontWeight: 700, color: INK, fontVariantNumeric: 'tabular-nums'}}>{n.toLocaleString('en-US')}</div>
      </div>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 300, marginTop: 30}}>
        {bars.map((b, i) => {
          const g = ramp(t, start + 0.2 + i * 0.09, start + 0.8 + i * 0.09, (x) => outCubic(clamp(x)));
          return <div key={i} style={{flex: 1, height: 300 * b, borderRadius: 10, background: i === bars.length - 1 ? ACCENT : '#d9e2fb', transform: `scaleY(${g})`, transformOrigin: '50% 100%'}} />;
        })}
      </div>
    </div>
  );
}

export function Ending({t, start}: {t: number; start: number}) {
  const a = ramp(t, start, start + 0.5);
  const b = ramp(t, start + 0.15, start + 0.65);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
      <div style={{width: 96, height: 96, borderRadius: 28, background: INK, transform: `scale(${0.6 + 0.4 * outCubic(a)})`, opacity: a}} />
      <div style={{fontSize: 84, fontWeight: 700, color: INK, letterSpacing: '-0.03em', opacity: b, transform: `translateY(${(1 - b) * 6}px)`, filter: b < 1 ? `blur(${(1 - b) * 4}px)` : 'none'}}>Product</div>
    </div>
  );
}

export const outEase = outCubic;
