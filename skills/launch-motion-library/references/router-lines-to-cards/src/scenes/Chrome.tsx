import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, CUE, MONO, SANS, ramp} from '../timeline';
import {Mark} from './Mark';

function dots(color: string, size = 1.5) {
  return `radial-gradient(circle at 10px 10px, ${color} ${size}px, transparent ${size + 0.7}px)`;
}

export function Grid({t, opacity, clip}: {t: number; opacity: number; clip?: {x: number; y: number; w: number; h: number}}) {
  const drift = t * 9;
  const tintMask = `radial-gradient(ellipse 520px 300px at ${520 + drift}px ${360 + Math.sin(t * 0.4) * 60}px, #000 0%, transparent 70%), radial-gradient(ellipse 600px 260px at ${1500 - drift}px ${700 + Math.cos(t * 0.3) * 80}px, #000 0%, transparent 70%), radial-gradient(ellipse 420px 300px at ${1150 + drift * 0.5}px ${200}px, #000 0%, transparent 70%)`;
  const style: React.CSSProperties = clip
    ? {position: 'absolute', left: clip.x, top: clip.y, width: clip.w, height: clip.h, backgroundPosition: `${-clip.x}px ${-clip.y}px`}
    : {position: 'absolute', inset: 0};
  return (
    <div style={{...style, opacity, overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, backgroundImage: dots(C.dot), backgroundSize: '20px 20px', backgroundPosition: clip ? `${-clip.x}px ${-clip.y}px` : '0 0'}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: dots(C.dotTint, 1.6),
          backgroundSize: '20px 20px',
          backgroundPosition: clip ? `${-clip.x}px ${-clip.y}px` : '0 0',
          WebkitMaskImage: tintMask,
          maskImage: tintMask,
          WebkitMaskPosition: clip ? `${-clip.x}px ${-clip.y}px` : '0 0',
        }}
      />
    </div>
  );
}

export function Chrome({t}: {t: number}) {
  const visible = 1 - ramp(t, CUE.exit, CUE.exit + 0.3);
  return (
    <AbsoluteFill style={{opacity: visible}}>
      <div style={{position: 'absolute', left: 56, top: 52, fontFamily: MONO, fontSize: 15, letterSpacing: 3.7, color: C.header, lineHeight: '20px'}}>
        PRODUCT INFERENCE ROUTER
      </div>
      <div style={{position: 'absolute', right: 54, top: 41, display: 'flex', alignItems: 'center', gap: 10, color: '#a8a8a8'}}>
        <Mark size={40} color="#a8a8a8" cut={C.bg} />
        <span style={{fontFamily: SANS, fontSize: 37, letterSpacing: -0.8, lineHeight: '40px'}}>product</span>
      </div>
    </AbsoluteFill>
  );
}
