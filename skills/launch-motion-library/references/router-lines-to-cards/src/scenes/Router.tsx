import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {C, CUE, MONO, SANS, expoOut, inOut, keys, ramp} from '../timeline';

const Y = 536;
const CIRCLE = {x: 960, r: 210};
const EDGE_X = 776;
const CAM = {s: 1.18, tx: 338 - 1.18 * 960, ty: 536 - 1.18 * 536};

// Placeholder chart data: 22 bars with tops between y 420 and 444, 12 dot columns of 3 to 11 dots.
const BAR_TOPS = Array.from({length: 22}, (_, i) => Math.round(420 + random(`bar-${i}`) * 24));
const DOT_COUNTS = Array.from({length: 12}, (_, i) => 3 + Math.floor(random(`col-${i}`) * 9));
const ROW_TOPS = [232, 395, 560, 724];
const ROW_H = 123;
const ROW_L = 771;
const ROW_W = 1029;

type P = {x: number; y: number};
function bez(a: P, b: P, c: P, d: P, u: number): P {
  const v = 1 - u;
  return {
    x: v * v * v * a.x + 3 * v * v * u * b.x + 3 * v * u * u * c.x + u * u * u * d.x,
    y: v * v * v * a.y + 3 * v * v * u * b.y + 3 * v * u * u * c.y + u * u * u * d.y,
  };
}

function dotPos(t: number): P {
  if (t < CUE.dotLand) {
    const u = ramp(t, CUE.dotTravel, CUE.dotLand, 0, 1, inOut);
    const a = {x: 1405, y: 705};
    const c = {x: 1150, y: 300};
    const d = {x: 955, y: Y};
    const v = 1 - u;
    return {x: v * v * a.x + 2 * v * u * c.x + u * u * d.x, y: v * v * a.y + 2 * v * u * c.y + u * u * d.y};
  }
  const x = keys(t, [8.8, 9.6, 10.35, 11.1, 11.3, 11.8, 12.1, 12.9], [955, 807, 807, 1082, 1040, 1103, 1103, EDGE_X]);
  return {x, y: Y};
}

function rayGeom(k: number) {
  const th = ((-78 + k * 13) * Math.PI) / 180;
  const end = {x: CIRCLE.x + CIRCLE.r * Math.cos(th), y: Y + CIRCLE.r * Math.sin(th)};
  const a = {x: EDGE_X, y: Y};
  const b = {x: EDGE_X + 110, y: Y + (end.y - Y) * 0.08};
  const c = {x: end.x - 140, y: end.y};
  return {a, b, c, end, d: `M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${end.x} ${end.y}`};
}

