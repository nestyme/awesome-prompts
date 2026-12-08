import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {DURATION, FPS, clamp, inOutSine, outCubic, ramp} from './clock';
import {BEAT, CUTS, POPS, VOICE, WHOOSH_LEAD, duck, musicGain} from './cues';
import {Sound} from './Sound';

const {fontFamily} = loadFont('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});

const BG = '#0e1116';
const INK = '#f2f4f7';
const MUTED = '#8b93a1';
const ACCENT = '#4f8cff';
const WARM = '#ffb35c';

// Scene boundaries come from the same CUTS the whooshes use.
const BOUNDS = [0, ...CUTS, DURATION];
const popsIn = (i: number) => POPS.filter((p) => p >= BOUNDS[i] && p < BOUNDS[i + 1]);

// An element that appears on a pop time. Its sound plays on the same frame it first shows.
function Pop({t, at, children, style}: {t: number; at: number; children?: React.ReactNode; style?: React.CSSProperties}) {
  const p = clamp((t - at) / 0.35);
  if (t < at) return null;
  return <div style={{...style, opacity: clamp((t - at) / 0.08), transform: `scale(${outCubic(p).toFixed(4)})`}}>{children}</div>;
}

const box: React.CSSProperties = {borderRadius: 22, background: '#1a1f28', border: '1px solid #2a303b', display: 'flex', alignItems: 'center', justifyContent: 'center', color: INK, fontWeight: 600};

function SceneBody({i, t}: {i: number; t: number}) {
  const pops = popsIn(i);
  if (i === 0)
    return (
      <div style={{display: 'flex', gap: 36}}>
        {['Plan', 'Track', 'Ship'].map((w, k) => (
          <Pop key={w} t={t} at={pops[k]} style={{...box, width: 300, height: 220, fontSize: 44}}>{w}</Pop>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div style={{display: 'flex', flexDirection: 'column', gap: 26, width: 900}}>
        <Pop t={t} at={pops[0]} style={{...box, height: 110, fontSize: 34, justifyContent: 'flex-start', padding: '0 36px', transformOrigin: '0% 50%'}}>Avery: can we ship Friday?</Pop>
        <Pop t={t} at={pops[1]} style={{...box, height: 110, fontSize: 34, justifyContent: 'flex-end', padding: '0 36px', background: ACCENT, border: 'none', transformOrigin: '100% 50%'}}>Yes, the plan is ready.</Pop>
      </div>
    );
  if (i === 2)
    return (
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 40, height: 380}}>
        {[0.45, 0.7, 0.95].map((h, k) => (
          <Pop key={k} t={t} at={pops[k]} style={{width: 150, height: 380 * h, borderRadius: 18, background: k === 2 ? ACCENT : '#2c3a55', transformOrigin: '50% 100%'}} />
        ))}
      </div>
    );
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
      <Pop t={t} at={pops[0]} style={{width: 110, height: 110, borderRadius: 32, background: INK}} />
      <div style={{fontSize: 110, fontWeight: 700, color: INK, letterSpacing: '-0.03em', opacity: ramp(t, pops[0] + 0.1, pops[0] + 0.5), transform: `translateX(${(1 - ramp(t, pops[0] + 0.1, pops[0] + 0.5)) * -20}px)`}}>Product</div>
    </div>
  );
}

// Fast crossfade on each cut: 0.12 s fade, the new scene lands from 106% size. Each scene pushes in slowly.
function Stage({t}: {t: number}) {
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 720, overflow: 'hidden'}}>
      {BOUNDS.slice(0, -1).map((a, i) => {
        const b = BOUNDS[i + 1];
        const last = i === BOUNDS.length - 2;
        if (t < a - 0.001 || (!last && t >= b + 0.12)) return null;
        const fadeIn = i === 0 ? 1 : clamp((t - a) / 0.12);
        const fadeOut = last ? 0 : clamp((t - b) / 0.12);
        const land = i === 0 ? 0 : 1 - inOutSine(clamp((t - a) / 0.3));
        const push = 0.04 * inOutSine(clamp((t - a) / (b - a)));
        return (
          <AbsoluteFill key={i} style={{alignItems: 'center', justifyContent: 'center', opacity: fadeIn * (1 - fadeOut), transform: `scale(${(1 + 0.06 * land + push).toFixed(5)})`}}>
            <SceneBody i={i} t={t} />
          </AbsoluteFill>
        );
      })}
    </div>
  );
}

