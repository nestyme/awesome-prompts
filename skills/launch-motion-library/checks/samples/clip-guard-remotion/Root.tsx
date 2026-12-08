import React from 'react';
import {AbsoluteFill, Composition, interpolate, Easing, useCurrentFrame} from 'remotion';
import {ClipGuard} from './ClipGuard';

const W = 1200, H = 700;
const Card: React.FC<{pad: number | string}> = ({pad}) => (
  <div style={{position: 'absolute', left: 920, top: 300, width: 560, height: 320, boxSizing: 'border-box', background: '#fff', borderRadius: 24, padding: pad, fontFamily: 'system-ui'}}>
    <div style={{fontSize: 28, color: '#5b616b'}}>Active members</div>
    <div style={{fontSize: 104, fontWeight: 300, marginTop: 18, lineHeight: 1.1}}>12,480</div>
    <div style={{display: 'flex', gap: 10, fontSize: 26, color: '#1d7a4f', marginTop: 14}}>
      <svg viewBox="0 0 24 24" width={34} height={34} fill="none" stroke="currentColor" strokeWidth={2} aria-label="up arrow"><path d="M7 17L17 7M9 7h8v8" /></svg>18% this month
    </div>
  </div>
);
const view = (f: {x: number; y: number; w: number; h: number}, fill = false) => {
  const s = fill ? W / f.w : Math.min(W / f.w, H / f.h);
  return {s, x: -f.x * s + (W - f.w * s) / 2, y: -f.y * s + (H - f.h * s) / 2};
};
const Zoom: React.FC<{pad: number | string; focus: {x: number; y: number; w: number; h: number}; fill?: boolean}> = ({pad, focus, fill}) => {
  const p = interpolate(useCurrentFrame(), [0, 60], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const A = view({x: 0, y: 0, w: 2400, h: 1400});
  const B = view(focus, fill);
  const s = Math.exp(Math.log(A.s) + (Math.log(B.s) - Math.log(A.s)) * p);
  const cx = (W / 2 - A.x) / A.s + ((W / 2 - B.x) / B.s - (W / 2 - A.x) / A.s) * p;
  const cy = (H / 2 - A.y) / A.s + ((H / 2 - B.y) / B.s - (H / 2 - A.y) / A.s) * p;
  return (
    <AbsoluteFill style={{background: '#e9ebef'}}>
      <ClipGuard gapX={24} gapY={16}>
        <div style={{position: 'absolute', left: 360, top: 190, width: W, height: H, borderRadius: 20, overflow: 'hidden', background: '#f7f8fa'}}>
          <div style={{position: 'absolute', width: 2400, height: 1400, transformOrigin: '0 0', transform: `translate(${W / 2 - cx * s}px, ${H / 2 - cy * s}px) scale(${s})`}}>
            <Card pad={pad} />
          </div>
        </div>
      </ClipGuard>
    </AbsoluteFill>
  );
};
export const Root: React.FC = () => (
  <>
    <Composition id="ClipBad" component={() => <Zoom pad={0} focus={{x: 926, y: 300, w: 560, h: 320}} fill />} durationInFrames={90} fps={30} width={1920} height={1080} />
    <Composition id="ClipGood" component={() => <Zoom pad="40px 48px" focus={{x: 872, y: 252, w: 656, h: 416}} />} durationInFrames={90} fps={30} width={1920} height={1080} />
  </>
);
