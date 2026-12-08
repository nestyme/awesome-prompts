import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Mascot, SERIF, STAGE, cubicIn, frameOf, linear, mix, ramp, useT} from '../ui';

// One flat colour per letter instead of gradient text: purple to pink on the first word, pink to amber on the second.
const MEET: [string, string][] = [['M', '#b56fd9'], ['e', '#c873c4'], ['e', '#d978ad'], ['t', '#e47f9c']];
const YOURS: [string, string][] = [['y', '#ec8a86'], ['o', '#ef9a6c'], ['u', '#f0a75a'], ['r', '#f1b24c'], ['s', '#f2b945']];
const SPLIT_START = 22.333;
const SPLIT_DUR = 0.4;

// A word appears 120 px low and soft for 2 frames, then jumps into place sharp.
function word(f: number, born: number) {
	if (f < born) return {on: false, dy: 0, opacity: 0, blur: 0};
	if (f < born + 4) return {on: true, dy: 120, opacity: f < born + 2 ? 0.35 : 0.75, blur: f < born + 2 ? 8 : 3};
	return {on: true, dy: 0, opacity: 1, blur: 0};
}

export function Meet() {
	const t = useT();
	const f = frameOf(t);
	const p = ramp(t, SPLIT_START, SPLIT_START + SPLIT_DUR, cubicIn);
	const v = Math.max(0, (t - SPLIT_START) / SPLIT_DUR);
	const speedBlur = t > SPLIT_START ? Math.min(14, (3 * v * v * 380) / SPLIT_DUR / 160) : 0;
	const a = word(f, 646);
	const b = word(f, 652);
	const peek = ramp(t, 22.6, 22.733, linear);
	const style = {position: 'absolute' as const, top: 452, fontFamily: SERIF, fontStyle: 'italic' as const, fontWeight: 600, fontSize: 150, lineHeight: '150px', whiteSpace: 'pre' as const};
	return (
		<AbsoluteFill style={{background: STAGE}}>
			<div style={{...style, left: 590 - 369 * p, transform: `translateY(${a.dy}px)`, opacity: a.opacity, filter: `blur(${a.blur + speedBlur}px)`}}>
				{MEET.map(([c, col], i) => <span key={i} style={{color: col}}>{c}</span>)}
			</div>
			<div style={{...style, left: 948 + 405 * p, top: 452 + 22, transform: `translateY(${b.dy}px)`, opacity: b.opacity, filter: `blur(${b.blur + speedBlur}px)`}}>
				{YOURS.map(([c, col], i) => <span key={i} style={{color: col}}>{c}</span>)}
			</div>
			{peek > 0 ? (
				<div style={{position: 'absolute', left: 917 - 75, top: mix(1080, 749, peek)}}>
					<Mascot size={150} />
				</div>
			) : null}
		</AbsoluteFill>
	);
}
