import React from 'react';
import {C, SANS, blurOf, bump, inOutCubic, linear, mix, outCubic, ramp} from '../clock';
import {BUBBLE_PAD, FIELD, FIELD_FONT, FIELD_GROUP, FIELD_PAD, MESSAGE_GROUP, PLACEHOLDER} from './layout';

type Props = {t: number; text: string; inAt: number; typeAt: number; typeEnd: number; sendAt?: number};

// The prompt field. On send its text group moves up and becomes the first message of the thread:
// the same element, so the viewer never loses the place.
// No sendAt means the field never sends. Use a far time, not Infinity: ramp() over an infinite window gives NaN.
export const Field: React.FC<Props> = ({t, text, inAt, typeAt, typeEnd, sendAt = 1e6}) => {
  if (t < inAt) return null;
  const inK = ramp(t, inAt, inAt + 0.4, 0, 1, outCubic);
  const rise = Math.round((1 - inK) * 24);
  const m = ramp(t, sendAt, sendAt + 0.55, 0, 1, inOutCubic);
  const shellOut = ramp(t, sendAt, sendAt + 0.3, 0, 1, outCubic);

  const typed = ramp(t, typeAt, typeEnd, 0, text.length, linear);
  const whole = Math.floor(typed);
  const frac = typed - whole;
  const hasText = ramp(t, typeAt, typeAt + 0.25, 0, 1, linear);
  // Soft blink while idle, solid while typing, gone after send.
  const idle = t < typeAt ? 0.55 + 0.45 * Math.cos((t - inAt) * Math.PI * 2.4) : 1;
  const caret = idle * (1 - ramp(t, sendAt, sendAt + 0.15, 0, 1, linear));

  const gx = mix(FIELD_GROUP.x, MESSAGE_GROUP.x, m);
  const gy = mix(FIELD_GROUP.y, MESSAGE_GROUP.y, m) + rise;
  const gs = mix(1, MESSAGE_GROUP.s, m);
  const press = bump(t, sendAt - 0.12, 0.26);

  return (
    <>
      {shellOut < 1 ? (
        <div
          style={{
            position: 'absolute',
            left: FIELD.x,
            top: FIELD.y,
            width: FIELD.w,
            height: FIELD.h,
            opacity: inK * (1 - shellOut),
            transform: `translateY(${rise}px) scale(${(1 - 0.03 * shellOut).toFixed(4)})`,
            transformOrigin: '50% 50%',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: 30,
              background: C.card,
              border: `1.5px solid ${C.line}`,
              boxShadow: '0 22px 60px rgba(20,24,40,0.10), 0 2px 6px rgba(20,24,40,0.05)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: FIELD_PAD,
              top: 0,
              height: FIELD.h,
              display: 'flex',
              alignItems: 'center',
              fontFamily: SANS,
              fontSize: FIELD_FONT,
              color: C.faint,
              opacity: 1 - hasText,
            }}
          >
            {PLACEHOLDER}
          </div>
          <SendButton active={hasText} press={press} />
        </div>
      ) : null}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate(${gx.toFixed(2)}px, ${gy.toFixed(2)}px) scale(${gs.toFixed(4)})`,
          transformOrigin: '0 0',
          opacity: inK,
        }}
      >
        <div style={{position: 'relative', padding: `${BUBBLE_PAD.y}px ${BUBBLE_PAD.x}px`, whiteSpace: 'pre'}}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 26, background: C.bubble, opacity: m}} />
          <span
            style={{
              position: 'relative',
              fontFamily: SANS,
              fontWeight: 500,
              fontSize: FIELD_FONT,
              lineHeight: `${FIELD_FONT * 1.2}px`,
              color: C.ink,
            }}
          >
            {text.slice(0, whole)}
            {whole < text.length ? <span style={{opacity: frac}}>{text[whole]}</span> : null}
            <span
              style={{
                display: 'inline-block',
                width: 3,
                height: FIELD_FONT * 1.05,
                marginLeft: 3,
                verticalAlign: 'middle',
                borderRadius: 2,
                background: C.accent,
                opacity: caret,
              }}
            />
          </span>
        </div>
      </div>
    </>
  );
};

const SendButton: React.FC<{active: number; press: number}> = ({active, press}) => (
  <div
    style={{
      position: 'absolute',
      right: 30,
      top: (FIELD.h - 60) / 2,
      width: 60,
      height: 60,
      transform: `scale(${(1 - 0.12 * press).toFixed(4)})`,
    }}
  >
    <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: C.bubble}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 30, background: C.accent, opacity: active}} />
    <svg width={60} height={60} viewBox="0 0 60 60" style={{position: 'absolute', inset: 0}}>
      <path d="M30 41 V20 M21 28 L30 19 L39 28" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: 30,
        border: `3px solid ${C.accent}`,
        opacity: 0.6 * press,
        transform: `scale(${(1 + 0.5 * press).toFixed(4)})`,
      }}
    />
  </div>
);

// Small fade-and-rise used for every new item in the thread.
export const arrive = (t: number, at: number, len = 0.35, dy = 16) => {
  const k = ramp(t, at, at + len, 0, 1, outCubic);
  return {opacity: k, transform: `translateY(${Math.round((1 - k) * dy)}px)`, filter: blurOf(6 * (1 - k))};
};
