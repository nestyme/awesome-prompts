import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, DURATION_FRAMES, FPS, INTER, camera, cameraTransform, inOutSine, Shot} from './clock';
import {AppWindow} from './scenes/AppWindow';
import {Cursor} from './scenes/Cursor';

// Camera leans toward the tab that is about to be clicked, then toward the panel below it.
const SHOTS: Shot[] = [
  {t: 0, x: 960, y: 560, s: 1},
  {t: 1.1, x: 880, y: 430, s: 1.07},
  {t: 2.2, x: 960, y: 450, s: 1.1},
  {t: 3.3, x: 1040, y: 470, s: 1.12},
  {t: 4.4, x: 1080, y: 560, s: 1.14},
  {t: 5.4, x: 1000, y: 560, s: 1.06},
  {t: 6.0, x: 980, y: 550, s: 1.04},
];

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = camera(t, SHOTS, inOutSine);
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #F2F4F7 0%, ${C.bg} 100%)`, fontFamily: INTER, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: cameraTransform(cam), transformOrigin: '0 0'}}>
        <AppWindow t={t} />
        <Cursor t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const Root = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION_FRAMES} />
);
