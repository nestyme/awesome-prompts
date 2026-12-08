import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, DURATION_FRAMES, DURATION_S, FPS, INTER, Shot, camera, cameraTransform, inOutSine, ramp} from './clock';
import {AppScreen} from './scenes/AppScreen';
import {ToastStack} from './scenes/Toast';

// Lean toward the toast column while the stack fills, drift, then settle back.
const SHOTS: Shot[] = [
  {t: 0, x: 960, y: 540, s: 1.0},
  {t: 2.7, x: 1110, y: 470, s: 1.12},
  {t: 4.4, x: 1070, y: 500, s: 1.09},
  {t: 6.0, x: 980, y: 540, s: 1.02},
];

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = camera(t, SHOTS, inOutSine);
  // The app behind pans on its own, slower than the camera, so the two layers separate.
  const panX = ramp(t, 0, DURATION_S, 0, -150, (x) => x);
  const panY = ramp(t, 0, DURATION_S, 0, -40, inOutSine);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: cameraTransform(cam), transformOrigin: '0 0'}}>
        <AbsoluteFill style={{transform: `translate(${panX.toFixed(2)}px, ${panY.toFixed(2)}px)`}}>
          <AppScreen />
        </AbsoluteFill>
        <ToastStack t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const Root = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION_FRAMES} />
);
