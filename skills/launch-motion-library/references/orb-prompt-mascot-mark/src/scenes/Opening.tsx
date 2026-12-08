import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {GREY_INK, INK, SANS, STAGE, STAGE_WHITE, Wash, expoOut, frameOf, mix, ramp, useT} from '../ui';

const BIRTH = '#e5bf41';
const C = cues.cuts;

// Line 1, measured frame by frame: each word is born in yellow at a far spot, turns ink,
// and jumps (no tween) to its slot in 3 to 5 held poses. [frame, dx, dy] from the final slot.
const L1 = [
	{w: 'Your', born: 0, ink: 3, steps: [[0, -190, -246], [3, -44, -248], [5, 0, -248], [8, -2, -186], [10, 0, -124], [13, 0, 0]], exit: [48, -72, 0], gone: 52},
	{w: 'idea', born: 3, ink: 6, steps: [[3, 248, 335], [4, 57, 336], [7, 0, 335], [9, -1, 252], [12, 0, 167], [14, 0, 0]], exit: [50, 1, 60], gone: 54},
	{w: "isn't", born: 6, ink: 7, steps: [[6, 54, -383], [8, 1, -385], [11, 0, -288], [13, 0, -191], [16, 0, 0]], exit: [52, 0, -60], gone: 56},
	{w: 'the', born: 7, ink: 10, steps: [[7, 42, 155], [10, 0, 155], [12, 0, 117], [15, 0, 78], [17, 0, 0]], exit: [56, 0, -35], gone: 58},
	{w: 'problem', born: 10, ink: 11, steps: [[10, 414, -26], [11, 413, -113], [13, 412, 1], [15, 206, 1], [17, 0, 0]], exit: [56, -2, 50], gone: 60},
];

// Line 2: born yellow 2 frames apart, the group glides right 66 px (expo-out, 0.72 s), leaves word by word while stepping up.
const L2 = [
	{w: 'The', born: 60, ink: 62, gone: 95},
	{w: 'slop', born: 62, ink: 64, gone: 99},
	{w: 'is!', born: 64, ink: 66, gone: 102},
];
const L2_RISE: [number, number][] = [[94, -3], [95, -4], [97, -13], [100, -32]];

// Line 3: centred text that re-lays out on every new word (one word every 4 frames, then one letter every 2 frames).
const L3_WORDS: [string, number][] = [['All', 102], ['you', 106], ['need', 110], ['is', 114]];
const L3_WORDS_2: [string, number][] = [['a', 118], ['little', 122], ['more', 126]];
const L3_LETTERS: [string, number, string][] = [['c', 130, '#b77eab'], ['o', 132, '#cf84a0'], ['l', 134, '#dc8590'], ['o', 136, '#e6827a'], ['r', 138, '#e78c5c'], ['!', 140, '#e3924a']];
const L3_TOP: [number, number][] = [[102, 562], [106, 510], [110, 490], [114, 478], [118, 470], [122, 463], [126, 459], [130, 455], [134, 453], [138, 451]];

const held = <T,>(f: number, table: [number, T][], fallback: T): T => {
	let v = fallback;
	for (const [k, val] of table) if (f >= k) v = val;
	return v;
};

const strobeAt = (t: number) => {
	let kind = 'none';
	for (const [s, k] of cues.strobe as [number, string][]) if (t >= s - 1e-6) kind = k;
	return kind;
};

const patternAt = (t: number) => {
	let p = cues.patterns[0] as [number, string[], number];
	for (const row of cues.patterns as [number, string[], number][]) if (t >= row[0] - 1e-6) p = row;
	return p;
};