// The sound map: what plays when, drawn from the same cue sheet. Delete it for a clean film.
const MAP = {x: 160, y: 760, w: 1600, lane: 70};
const X = (s: number) => MAP.x + (s / DURATION) * MAP.w;

function SoundMap({t}: {t: number}) {
  const n = Math.round(DURATION * FPS);
  const pts = Array.from({length: n + 1}, (_, k) => `${X(k / FPS).toFixed(1)},${(MAP.y + MAP.lane - 10 - musicGain(k / FPS, DURATION) * 100).toFixed(1)}`).join(' ');
  const yFx = MAP.y + MAP.lane * 1.5;
  const yVo = MAP.y + MAP.lane * 2.4;
  const lit = (at: number) => (t >= at ? 1 : 0.35);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: DURATION / BEAT + 1}, (_, k) => (
        <line key={k} x1={X(k * BEAT)} x2={X(k * BEAT)} y1={MAP.y - 10} y2={MAP.y + MAP.lane * 3} stroke={k % 4 === 0 ? '#3a414d' : '#222833'} strokeWidth={k % 4 === 0 ? 2 : 1} />
      ))}
      <text x={MAP.x - 20} y={MAP.y + 40} fill={MUTED} fontSize={20} textAnchor="end" fontFamily={fontFamily}>music</text>
      <text x={MAP.x - 20} y={yFx + 7} fill={MUTED} fontSize={20} textAnchor="end" fontFamily={fontFamily}>effects</text>
      <text x={MAP.x - 20} y={yVo + 7} fill={MUTED} fontSize={20} textAnchor="end" fontFamily={fontFamily}>voice</text>
      <polyline points={pts} fill="none" stroke={ACCENT} strokeWidth={3} strokeLinejoin="round" />
      {CUTS.map((c) => (
        <polygon key={c} points={`${X(c - WHOOSH_LEAD)},${yFx + 12} ${X(c)},${yFx - 14} ${X(c)},${yFx + 12}`} fill={WARM} opacity={lit(c - WHOOSH_LEAD)} />
      ))}
      {POPS.map((p) => (
        <circle key={p} cx={X(p)} cy={yFx} r={7 + 5 * (1 - clamp((t - p) / 0.3)) * (t >= p ? 1 : 0)} fill={INK} opacity={lit(p)} />
      ))}
      {VOICE.map((v) => (
        <g key={v.file} opacity={lit(v.start)}>
          <rect x={X(v.start)} y={yVo - 16} width={X(v.end) - X(v.start)} height={32} rx={8} fill="#24324c" />
          <text x={X(v.start) + 12} y={yVo + 7} fill={INK} fontSize={18} fontFamily={fontFamily}>{v.text}</text>
        </g>
      ))}
      <line x1={X(t)} x2={X(t)} y1={MAP.y - 20} y2={MAP.y + MAP.lane * 3 + 6} stroke={INK} strokeWidth={2} />
      <text x={MAP.x + MAP.w} y={MAP.y - 26} fill={MUTED} fontSize={20} textAnchor="end" fontFamily={fontFamily}>
        {`beat ${Math.floor(t / BEAT) + 1}, music ${(20 * Math.log10(Math.max(1e-4, musicGain(t, DURATION)))).toFixed(1)} dB, duck ${Math.round(duck(t) * 100)}%`}
      </text>
    </svg>
  );
}

function Film({map = true}: {map?: boolean}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{background: BG, fontFamily}}>
      <Stage t={t} />
      {map ? <SoundMap t={t} /> : null}
      <Sound />
    </AbsoluteFill>
  );
}

export const Root = () => (
  <>
    <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} defaultProps={{map: true}} />
    <Composition id="Clean" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} defaultProps={{map: false}} />
  </>
);
