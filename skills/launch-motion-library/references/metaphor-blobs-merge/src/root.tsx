import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import './font';
import {FieldBuild, FieldBurst, GooLayer} from './blobs';
import {Bubbles, CaptionLine, PromptLine} from './text';
import {DURATION, PAPER, SRC_H, SRC_W} from './timeline';

const FPS = 60;
const WIDTH = 1920;
const HEIGHT = 1080;

function Film() {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<AbsoluteFill style={{background: PAPER, overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 0, top: 0, width: SRC_W, height: SRC_H, transform: `scale(${WIDTH / SRC_W})`, transformOrigin: '0 0'}}>
				<FieldBuild t={t} />
				<GooLayer t={t} />
				<FieldBurst t={t} />
				<Bubbles t={t} />
				<PromptLine t={t} />
				<CaptionLine t={t} />
			</div>
		</AbsoluteFill>
	);
}

export const Root = () => <Composition id="Film" component={Film} width={WIDTH} height={HEIGHT} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />;
