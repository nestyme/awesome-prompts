import React from 'react';
import {C, CUE, W, inOutCubic, linear, outCubic, ramp} from '../clock';
import {Glyph, SCALE_STEP, TOAST, TOASTS, depthOf, dimAt, fadeAt, offsetAt, startOf} from './stack';

// Glyph strokes on a 40 x 40 box. Each one is drawn with a dash offset, so it needs pathLength.
const GLYPHS: Record<Glyph, string[]> = {
  check: ['M13 20.5 L18 25.5 L27.5 15'],
  plus: ['M20 13 V27', 'M13 20 H27'],
  up: ['M20 27 V13.5', 'M14 19 L20 13 L26 19'],
  bell: ['M14 24.5 V19 a6 6 0 0 1 12 0 V24.5 Z', 'M18.5 27.5 h3'],
  chat: ['M13 15 h14 v9 h-8 l-4 3.5 v-3.5 h-2 Z'],
  sync: ['M26.5 17.5 a7 7 0 0 0 -12.5 -1', 'M13.5 22.5 a7 7 0 0 0 12.5 1', 'M26.8 13 v4.8 h-4.8', 'M13.2 27 v-4.8 h4.8'],
};

const Icon: React.FC<{t: number; a: number; glyph: Glyph; color: string; dim: number}> = ({t, a, glyph, color, dim}) => {
  const ring = ramp(t, a, a + CUE.iconDraw, 0, 1, inOutCubic);
  const mark = ramp(t, a + CUE.iconDraw * 0.6, a + CUE.iconDraw * 1.6, 0, 1, outCubic);
  const fill = ramp(t, a, a + CUE.iconDraw);
  return (
    <svg width={48} height={48} viewBox="0 0 40 40" style={{flex: 'none', opacity: dim}}>
      <circle cx={20} cy={20} r={17} fill={color} opacity={0.16 * fill} />
      <circle cx={20} cy={20} r={17} fill="none" stroke={color} strokeWidth={2} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ring} transform="rotate(-90 20 20)" />
      {GLYPHS[glyph].map((d, k) => (
        <path key={k} d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - mark} />
      ))}
    </svg>
  );
};

export const Toast: React.FC<{t: number; i: number}> = ({t, i}) => {
  const data = TOASTS[i];
  const a = startOf(i);
  if (t < a) return null;
  const d = depthOf(i, t);
  const opacity = fadeAt(d);
  if (opacity <= 0) return null;

  // Slide in from the top right with a blur that ends at none.
  const k = ramp(t, a, a + CUE.enter, 0, 1, outCubic);
  const dx = 110 * (1 - k);
  const dy = -36 * (1 - k) + offsetAt(d);
  const scale = Math.pow(SCALE_STEP, d);
  const blur = 6 * (1 - k);
  const bar = ramp(t, a + 0.15, a + 0.15 + CUE.bar, 0, 1, linear);

  return (
    <div
      style={{
        position: 'absolute',
        left: W - TOAST.right - TOAST.w,
        top: TOAST.top,
        width: TOAST.w,
        height: TOAST.h,
        boxSizing: 'border-box',
        zIndex: i,
        opacity: opacity * k,
        transform: `translate(${Math.round(dx)}px, ${Math.round(dy)}px) scale(${scale.toFixed(4)})`,
        transformOrigin: '50% 0',
        filter: blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : 'none',
        background: C.toast,
        border: `1px solid ${C.toastLine}`,
        borderRadius: 18,
        boxShadow: '0 22px 48px rgba(16, 22, 34, 0.28), 0 4px 10px rgba(16, 22, 34, 0.18)',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: '0 24px 4px 22px',
      }}
    >
      <Icon t={t} a={a + CUE.iconDelay} glyph={data.glyph} color={data.color} dim={dimAt(d)} />
      <div style={{flex: 1, minWidth: 0, opacity: dimAt(d)}}>
        <div style={{fontSize: 21, fontWeight: 600, color: C.toastInk, letterSpacing: -0.2, whiteSpace: 'nowrap'}}>{data.title}</div>
        <div style={{fontSize: 17, color: C.toastInk2, marginTop: 4, whiteSpace: 'nowrap'}}>{data.body}</div>
      </div>
      <div style={{fontSize: 15, color: C.toastInk2, alignSelf: 'flex-start', marginTop: 24, opacity: dimAt(d)}}>now</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: C.toastLine}}>
        <div style={{position: 'absolute', inset: 0, background: data.color, transform: `scaleX(${bar.toFixed(4)})`, transformOrigin: '0 50%'}} />
      </div>
    </div>
  );
};

export const ToastStack: React.FC<{t: number}> = ({t}) => (
  <>
    {TOASTS.map((_, i) => (
      <Toast key={i} t={t} i={i} />
    ))}
  </>
);