function Charts({t}: {t: number}) {
  const fade = 1 - ramp(t, CUE.bothOut + 0.1, CUE.bothOut + 0.4, 0, 1, inOut);
  const left = keys(t, [CUE.leftFocus, CUE.leftFocus + 0.2, CUE.rightFocus, CUE.rightFocus + 0.2, CUE.circleIn, CUE.circleIn + 0.25], [0.6, 0.74, 0.74, 0.3, 0.3, 0.42]);
  const right = keys(t, [CUE.leftFocus, CUE.leftFocus + 0.2, CUE.rightFocus, CUE.rightFocus + 0.2, CUE.circleIn, CUE.circleIn + 0.25], [0.58, 0.34, 0.34, 0.62, 0.62, 0.42]);
  const divA = ramp(t, CUE.chartsIn - 0.05, CUE.chartsIn + 0.15) * fade;
  const sweep = ramp(t, CUE.rightFocus + 0.02, 11.0, 9, 25, (x) => x);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: fade}}>
      {[739, 1179].map((x) => (
        <line key={x} x1={x} x2={x} y1={394} y2={690} stroke="rgba(255,255,255,0.45)" strokeWidth={1.5} strokeDasharray="5 5" opacity={divA} />
      ))}
      <line x1={1228} x2={1772} y1={441} y2={441} stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} strokeDasharray="5 5" opacity={ramp(t, 7.6, 7.9)} />
      {BAR_TOPS.map((top, i) => {
        const bi = CUE.chartsIn + i * 0.05;
        const g = ramp(t, bi, bi + 0.28);
        if (g <= 0) return null;
        const h = (651 - top) * g;
        const build = 1 - ramp(t, bi + 0.12, bi + 0.55, 0, 1, (x) => x);
        const sw = t > CUE.rightFocus && t < 11.2 ? Math.max(0, 1 - Math.abs(i - sweep) / 3) : 0;
        const lav = Math.max(build, sw);
        const x = 1247 + i * 24;
        return (
          <g key={i}>
            <rect x={x} y={651 - h} width={13} height={h} rx={6.5} fill={`rgba(255,255,255,${right})`} />
            <rect x={x} y={651 - h} width={13} height={h} rx={6.5} fill={C.lavender} opacity={lav * 0.9} />
          </g>
        );
      })}
      {DOT_COUNTS.map((n, i) => {
        const ci = 7.0 + i * 0.25;
        return Array.from({length: n}, (_, j) => {
          const a = ramp(t, ci + j * 0.035, ci + j * 0.035 + 0.12);
          if (a <= 0) return null;
          return <circle key={`${i}-${j}`} cx={210 + i * 38} cy={662 - j * 20} r={4.6} fill={`rgba(255,255,255,${left})`} opacity={a} />;
        });
      })}
    </svg>
  );
}

function DotRings({t, x}: {t: number; x: number}) {
  const a = ramp(t, CUE.titleIn - 0.05, CUE.titleIn + 0.3) * (1 - ramp(t, CUE.circleIn, CUE.circleIn + 0.2));
  if (a <= 0) return null;
  const rot = t * 18;
  return (
    <svg width={160} height={160} viewBox="-80 -80 160 160" style={{position: 'absolute', left: x - 80, top: Y - 80, opacity: a}}>
      <circle r={66} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
      <circle r={34} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
      <g transform={`rotate(${rot})`}>
        {Array.from({length: 32}, (_, i) => {
          const th = (i / 32) * Math.PI * 2;
          return <line key={i} x1={Math.cos(th) * 42} y1={Math.sin(th) * 42} x2={Math.cos(th) * 47} y2={Math.sin(th) * 47} stroke="rgba(255,255,255,0.3)" strokeWidth={1.2} />;
        })}
      </g>
    </svg>
  );
}

function Node({x, y, r = 17}: {x: number; y: number; r?: number}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x - r,
        top: y - r,
        width: r * 2,
        height: r * 2,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 42% 38%, #ffffff 0%, #f1ecff 45%, #c9b9ff 100%)',
        boxShadow: '0 0 18px rgba(205,190,255,0.75), 0 0 46px rgba(170,150,255,0.35)',
      }}
    />
  );
}

function Fan({t}: {t: number}) {
  const circleK = ramp(t, CUE.circleIn, CUE.circleIn + 0.32);
  if (circleK <= 0) return null;
  const lineK = ramp(t, CUE.circleIn + 0.12, CUE.circleIn + 0.5);
  const dim = 1 - 0.6 * ramp(t, CUE.camera, CUE.cameraEnd, 0, 1, inOut);
  const dot = dotPos(t);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <circle cx={CIRCLE.x} cy={Y} r={CIRCLE.r * circleK} fill="none" stroke={C.lavender} strokeWidth={2.6} opacity={circleK} />
      <line x1={-900} x2={dot.x} y1={Y} y2={Y} stroke="rgba(255,255,255,0.75)" strokeWidth={1.8} strokeDasharray="3000" strokeDashoffset={3000 * (1 - lineK)} />
      {Array.from({length: 13}, (_, k) => {
        const g = rayGeom(k);
        const st = CUE.raysIn + Math.abs(k - 6) * 0.05;
        const p = ramp(t, st, st + 0.9, 0, 1, inOut);
        if (p <= 0) return null;
        const pts = [];
        if (k % 2 === 1 && t > 13.4 && t < 14.7) {
          const u = (((t - 13.4) * 0.55 + k * 0.37) % 1 + 1) % 1;
          const q = bez(g.a, g.b, g.c, g.end, u);
          pts.push(<circle key="p" cx={q.x} cy={q.y} r={4.5} fill={C.lavender} opacity={(1 - ramp(t, 14.5, 14.7)) * dim} />);
        }
        return (
          <g key={k}>
            <path d={g.d} pathLength={1} fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth={1.3} strokeDasharray="1 1" strokeDashoffset={1 - p} opacity={dim} />
            <circle cx={g.end.x} cy={g.end.y} r={3.6} fill={C.lavender} opacity={ramp(t, st + 0.8, st + 0.95)} />
            {pts}
          </g>
        );
      })}
    </svg>
  );
}

