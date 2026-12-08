import React from 'react';
import {AbsoluteFill, Composition, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {DURATION, FPS, inOutSine} from './clock';
import {Scene, crossfadeStyle, presence, validate} from './sequencer';
import {Board, Chart, Ending, Inbox} from './scenes';

const {fontFamily} = loadFont('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']});

// The whole film on one clock. Overlaps are the crossfades. The ending starts after the chart has left.
export const SCENES: Scene[] = validate([
  {id: 'inbox', start: 0, end: 2.4},
  {id: 'board', start: 2.0, end: 4.6},
  {id: 'chart', start: 4.2, end: 6.4},
  {id: 'ending', start: 6.5, end: DURATION, ending: true},
]);
const VIEWS: Record<string, React.FC<{t: number; start: number}>> = {inbox: Inbox, board: Board, chart: Chart, ending: Ending};

// Things that live across scenes read the same global t, so they never jump at a scene change.
function Camera({t, children}: {t: number; children: React.ReactNode}) {
  const p = inOutSine(t / DURATION);
  return <AbsoluteFill style={{transform: `translateX(${(30 - 60 * p).toFixed(3)}px) scale(${(1 + 0.05 * p).toFixed(5)})`}}>{children}</AbsoluteFill>;
}

function Rail({progress, label}: {progress: number; label: string}) {
  return (
    <div style={{position: 'absolute', left: 160, right: 160, bottom: 70}}>
      <div style={{fontSize: 22, color: '#6b7280', marginBottom: 10}}>{label}</div>
      <div style={{height: 6, borderRadius: 3, background: '#dfe3ea'}}>
        <div style={{height: 6, borderRadius: 3, background: '#2f6bff', width: `${(progress * 100).toFixed(3)}%`}} />
      </div>
    </div>
  );
}

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{background: '#eef1f5', fontFamily}}>
      <Camera t={t}>
        {SCENES.map((s, i) => {
          const p = presence(t, SCENES, i);
          if (!p.on || p.opacity <= 0) return null;
          const View = VIEWS[s.id];
          return (
            <AbsoluteFill key={s.id} style={{alignItems: 'center', justifyContent: 'center', ...crossfadeStyle(p)}}>
              <div style={{position: 'relative'}}><View t={t} start={s.start} /></div>
            </AbsoluteFill>
          );
        })}
      </Camera>
      <Rail progress={t / DURATION} label="One clock: this rail and the camera run through every scene" />
    </AbsoluteFill>
  );
}

// The bug, for comparison: inside <Sequence>, useCurrentFrame() returns LOCAL frames.
// Anything shared (camera, rail) restarts at every scene, and there is no overlap, so cuts are hard.
function LocalScene({id}: {id: string}) {
  const local = useCurrentFrame() / FPS;
  const View = VIEWS[id];
  const len = SCENES.find((s) => s.id === id)!;
  return (
    <AbsoluteFill style={{background: '#eef1f5', fontFamily}}>
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `translateX(${30 - 60 * (local / (len.end - len.start))}px)`}}>
        <div style={{position: 'relative'}}><View t={local} start={0} /></div>
      </AbsoluteFill>
      <Rail progress={local / (len.end - len.start)} label="Sequence local time: the rail and the camera restart at every cut" />
    </AbsoluteFill>
  );
}

function SequenceBug() {
  const cuts = [0, 2.2, 4.4, 6.5, DURATION];
  return (
    <>
      {SCENES.map((s, i) => (
        <Sequence key={s.id} from={Math.round(cuts[i] * FPS)} durationInFrames={Math.round((cuts[i + 1] - cuts[i]) * FPS)}>
          <LocalScene id={s.id} />
        </Sequence>
      ))}
    </>
  );
}

export const Root = () => (
  <>
    <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} />
    <Composition id="SequenceBug" component={SequenceBug} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} />
  </>
);