function Strobe({kind, t}: {kind: string; t: number}) {
	if (kind === 'gradA')
		return <Wash base="#e2d2cf" blobs={[[300, 200, 520, '#eeddce'], [1600, 250, 520, '#e0d0d2'], [300, 900, 520, '#c8b4be'], [1600, 880, 520, '#d8bdb8']]} />;
	if (kind === 'gradB')
		return <Wash base="#dcb4bf" blobs={[[300, 200, 520, '#d29db2'], [1600, 250, 520, '#e39aaa'], [300, 900, 520, '#cbbed2'], [1600, 880, 520, '#e4c9c7']]} />;
	if (kind === 'red') return <Wash base="#c20205" blobs={[[250, 180, 420, '#d43644']]} blur={180} />;
	if (kind === 'pattern') {
		// Placeholder: the original shows a painted fruit pattern here. Each flat frame keeps the measured quadrant colours.
		const [, q, blur] = patternAt(t);
		return (
			<AbsoluteFill style={{filter: blur ? `blur(${blur}px)` : undefined}}>
				{q.map((c, i) => (
					<div key={i} style={{position: 'absolute', left: (i % 2) * 960, top: Math.floor(i / 2) * 540, width: 960, height: 540, background: c}} />
				))}
			</AbsoluteFill>
		);
	}
	return null;
}

export function Opening() {
	const t = useT();
	const f = frameOf(t);
	const cream = t >= C.creamStage - 1e-6;
	const kind = strobeAt(t);
	const ink = cream ? INK : GREY_INK;
	const wordsVisible = t < 5.467 - 1e-6;
	const split = kind === 'split';

	const line2X = mix(-66, 0, ramp(t, 2.0, 2.72, expoOut));
	const top3 = held(f, L3_TOP, 562);
	const words3a = L3_WORDS.filter(([, b]) => f >= b).map(([w]) => w);
	const words3b = L3_WORDS_2.filter(([, b]) => f >= b).map(([w]) => w);
	const letters = L3_LETTERS.filter(([, b]) => f >= b);

	return (
		<AbsoluteFill style={{background: cream ? STAGE : STAGE_WHITE}}>
			<Strobe kind={kind} t={t} />
			{wordsVisible && kind !== 'pattern' ? (
				<AbsoluteFill style={{fontFamily: SANS, fontWeight: 500, fontSize: 72, letterSpacing: -1.2, opacity: kind === 'gradA' ? 0.45 : 1}}>
					{f < 60 ? (
						<div style={{position: 'absolute', left: 0, width: 1920, top: 494, textAlign: 'center', whiteSpace: 'pre'}}>
							{L1.map((w, i) => {
								if (f < w.born || f >= w.gone) return <span key={i} style={{opacity: 0}}>{w.w + (i < 4 ? ' ' : '')}</span>;
								const [, dx, dy] = held(f, w.steps.map((s) => [s[0], s] as [number, number[]]), w.steps[0]);
								const [ex, exx, exy] = w.exit;
								const off = f >= ex ? [exx, exy] : [dx, dy];
								return (
									<span key={i} style={{display: 'inline-block', color: f < w.ink ? BIRTH : ink, transform: `translate(${off[0]}px, ${off[1]}px)`}}>
										{w.w}
										{i < 4 ? ' ' : ''}
									</span>
								);
							})}
						</div>
					) : null}
					{f >= 60 && f < 102 ? (
						<div style={{position: 'absolute', left: 0, width: 1920, top: 494 + held(f, L2_RISE, 0), textAlign: 'center', whiteSpace: 'pre', transform: `translateX(${line2X}px)`}}>
							{L2.map((w, i) => (
								<span key={i} style={{opacity: f >= w.born && f < w.gone ? 1 : 0, color: f < w.ink ? BIRTH : ink}}>
									{w.w}
									{i < 2 ? ' ' : ''}
								</span>
							))}
						</div>
					) : null}
					{f >= 102 ? (
						<div style={{position: 'absolute', left: 0, width: 1920, top: top3 - 11, textAlign: 'center', lineHeight: '112px', color: ink}}>
							<div style={{transform: `translateY(${split ? -141 : 0}px)`}}>{words3a.join(' ')}</div>
							<div style={{transform: `translateY(${split ? 87 : 0}px)`}}>
								{words3b.join(' ')}
								{letters.length ? ' ' : ''}
								{letters.map(([ch, , col], i) => (
									<span key={i} style={{color: cream ? col : ink}}>{ch}</span>
								))}
							</div>
						</div>
					) : null}
				</AbsoluteFill>
			) : null}
		</AbsoluteFill>
	);
}
