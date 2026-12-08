import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, CUE, SANS, inOut, ramp} from '../timeline';

const PILL = {l: 469, r: 1450, t: 629, b: 744};
const BUTTON = {x: 1351, y: 645, s: 84};
const TYPED = 'Introducing the Product Model Router';

function Line({text, t, start, out0, top, color}: {text: string; t: number; start: number; out0: number; top: number; color: string}) {
  const a = ramp(t, start, start + 0.3);
  const fade = 1 - ramp(t, out0, out0 + 0.25, 0, 1, inOut);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: top + (1 - a) * 16,
        textAlign: 'center',
        fontFamily: SANS,
        fontSize: 95,
        letterSpacing: -0.8,
        lineHeight: '100px',
        color,
        opacity: a * fade,
        filter: `blur(${(1 - a) * 8 + (1 - fade) * 6}px)`,
      }}
    >
      {text}
    </div>
  );
}

function Cursor({x, y, scale}: {x: number; y: number; scale: number}) {
  return (
    <svg width={40} height={50} viewBox="0 0 20 25" style={{position: 'absolute', left: x - 4, top: y - 2, transform: `scale(${scale})`, transformOrigin: '4px 2px', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.5))'}}>
      <path d="M2 1 L2 19 L6.5 15 L9.5 22 L12.5 20.7 L9.6 14 L15.5 14 Z" fill="#fff" stroke="#000" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function Intro({t}: {t: number}) {
  if (t > CUE.dotTravel + 0.5) return null;
  const pillIn = ramp(t, CUE.pillIn, CUE.pillIn + 0.35);
  const chars = Math.floor(ramp(t, CUE.typeStart, CUE.typeEnd, 0, TYPED.length, (x) => x));
  const textFade = 1 - ramp(t, CUE.collapse, CUE.collapse + 0.1, 0, 1, inOut);
  const k = ramp(t, CUE.collapse, CUE.dotTravel + 0.05, 0, 1, inOut);
  const end = {l: 1392, r: 1418, t: 692, b: 718};
  const box = {
    l: PILL.l + (end.l - PILL.l) * k,
    r: PILL.r + (end.r - PILL.r) * k,
    t: PILL.t + (end.t - PILL.t) * k,
    b: PILL.b + (end.b - PILL.b) * k,
  };
  const pillGone = 1 - ramp(t, CUE.dotTravel - 0.02, CUE.dotTravel + 0.04, 0, 1, (x) => x);
  const caretOn = Math.floor(t * 2.2) % 2 === 0 || t < CUE.typeEnd;

  const cx = ramp(t, CUE.cursorIn, CUE.cursorSettle, 1585, 1402);
  const cy = ramp(t, CUE.cursorIn, CUE.cursorSettle, 865, 700);
  const press = t > CUE.click && t < CUE.click + 0.12 ? 0.86 : 1;
  const cursorA = ramp(t, CUE.cursorIn, CUE.cursorIn + 0.1) * (1 - ramp(t, CUE.dotTravel, CUE.dotTravel + 0.2));
  const ringHover = ramp(t, CUE.hoverRing, CUE.hoverRing + 0.25);
  const ringClick = ramp(t, CUE.click, CUE.click + 0.35);
  const ringR = 70 + ringHover * 15 + ringClick * 55;
  const ringA = ringHover * 0.35 * (1 - ringClick);

  return (
    <AbsoluteFill>
      <Line text="Dependable model routing" t={t} start={CUE.headlineIn} out0={6.02} top={328} color={C.white} />
      <Line text="on request" t={t} start={CUE.onDemandIn} out0={6.14} top={446} color={C.lavenderText} />
      <div
        style={{
          position: 'absolute',
          left: box.l,
          top: box.t + (1 - pillIn) * 30,
          width: box.r - box.l,
          height: box.b - box.t,
          borderRadius: 8 + k * 6,
          background: C.lavender,
          opacity: pillIn * pillGone,
          transform: `scale(${0.96 + 0.04 * pillIn})`,
          boxShadow: '0 22px 48px rgba(0,0,0,0.55)',
          overflow: 'hidden',
        }}
      >
        <div style={{position: 'absolute', left: 47, top: 0, height: PILL.b - PILL.t, display: 'flex', alignItems: 'center', fontFamily: SANS, fontSize: 41, letterSpacing: -0.6, color: '#1b1a20', opacity: textFade, whiteSpace: 'nowrap'}}>
          {TYPED.slice(0, chars)}
          <span style={{display: 'inline-block', width: 2, height: 44, marginLeft: 3, background: '#1b1a20', opacity: chars > 0 && caretOn ? 1 : 0}} />
        </div>
        <div style={{position: 'absolute', left: BUTTON.x - PILL.l, top: BUTTON.y - PILL.t, width: BUTTON.s, height: BUTTON.s, borderRadius: 6, background: '#121214', opacity: textFade, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width={30} height={30} viewBox="0 0 24 24">
            <path d="M12 19 V5 M5.5 11.5 L12 5 L18.5 11.5" stroke={C.lavender} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1393 - ringR, top: 687 - ringR, width: ringR * 2, height: ringR * 2, borderRadius: '50%', border: '1.5px solid rgba(220,220,230,1)', opacity: ringA, boxShadow: '0 0 30px rgba(0,0,0,.4) inset'}} />
      <div style={{opacity: cursorA}}>
        <Cursor x={cx} y={cy} scale={press} />
      </div>
    </AbsoluteFill>
  );
}
