import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {FONT, easeIn, ramp, useT} from '../ui';

// Words that collapse need a fixed pixel width (measured at 94px in FONT) so the width can animate to 0.
const WORDS: {text: string; w?: number; gray?: boolean; out?: number; collapse?: number}[] = [
	{text: 'Bring'},
	{text: 'your'},
	{text: 'team', w: 210, out: 2.43, collapse: 2.6},
	{text: 'agents', w: 290, out: 2.43, collapse: 2.6},
	{text: 'into', w: 160, out: 2.03, collapse: 2.15},
	{text: 'Chat', gray: true},
];
const GAP = 24;

export function Bring() {
	const t = useT();
	const shift = (1 - ramp(t, 0, 0.7)) * 200;
	return (
		<AbsoluteFill style={{background: '#fdfdfd', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{display: 'flex', transform: `translateX(${shift}px)`, fontFamily: FONT, fontSize: 94, lineHeight: 1, letterSpacing: -0.3}}>
				{WORDS.map((word, i) => {
					const tin = cues.bringWords[i] - cues.cuts.bring;
					const vis = t >= tin ? ramp(t, tin, tin + 0.06) : 0;
					const gone = word.out === undefined ? 0 : ramp(t, word.out, word.out + 0.07, easeIn);
					const shut = word.collapse === undefined ? 0 : ramp(t, word.collapse, word.collapse + 0.22);
					return (
						<span key={word.text} style={{display: 'inline-block', width: word.w === undefined ? undefined : word.w * (1 - shut), marginRight: i < WORDS.length - 1 ? GAP * (1 - shut) : 0, opacity: vis * (1 - gone), color: word.gray ? '#8d8d8d' : '#111', whiteSpace: 'nowrap', overflow: 'visible'}}>
							{word.text}
						</span>
					);
				})}
			</div>
		</AbsoluteFill>
	);
}