function Icon({k, p}: {k: number; p: number}) {
  const s = {fill: 'none', stroke: '#141218', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, pathLength: 1, strokeDasharray: '1 1', strokeDashoffset: 1 - p};
  return (
    <svg width={64} height={64} viewBox="0 0 32 32">
      {k === 1 ? <path {...s} d="M16 3.5 L26 7.5 V15 C26 21.5 21.5 26 16 28.5 C10.5 26 6 21.5 6 15 V7.5 Z" /> : null}
      {k === 2 ? (
        <>
          <circle {...s} cx={13.5} cy={13.5} r={8.5} />
          <path {...s} d="M19.8 19.8 L27 27" />
        </>
      ) : null}
      {k === 3 ? (
        <>
          <circle {...s} cx={16} cy={16} r={12} />
          <path {...s} d="M19.6 11.6 C18.6 10.4 17.4 10 16 10 C13.8 10 12.4 11.2 12.4 12.8 C12.4 16.6 19.8 14.8 19.8 19 C19.8 20.8 18.2 22 16 22 C14.2 22 12.8 21.3 12 20 M16 7.8 V24.2" />
        </>
      ) : null}
    </svg>
  );
}

const ROW_TEXT = ['Minimum uptime target', 'Private and self-hosted', 'Built-in search for every model', 'Pay per use, lower rates at scale'];

function Row({t, k}: {t: number; k: number}) {
  const T = CUE.rows[k];
  const a1 = ramp(t, T, T + 0.12);
  const a2 = ramp(t, T + 0.15, T + 0.32);
  if (a1 <= 0) return null;
  const v = 99.9 * ramp(t, T + 0.22, T + 1.25, 0, 1, expoOut);
  const iconP = ramp(t, T + 0.28, T + 0.65, 0, 1, inOut);
  return (
    <div
      style={{
        position: 'absolute',
        left: ROW_L + (1 - a1) * 18,
        top: ROW_TOPS[k],
        width: ROW_W,
        height: ROW_H,
        borderRadius: 4,
        background: C.lavender,
        opacity: 0.6 * a1 + 0.4 * a2,
        boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
        color: '#121212',
        fontFamily: SANS,
      }}
    >
      {k === 0 ? (
        <div style={{position: 'absolute', left: 46, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontSize: 60, letterSpacing: -2}}>
          {v.toFixed(1)}
          <span style={{fontSize: 24, alignSelf: 'flex-start', marginTop: 30, marginLeft: 3}}>%</span>
        </div>
      ) : (
        <div style={{position: 'absolute', left: 96 - 32, top: ROW_H / 2 - 32}}>
          <Icon k={k} p={iconP} />
        </div>
      )}
      <div style={{position: 'absolute', left: 222, top: 27, width: 1.6, height: 70, background: 'rgba(30,26,40,0.6)'}} />
      <div style={{position: 'absolute', left: 245, top: 0, height: ROW_H, display: 'flex', alignItems: 'center', fontSize: 43, letterSpacing: -0.7}}>{ROW_TEXT[k]}</div>
    </div>
  );
}

