import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {DURATION, FPS, inOutSine, ramp} from './clock';
import {lineStyle} from './reveal';

const {fontFamily} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['latin']});

// Every line: text, enter time, exit time (seconds). The next line starts while the previous one
// is still leaving (0.1 s overlap), so the screen is never empty and never shows two resting lines.
type Line = {text: string; sub?: string; inAt: number; outAt?: number};
export const LINES: Line[] = [
  {text: 'Plan the week in one place.', inAt: 0.3, outAt: 1.9},
  {text: 'Every project, every update.', sub: 'Shared with the whole team.', inAt: 2.1, outAt: 3.7},
  {text: 'Ready when your team is.', inAt: 3.9, outAt: 5.0},
];
const LOCKUP = {inAt: 5.3}; // the ending starts only after the last line has fully left (5.0 + 0.3 s)

function Line({t, line}: {t: number; line: Line}) {
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{...lineStyle(t, line.inAt, line.outAt), fontSize: 92, fontWeight: 700, letterSpacing: '-0.025em', color: '#f4f5f7', whiteSpace: 'nowrap', padding: '8px 16px'}}>
        {line.text}
      </div>
      {line.sub ? (
        // A second line uses the same reveal, 0.12 s later. Still one whole line at a time.
        <div style={{...lineStyle(t, line.inAt + 0.12, line.outAt), fontSize: 40, fontWeight: 400, color: '#a3a9b4', marginTop: 18, whiteSpace: 'nowrap', padding: '4px 12px'}}>
          {line.sub}
        </div>
      ) : null}
    </div>
  );
}

function Lockup({t}: {t: number}) {
  const mark = ramp(t, LOCKUP.inAt, LOCKUP.inAt + 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
        <div style={{width: 72, height: 72, borderRadius: 20, background: '#f4f5f7', opacity: mark, transform: `scale(${0.9 + 0.1 * mark})`}} />
        <div style={{...lineStyle(t, LOCKUP.inAt + 0.1), fontSize: 84, fontWeight: 700, letterSpacing: '-0.03em', color: '#f4f5f7'}}>Product</div>
      </div>
      <div style={{...lineStyle(t, LOCKUP.inAt + 0.3), fontSize: 34, color: '#a3a9b4'}}>Plan, track, ship.</div>
    </div>
  );
}

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // A slow camera push over the whole film and a drifting light keep every frame alive between lines.
  const push = 1 + 0.035 * inOutSine(t / DURATION);
  const lx = 30 + 40 * inOutSine(t / DURATION);
  return (
    <AbsoluteFill style={{background: '#101318', fontFamily, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: '#0C0E12'}} />
      <AbsoluteFill style={{transform: `scale(${push})`, transformOrigin: '50% 50%'}}>
        {LINES.map((l, i) => <Line key={i} t={t} line={l} />)}
        <Lockup t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const Root = () => <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />;
