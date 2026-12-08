import React from 'react';
import {AbsoluteFill, Composition, useCurrentFrame} from 'remotion';
import cues from './cues.json';
import {Friend} from './scenes/Friend';
import {MarkBuild} from './scenes/MarkBuild';
import {MascotTurn} from './scenes/MascotTurn';
import {Meet} from './scenes/Meet';
import {Montage} from './scenes/Montage';
import {Opening} from './scenes/Opening';
import {Orb} from './scenes/Orb';
import {Prompt} from './scenes/Prompt';
import {Row} from './scenes/Row';
import {Status} from './scenes/Status';
import {Stickers} from './scenes/Stickers';
import {STAGE} from './ui';

const c = cues.cuts;
const TOTAL = Math.round(cues.duration * cues.fps);

// [start s, end s, scene]. Every scene reads film time, so its numbers match the measured seconds directly.
// The mid-film mark (5.933 to 8.833) is layered over the strobe frames of the opening until 6.2.
const SHOTS: [number, number, React.ReactNode][] = [
	[c.words, c.markDisc, <Opening />],
	[c.markDot, c.orb, <MarkBuild variant="mid" start={c.markDot} />],
	[c.orb, c.prompt, <Orb />],
	[c.prompt, c.status, <Prompt />],
	[c.status, c.friend, <Status />],
	[c.friend, c.meet, <Friend />],
	[c.meet, c.montage, <Meet />],
	[c.montage, c.mascot, <Montage />],
	[c.mascot, c.row, <MascotTurn />],
	[c.row, c.stickers, <Row />],
	[c.stickers, c.end, <Stickers />],
	[c.end, cues.duration, <MarkBuild variant="end" start={c.end} />],
];

function Film() {
	const frame = useCurrentFrame();
	return (
		<AbsoluteFill style={{background: STAGE}}>
			{SHOTS.map(([a, b, node], i) =>
				frame >= Math.round(a * cues.fps) && frame < Math.round(b * cues.fps) ? <React.Fragment key={i}>{node}</React.Fragment> : null,
			)}
		</AbsoluteFill>
	);
}

export const Root = () => <Composition id="Film" component={Film} width={1920} height={1080} fps={cues.fps} durationInFrames={TOTAL} />;
