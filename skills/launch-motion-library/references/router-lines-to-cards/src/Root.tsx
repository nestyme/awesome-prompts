import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CUE, DURATION_FRAMES, FPS, ramp, inOut} from './timeline';
import {Chrome, Grid} from './scenes/Chrome';
import {Intro} from './scenes/Intro';
import {Router} from './scenes/Router';
import {EndCard} from './scenes/EndCard';

const PANEL = {x: 107, y: 290, w: 1704, h: 460};

function Film() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const exit = 1 - ramp(t, CUE.exit, CUE.exit + 0.3, 0, 1, inOut);
  const fullGrid = (t < 6.5 ? ramp(t, 0, 1.0, 0.55, 1) * (1 - ramp(t, 6.1, 6.4, 0, 1, inOut)) : ramp(t, CUE.camera + 0.05, CUE.cameraEnd - 0.1, 0, 1, inOut)) * exit;
  const panelGrid = ramp(t, CUE.panelIn, 6.6) * (1 - ramp(t, CUE.camera, CUE.camera + 0.45, 0, 1, inOut));
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <Grid t={t} opacity={fullGrid} />
      {panelGrid > 0 ? <Grid t={t} opacity={panelGrid} clip={PANEL} /> : null}
      <Chrome t={t} />
      <Intro t={t} />
      <Router t={t} />
      <EndCard t={t} />
    </AbsoluteFill>
  );
}

export const Root = () => <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION_FRAMES} />;
