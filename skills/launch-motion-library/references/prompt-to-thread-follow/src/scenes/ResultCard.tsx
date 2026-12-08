import React from 'react';
import {C, CUE, SANS, outCubic, outCubic, ramp} from '../clock';
import {arrive} from './Field';
import {CARD, CARD_H, ROWS, rowAt} from './layout';

// The result card. Its frame arrives empty, then the rows fill one by one, 0.25 s apart.
export const ResultCard: React.FC<{t: number}> = ({t}) => {
  if (t < CUE.cardIn) return null;
  const k = ramp(t, CUE.cardIn, CUE.cardIn + 0.4, 0, 1, outCubic);
  return (
    <div
      style={{
        position: 'absolute',
        left: CARD.x,
        top: CARD.y,
        width: CARD.w,
        height: CARD_H,
        opacity: k,
        transform: `translateY(${Math.round((1 - k) * 28)}px) scale(${(0.98 + 0.02 * k).toFixed(4)})`,
        transformOrigin: '50% 0',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 26,
          background: C.card,
          border: `1.5px solid ${C.line}`,
          boxShadow: '0 24px 60px rgba(20,24,40,0.09)',
        }}
      />
      <div style={{position: 'absolute', left: 36, top: 0, height: CARD.head, display: 'flex', alignItems: 'center', fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.ink}}>
        Launch week: Project Atlas
      </div>
      <ReadyBadge t={t} />
      <div style={{position: 'absolute', left: 0, right: 0, top: CARD.head - 1, height: 1.5, background: C.line}} />
      {ROWS.map((row, i) => (
        <div
          key={row.day}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: CARD.head + i * CARD.row,
            height: CARD.row,
            display: 'flex',
            alignItems: 'center',
            fontFamily: SANS,
            ...arrive(t, rowAt(i), 0.3, 14),
          }}
        >
          <div style={{width: 94, marginLeft: 36, fontWeight: 600, fontSize: 24, color: C.faint}}>{row.day}</div>
          <div style={{flex: 1, fontWeight: 500, fontSize: 27, color: C.ink}}>{row.task}</div>
          <div style={{display: 'flex', alignItems: 'center', marginRight: 36}}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 17,
                background: row.tint,
                color: '#fff',
                fontWeight: 600,
                fontSize: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}
            >
              {row.owner[0]}
            </div>
            <div style={{width: 92, fontWeight: 500, fontSize: 24, color: C.dim}}>{row.owner}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ReadyBadge: React.FC<{t: number}> = ({t}) => {
  if (t < CUE.ready) return null;
  const k = ramp(t, CUE.ready, CUE.ready + 0.35, 0, 1, outCubic);
  return (
    <div
      style={{
        position: 'absolute',
        right: 36,
        top: (CARD.head - 40) / 2,
        height: 40,
        padding: '0 16px',
        borderRadius: 10,
        background: C.greenSoft,
        color: C.green,
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 22,
        display: 'flex',
        alignItems: 'center',
        opacity: Math.min(1, k * 1.5),
        transform: `scale(${(0.7 + 0.3 * k).toFixed(4)})`,
        transformOrigin: '100% 50%',
      }}
    >
      Ready
    </div>
  );
};
