import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, DURATION_FRAMES, FPS, INTER, Shot, camera, inOutSine} from './clock';
import {Backdrop} from './scenes/Backdrop';
import {Stack} from './scenes/Stack';
import {Chips} from './scenes/Chips';

// Camera pan. Each layer follows it with its own factor: far layers move less, near layers more.
const SHOTS: Shot[] = [
  {t: 0, x: -70, y: 10, s: 1},
  {t: 1.5, x: 50, y: -20, s: 1.04},
  {t: 3.0, x: -40, y: 10, s: 1.07},
  {t: 4.5, x: 60, y: -14, s: 1.05},
  {t: 6.0, x: 0, y: 0, s: 1.02},
];

export const PARALLAX = {back: 0.35, cards: 1, front: 1.75};

const layer = (cam: Shot, f: number): React.CSSProperties => ({
  transform: `translate(${(-cam.x * f).toFixed(2)}px, ${(-cam.y * f).toFixed(2)}px) scale(${(1 + (cam.s - 1) * f).toFixed(4)})`,
  transformOrigin: '50% 50%',
});

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = camera(t, SHOTS, inOutSine);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER, overflow: 'hidden'}}>
      <AbsoluteFill style={layer(cam, PARALLAX.back)}>
        <Backdrop />
      </AbsoluteFill>
      <AbsoluteFill style={layer(cam, PARALLAX.cards)}>
        <Stack t={t} />
      </AbsoluteFill>
      <AbsoluteFill style={layer(cam, PARALLAX.front)}>
        <Chips t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const Root = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION_FRAMES} />
);
