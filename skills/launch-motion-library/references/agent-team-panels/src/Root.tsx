import React from 'react';
import {AbsoluteFill, Composition, Sequence} from 'remotion';
import cues from './cues.json';
import {Bring} from './scenes/Bring';
import {ChatThread} from './scenes/ChatThread';
import {Collage} from './scenes/Collage';
import {Create} from './scenes/Create';
import {End} from './scenes/End';
import {Hello} from './scenes/Hello';
import {Working} from './scenes/Working';

const f = (s: number) => Math.round(s * cues.fps);
const c = cues.cuts;
const TOTAL = f(cues.duration);

// The preroll shows the green collage frozen mid-assembly, so the film opens on motion already in progress.
const SHOTS: [number, number, React.ReactNode][] = [
	[c.preroll, c.create, <Collage kind="green" at={1.25} />],
	[c.create, c.hello, <Create />],
	[c.hello, c.peach, <Hello />],
	[c.peach, c.purple, <Collage kind="peach" />],
	[c.purple, c.green, <Collage kind="purple" />],
	[c.green, c.working, <Collage kind="green" />],
	[c.working, c.bring, <Working />],
	[c.bring, c.chatA, <Bring />],
	[c.chatA, c.logo, <ChatThread />],
	[c.logo, cues.duration, <End />],
];

function Film() {
	return (
		<AbsoluteFill style={{background: '#fdfdfd'}}>
			{SHOTS.map(([a, b, node]) => (
				<Sequence key={a} from={f(a)} durationInFrames={f(b) - f(a)}>{node}</Sequence>
			))}
		</AbsoluteFill>
	);
}

export const Root = () => <Composition id="Film" component={Film} width={1920} height={1080} fps={cues.fps} durationInFrames={TOTAL} />;