function FeatureRays({t, dot}: {t: number; dot: P}) {
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
      {CUE.rows.map((T, k) => {
        const p = ramp(t, T - 0.15, T + 0.3, 0, 1, inOut);
        if (p <= 0) return null;
        const ry = ROW_TOPS[k] + ROW_H / 2;
        const a = dot;
        const b = {x: dot.x + 260, y: Y + (ry - Y) * 0.1};
        const c = {x: ROW_L - 260, y: ry};
        const d = {x: ROW_L, y: ry};
        const head = bez(a, b, c, d, p);
        return (
          <g key={k}>
            <path d={`M${a.x} ${a.y} C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}`} pathLength={1} fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth={2.2} strokeDasharray="1 1" strokeDashoffset={1 - p} />
            <circle cx={head.x} cy={head.y} r={4.5} fill={C.lavender} />
          </g>
        );
      })}
    </svg>
  );
}

export function Router({t}: {t: number}) {
  if (t < CUE.dotTravel - 0.02 || t > CUE.exit + 0.4) return null;
  const exit = 1 - ramp(t, CUE.exit, CUE.exit + 0.3, 0, 1, inOut);
  const cam = ramp(t, CUE.camera, CUE.cameraEnd, 0, 1, inOut);
  const s = 1 + (CAM.s - 1) * cam;
  const tx = CAM.tx * cam;
  const ty = CAM.ty * cam;
  const dot = dotPos(t);
  const dotScreen = {x: dot.x * s + tx, y: dot.y * s + ty};
  const titleA = ramp(t, CUE.titleIn, CUE.titleIn + 0.25) * (1 - ramp(t, CUE.titleOut, CUE.titleOut + 0.2, 0, 1, inOut));
  const leftLabel = ramp(t, CUE.leftFocus, CUE.leftFocus + 0.18) * (1 - ramp(t, CUE.titleOut, CUE.titleOut + 0.2, 0, 1, inOut));
  const rightLabel = ramp(t, CUE.rightFocus, CUE.rightFocus + 0.18) * (1 - ramp(t, CUE.titleOut, CUE.titleOut + 0.2, 0, 1, inOut));
  const both = ramp(t, CUE.circleIn + 0.05, CUE.circleIn + 0.35) * (1 - ramp(t, CUE.bothOut, CUE.bothOut + 0.25, 0, 1, inOut));
  const label: React.CSSProperties = {position: 'absolute', top: 810, fontFamily: SANS, fontSize: 60, letterSpacing: -1.6, lineHeight: '76px', color: C.white};
  return (
    <AbsoluteFill style={{opacity: exit}}>
      <Charts t={t} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 196, textAlign: 'center', fontFamily: MONO, fontSize: 44.5, color: C.lavenderText, opacity: titleA, whiteSpace: 'pre'}}>
        Most tools make you choose between the two
      </div>
      <div style={{...label, left: 122, opacity: leftLabel, transform: `translateY(${(1 - leftLabel) * 10}px)`}}>Low cost per request</div>
      <div style={{...label, right: 98, opacity: rightLabel, transform: `translateY(${(1 - rightLabel) * 10}px)`}}>Fast, steady answers</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 808, textAlign: 'center', fontFamily: SANS, fontSize: 74, letterSpacing: -2, lineHeight: '80px', color: '#CFC0FA', opacity: both, transform: `translateY(${(1 - ramp(t, CUE.circleIn + 0.05, CUE.circleIn + 0.35)) * 14}px)`}}>
        Why choose at all?
      </div>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
        <Fan t={t} />
        <DotRings t={t} x={dot.x} />
        <Node x={dot.x} y={dot.y} />
      </div>
      {t > CUE.rows[0] - 0.2 ? <FeatureRays t={t} dot={dotScreen} /> : null}
      {[0, 1, 2, 3].map((k) => (
        <Row key={k} t={t} k={k} />
      ))}
      {t > CUE.rows[0] - 0.2 ? <Node x={dotScreen.x} y={dotScreen.y} r={17 * CAM.s} /> : null}
    </AbsoluteFill>
  );
}
