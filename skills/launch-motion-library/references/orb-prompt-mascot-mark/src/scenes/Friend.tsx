import React from 'react';
import {AbsoluteFill} from 'remotion';
import {INK, SANS, STAGE, frameOf, mix, ramp, quadOut, useT} from '../ui';

const LILAC = '#8b84ea';
const GLYPH_TOP = 16;
// Measured per frame: each word is born lilac at a loose spot and drifts right, jumps to a second spot in ink and drifts again,
// then snaps into its slot in the two-line block. New word every 2 frames. Values are the left and top of the ink in px.
type W = {w: string; line: 0 | 1; lilac: [number, number[], number]; ink: [number, number[], number]; snap: number; gone: number};
const WORDS: W[] = [
	{w: 'Everyone', line: 0, lilac: [583, [428, 445, 459, 469], 320], ink: [587, [633, 641, 649, 655, 660], 319], snap: 592, gone: 639},
	{w: 'needs', line: 0, lilac: [584, [1092, 1106, 1116, 1126, 1134], 368], ink: [589, [976, 982, 988, 992, 996], 369], snap: 594, gone: 639},
	{w: 'a', line: 1, lilac: [586, [430, 438, 446, 452, 458], 702], ink: [591, [634, 637, 642, 646, 649], 701], snap: 596, gone: 642},
	{w: 'friend', line: 1, lilac: [588, [934, 941, 946, 952, 957], 808], ink: [593, [694, 697, 702, 706, 708], 807], snap: 598, gone: 642},
	{w: 'with', line: 1, lilac: [590, [752, 758, 763, 767, 770], 653], ink: [595, [913, 915, 917, 919, 921], 652], snap: 600, gone: 644},
	{w: 'taste', line: 1, lilac: [592, [1224, 1228, 1231, 1234, 1238], 743], ink: [597, [1077, 1079, 1080, 1082, 1084], 742], snap: 602, gone: 644},
];

export function Friend() {
	const t = useT();
	const f = frameOf(t);
	// After the first snap the block glides 25 px right and stops (0.37 s, ease-out).
	const drift = mix(-25, 0, ramp(t, 592 / 30, 603 / 30, quadOut));
	const text = {fontFamily: SANS, fontWeight: 500, fontSize: 72, lineHeight: '72px', letterSpacing: -1.2, whiteSpace: 'pre' as const};

	const loose = WORDS.map((w, i) => {
		if (f < w.lilac[0] || f >= w.snap) return null;
		const inInk = f >= w.ink[0];
		const [start, xs, y] = inInk ? w.ink : w.lilac;
		const x = xs[Math.min(xs.length - 1, f - start)];
		return (
			<div key={i} style={{...text, position: 'absolute', left: x, top: y - GLYPH_TOP, color: inInk ? INK : LILAC}}>
				{w.w}
			</div>
		);
	});

	const lineOf = (line: 0 | 1) =>
		WORDS.filter((w) => w.line === line).map((w, i, arr) => (
			<span key={i} style={{opacity: f >= w.snap && f < w.gone ? 1 : 0}}>
				{w.w}
				{i < arr.length - 1 ? ' ' : ''}
			</span>
		));

	return (
		<AbsoluteFill style={{background: STAGE}}>
			{loose}
			<div style={{...text, position: 'absolute', left: 0, width: 1920, top: 472 - GLYPH_TOP, textAlign: 'center', color: INK, transform: `translateX(${drift}px)`}}>
				<div>{lineOf(0)}</div>
				<div style={{marginTop: 8}}>{lineOf(1)}</div>
			</div>
		</AbsoluteFill>
	);
}
