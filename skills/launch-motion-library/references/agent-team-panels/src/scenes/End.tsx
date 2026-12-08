import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {FONT, Mark, backOut, mix, ramp, useT} from '../ui';

const WORD = cues.cuts.wordmark - cues.cuts.logo;
const FIRST = 'Product';
const SECOND = ' Agent';
// Rendered width of FIRST + SECOND at 120px. Re-measure when you change the words, or the lockup sits off center.
const TEXT_W = 812;
const GAP = 38;
const MARK_END = 112;
const END_CX = 960 - (GAP + TEXT_W) / 2;

export function End() {
	const t = useT();
	const pop = ramp(t, 0, 0.3, backOut);
	const shrink = ramp(t, WORD - 0.2, WORD);
	const slide = ramp(t, WORD, WORD + 0.35);
	const size = mix(mix(120, 202, pop), mix(120, MARK_END, slide), shrink);
	const cx = mix(960, END_CX, slide);
	const first = ramp(t, WORD + 0.02, WORD + 0.08);
	const second = ramp(t, WORD + 0.18, WORD + 0.24);
	return (
		<AbsoluteFill style={{background: '#fdfdfd'}}>
			<div style={{position: 'absolute', left: cx - size / 2, top: 540 - size / 2}}>
				<Mark size={size} />
			</div>
			<div style={{position: 'absolute', left: cx + MARK_END / 2 + GAP, top: 540 - 66, fontFamily: FONT, fontWeight: 500, fontSize: 120, lineHeight: '132px', color: '#0a0a0a', letterSpacing: -1, whiteSpace: 'nowrap'}}>
				<span style={{opacity: first}}>{FIRST}</span>
				<span style={{opacity: second, whiteSpace: 'pre'}}>{SECOND}</span>
			</div>
		</AbsoluteFill>
	);
}
