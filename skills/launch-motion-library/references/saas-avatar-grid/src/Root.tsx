import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CUE, DURATION_FRAMES, FPS, INTER, Shot, camera, cameraTransform, inOutSine, ramp} from './clock';
import {CARD, Team} from './scenes/Team';

// One slow pan from the owner side of the grid toward the counter, with a gentle scale breath.
const SHOTS: Shot[] = [
  {t: 0, x: 880, y: 560, s: 1.06},
  {t: 3.0, x: 980, y: 530, s: 1.1},
  {t: 6.0, x: 1060, y: 545, s: 1.05},
];

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const cam = camera(t, SHOTS, inOutSine);
  const enter = ramp(t, CUE.cardIn, CUE.cardIn + 0.6);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: INTER, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: cameraTransform(cam), transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', left: CARD.x, top: CARD.y, width: CARD.w, height: CARD.h, opacity: enter, transform: `translateY(${Math.round(24 * (1 - enter))}px)`}}>
          <Team t={t} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

export const Root = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION_FRAMES} />
);
