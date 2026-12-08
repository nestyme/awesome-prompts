import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, CUE, FPS, H, LENGTH_S, W, blurOf, inOutCubic, ramp} from './clock';
import {follow, frame, pushScale} from './scenes/camera';
import {Field} from './scenes/Field';
import {Avatar, Reply} from './scenes/Reply';
import {ResultCard} from './scenes/ResultCard';
import {FOCUS_Y, PROMPT_1, PROMPT_2} from './scenes/layout';

// Round 1: prompt, thread, result. One long take, the camera pushes all the way.
const RoundOne: React.FC<{t: number}> = ({t}) => {
  const out = ramp(t, CUE.fade, CUE.fadeEnd, 0, 1, inOutCubic);
  if (out >= 1) return null;
  const s = pushScale(t, 0);
  const y = follow(t, FOCUS_Y);
  return (
    <AbsoluteFill style={{opacity: 1 - out, filter: blurOf(6 * out)}}>
      <AbsoluteFill style={{transform: frame(960, y, s), transformOrigin: '0 0'}}>
        <Field t={t} text={PROMPT_1} inAt={CUE.fieldIn} typeAt={CUE.type} typeEnd={CUE.typeEnd} sendAt={CUE.send} />
        <Avatar t={t} />
        <Reply t={t} />
        <ResultCard t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Round 2 starts with a fresh field and its own push from 1x.
const RoundTwo: React.FC<{t: number}> = ({t}) => {
  if (t < CUE.field2) return null;
  return (
    <AbsoluteFill style={{transform: frame(960, 540, pushScale(t, CUE.field2)), transformOrigin: '0 0'}}>
      <Field t={t} text={PROMPT_2} inAt={CUE.field2} typeAt={CUE.type2} typeEnd={CUE.type2End} />
    </AbsoluteFill>
  );
};

const Film: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  return (
    <AbsoluteFill style={{background: C.bg, overflow: 'hidden'}}>
      <RoundOne t={t} />
      <RoundTwo t={t} />
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <Composition id="Film" component={Film} width={W} height={H} fps={FPS} durationInFrames={Math.round(LENGTH_S * FPS)} />
);
