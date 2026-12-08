import React from 'react';
import {Composition} from 'remotion';
import {Film} from './film';
import {DURATION, FPS} from './timing';

export const Root: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION} />
);
