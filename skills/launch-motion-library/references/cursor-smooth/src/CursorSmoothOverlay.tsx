import React from 'react';
import {computeCursorState, CursorConfig} from './cursorPhysics';

export const CursorSmoothOverlay: React.FC<{
  t: number;
  config: CursorConfig;
  accentColor?: string;
  size?: number;
}> = ({t, config, accentColor = '#111111', size = 44}) => {
  const s = computeCursorState(t, config);
  const rippleR = 14 + s.rippleProgress * 64;
  return (
    <>
      {s.rippleOpacity > 0.005 ? (
        <div
          style={{
            position: 'absolute',
            left: Math.round(config.to[0] - rippleR),
            top: Math.round(config.to[1] - rippleR),
            width: Math.round(rippleR * 2),
            height: Math.round(rippleR * 2),
            borderRadius: '50%',
            border: `2.5px solid ${accentColor}`,
            background: `${accentColor}22`,
            opacity: s.rippleOpacity,
            pointerEvents: 'none',
          }}
        />
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0) scale(${s.scale.toFixed(4)})`,
          transformOrigin: '6px 4px',
          filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.25))',
          pointerEvents: 'none',
          zIndex: 40,
        }}
      >
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
          <path
            d="M6 3 L6 26 L12.2 20.4 L16.6 29 L20.1 27.2 L15.7 18.6 L24 18.6 Z"
            fill="#FFFFFF"
            stroke="#09090F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
};
