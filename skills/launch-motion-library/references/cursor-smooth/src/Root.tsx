import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import {computeCursorState, CursorConfig} from './cursorPhysics';
import {CursorSmoothOverlay} from './CursorSmoothOverlay';

export const FPS = 30;
export const DURATION = 2.4;

export const DEMO_CURSOR_CONFIG: CursorConfig = {
  from: [1380, 930],
  to: [600, 778],
  bow: -72,
  travelStart: 0.25,
  travelDur: 0.78,
  clickAt: 1.18,
  postDrift: [7, 4],
};

export const CursorSmoothDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = computeCursorState(t, DEMO_CURSOR_CONFIG);
  const pressed = s.uiReaction > 0.05;

  return (
    <AbsoluteFill style={{background: '#F7F6F2', fontFamily: 'Inter, system-ui, sans-serif'}}>
      {/* Subtle architectural grid so stage is never flat void */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'radial-gradient(rgba(17,17,17,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px',
          maskImage: 'radial-gradient(ellipse 72% 66% at 50% 50%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 72% 66% at 50% 50%, black 25%, transparent 100%)',
        }}
      />
      {/* Centered Hero Product Card (>= 65% width, phone-readable typography >= 40px) */}
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 190,
          width: 1400,
          height: 700,
          borderRadius: 28,
          background: '#FFFFFF',
          border: '2px solid rgba(17,17,17,0.10)',
          boxShadow: '0 2px 6px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06)',
          padding: '56px 64px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{fontSize: 40, fontWeight: 500, color: '#55555E', marginBottom: 18}}>Interactive UI Tour</div>
          <div style={{fontSize: 64, fontWeight: 700, color: '#111111', letterSpacing: '-0.025em', lineHeight: 1.1}}>
            Smooth curved pointer with physical click response
          </div>
          <div style={{fontSize: 42, fontWeight: 400, color: '#55555E', marginTop: 22, lineHeight: 1.3}}>
            Bowed Bezier arc, gentle hover lift, two-phase press, ripple, and delayed UI state
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div
            style={{
              transform: `scale(${s.targetScale.toFixed(4)})`,
              background: pressed ? '#111111' : (s.hoverProgress > 0.2 ? '#EAEAEF' : '#F4F4F5'),
              color: pressed ? '#FFFFFF' : '#111111',
              border: `2px solid ${s.hoverProgress > 0.1 ? '#111111' : 'rgba(17,17,17,0.20)'}`,
              borderRadius: 18,
              padding: '24px 48px',
              fontSize: 44,
              fontWeight: 600,
              boxShadow: s.hoverProgress > 0.1 ? '0 6px 16px rgba(0,0,0,0.10)' : 'none',
            }}
          >
            {pressed ? 'Session opened' : 'Open live breakdown'}
          </div>
          <div
            style={{
              fontSize: 40,
              fontWeight: 500,
              color: '#16A34A',
              opacity: s.uiReaction,
              transform: `translate3d(0, ${((1 - s.uiReaction) * 10).toFixed(2)}px, 0)`,
            }}
          >
            Triggered 60 ms after press
          </div>
        </div>
      </div>
      <CursorSmoothOverlay t={t} config={DEMO_CURSOR_CONFIG} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="CursorSmooth" component={CursorSmoothDemo} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
);
