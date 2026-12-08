import React from 'react';
import {C, CUE, SANS, linear, outCubic, outCubic, ramp} from '../clock';
import {arrive} from './Field';
import {CHECKS, CHECK_GAP, CHECK_Y, COL, HEAD_Y, INDENT, MESSAGE_GROUP, checkAt} from './layout';

// The sender's avatar next to the first message.
export const Avatar: React.FC<{t: number}> = ({t}) => {
  const k = ramp(t, CUE.avatar, CUE.avatar + 0.3, 0, 1, outCubic);
  if (t < CUE.avatar) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: COL.x,
        top: MESSAGE_GROUP.y + 15,
        width: 48,
        height: 48,
        borderRadius: 24,
        background: '#e59f4a',
        color: '#fff',
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 22,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: Math.min(1, k),
        transform: `scale(${(0.7 + 0.3 * k).toFixed(4)})`,
      }}
    >
      A
    </div>
  );
};

// Agent mark, status line with a spinner that turns into a check, then the checklist.
export const Reply: React.FC<{t: number}> = ({t}) => {
  if (t < CUE.head) return null;
  const done = ramp(t, CUE.cardIn, CUE.cardIn + 0.3, 0, 1, linear);
  return (
    <>
      <div style={{position: 'absolute', left: COL.x, top: HEAD_Y, ...arrive(t, CUE.head)}}>
        <svg width={44} height={44} viewBox="0 0 44 44">
          <rect x={2} y={2} width={40} height={40} rx={12} fill={C.accent} />
          <path d="M22 11 L25 19 L33 22 L25 25 L22 33 L19 25 L11 22 L19 19 Z" fill="#fff" />
        </svg>
        <div style={{position: 'absolute', left: INDENT - COL.x, top: 4, width: 600, height: 36}}>
          <StatusLine text="Working on the plan" opacity={1 - done} />
          <StatusLine text="Plan ready" opacity={done} />
        </div>
        <svg
          width={28}
          height={28}
          viewBox="0 0 28 28"
          style={{
            position: 'absolute',
            left: INDENT - COL.x + 300,
            top: 8,
            opacity: 1 - done,
            transform: `rotate(${((t - CUE.head) * 400).toFixed(2)}deg)`,
          }}
        >
          <circle cx={14} cy={14} r={10} stroke={C.line} strokeWidth={3.5} fill="none" />
          <path d="M14 4 A10 10 0 0 1 24 14" stroke={C.accent} strokeWidth={3.5} strokeLinecap="round" fill="none" />
        </svg>
      </div>
      {CHECKS.map((label, i) => (
        <CheckRow key={label} t={t} label={label} at={checkAt(i)} y={CHECK_Y + i * CHECK_GAP} />
      ))}
    </>
  );
};

const StatusLine: React.FC<{text: string; opacity: number}> = ({text, opacity}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      top: 0,
      fontFamily: SANS,
      fontWeight: 500,
      fontSize: 28,
      lineHeight: '36px',
      color: C.dim,
      opacity,
      whiteSpace: 'pre',
    }}
  >
    {text}
  </div>
);

const CheckRow: React.FC<{t: number; label: string; at: number; y: number}> = ({t, label, at, y}) => {
  if (t < at) return null;
  const k = ramp(t, at + CUE.checkDone, at + CUE.checkDone + 0.3, 0, 1, outCubic);
  const fill = ramp(t, at + CUE.checkDone, at + CUE.checkDone + 0.15, 0, 1, linear);
  return (
    <div style={{position: 'absolute', left: INDENT, top: y, height: 40, display: 'flex', alignItems: 'center', ...arrive(t, at)}}>
      <div style={{position: 'relative', width: 30, height: 30, marginRight: 20}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 15, border: `2.5px solid ${C.faint}`}} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 15,
            background: C.green,
            opacity: fill,
            transform: `scale(${(0.6 + 0.4 * Math.min(1, k)).toFixed(4)})`,
          }}
        />
        <svg width={30} height={30} viewBox="0 0 30 30" style={{position: 'absolute', inset: 0, opacity: fill, transform: `scale(${k.toFixed(4)})`}}>
          <path d="M9 15.5 L13.5 20 L21.5 11" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
      <div style={{fontFamily: SANS, fontWeight: 500, fontSize: 28, color: C.ink, whiteSpace: 'pre', opacity: 1 - 0.35 * ramp(t, at + 0.5, at + 0.8, 0, 1, outCubic)}}>
        {label}
      </div>
    </div>
  );
};
