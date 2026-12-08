import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {INK, Lockup, SANS, STAGE, WORD, cubicIn, cubicInOut, expoOut, frameOf, mix, quintOut, ramp, settle, useT} from '../ui';

const START = cues.cuts.orb;
const LINE = '#2b2522';
// Global frames at which each side word appears (word by word, 2 to 3 frames apart).
const SIDE_WORDS: [string, number][] = [['Give', 268], ['your', 270], ['next', 273], ['idea', 275], ['a', 278], ['little', 280], ['more', 283], ['color!', 285]];

export function orbSize(u: number) {
	if (u >= 2.049) return mix(392, 1023, ramp(u, 2.049, 3.268, cubicIn));
	return mix(671, 390, ramp(u, 0.239, 1.728, cubicInOut));
}

export function Orb() {
	const t = useT();
	const u = t - START;
	const f = frameOf(t);

	const logoLeft = mix(322.6, 127.55, ramp(u, -0.018, 1.333, expoOut)) + Math.max(0, u - 0.9) * 19.8;
	const w = orbSize(u);
	const r = w / 2;
	const cy = u < 0.063 ? mix(189, 271.3, u / 0.063) : mix(271.3, 535.9, ramp(u, 0.063, 2.978, quintOut));
	const sideLeft = mix(1563, 1519, ramp(u, 0.1, 1.0, expoOut)) - Math.max(0, u - 0.97) * 13;

	const c1 = ramp(u, 0.9, 1.4, settle);
	const c1r = mix(530, 145, c1);
	const c1y = mix(cy + r + 530, cy + 180, c1);
	const c1draw = ramp(u, 0.1, 0.9, expoOut);
	const c2draw = ramp(u, 0.95, 1.6, settle);
	const dome = ramp(u, 0.3, 1.0, settle);
	const disc = ramp(u, 0.7, 1.0, settle);
	const hang = ramp(u, 1.0, 1.3, settle);
	const half = ramp(u, 1.3, 1.6, settle);
	const tipA = (-90 + 360 * c1draw) * (Math.PI / 180);

	const full = WORD.map(() => ({dx: 0, opacity: 1, ink: 1}));
	const words = SIDE_WORDS.map(([wd, b]) => ({wd, on: f >= b}));

	return (
		<AbsoluteFill style={{background: STAGE}}>
			<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
				{u < 0.2 ? <line x1={960} y1={cy + r} x2={960} y2={1080} stroke={LINE} strokeWidth={2} /> : null}
				<circle cx={960} cy={c1y} r={c1r} fill="none" stroke={LINE} strokeWidth={2} pathLength={1} strokeDasharray={`${c1draw} 1`} transform={`rotate(-90 960 ${c1y})`} />
				{c1draw < 1 ? <circle cx={960 + c1r * Math.cos(tipA)} cy={c1y + c1r * Math.sin(tipA)} r={7} fill={INK} /> : null}
				<path d={`M ${960 - 520} ${cy} A 520 520 0 0 1 ${960 + 520} ${cy}`} fill="none" stroke={LINE} strokeWidth={2} pathLength={1} strokeDasharray={`${c2draw} 1`} />
				<line x1={960} y1={cy - r - 176 - 100 * hang} x2={960} y2={cy - r - 176} stroke={LINE} strokeWidth={2} />
				{hang > 0 ? <circle cx={960} cy={cy - r - 176 - 100 * hang} r={5} fill={INK} /> : null}
				<path d={`M 960 ${922 - 62 * half} A ${62 * half} ${62 * half} 0 0 1 960 ${922 + 62 * half} Z`} fill="#ed5106" />
			</svg>
			<div style={{position: 'absolute', left: 960 - 88, top: cy - r - 78 + (1 - dome) * 90, width: 176, height: 176, borderRadius: '50%', background: '#767af7'}} />
			<div style={{position: 'absolute', left: 960 - 46, top: cy - r - 176 - 46 + 40, width: 92, height: 92, borderRadius: '50%', background: '#ead3e6', transform: `scale(${disc})`}}>
				<div style={{position: 'absolute', left: 30, top: 42, width: 36, height: 36, borderRadius: '50%', background: '#f0743a'}} />
			</div>
			<div
				style={{
					position: 'absolute',
					left: 960 - r,
					top: cy - r,
					width: w,
					height: w,
					borderRadius: '50%',
					background: 'radial-gradient(circle at 64% 26%, #f6e6bd 0%, #f2c27c 18%, #ee9a40 40%, #e2621a 62%, #cf3a24 82%, #c53144 100%)',
				}}
			/>
			<Lockup cx={logoLeft + 37.5} d={213} core={1} wedges={[1, 1, 1]} letters={full} scale={0.352} />
			<div style={{position: 'absolute', left: sideLeft, top: 505, width: 360, fontFamily: SANS, fontWeight: 500, fontSize: 28, lineHeight: '32px', color: INK, whiteSpace: 'pre-wrap'}}>
				{words.slice(0, 4).map((x, i) => <span key={i} style={{opacity: x.on ? 1 : 0}}>{x.wd + ' '}</span>)}
				<br />
				{words.slice(4).map((x, i) => <span key={i} style={{opacity: x.on ? 1 : 0}}>{x.wd + ' '}</span>)}
			</div>
		</AbsoluteFill>
	);
}
