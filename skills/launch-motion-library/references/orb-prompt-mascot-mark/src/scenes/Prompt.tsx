import React from 'react';
import {AbsoluteFill, Easing} from 'remotion';
import cues from '../cues.json';
import {INK, SANS, Wash, cubicIn, expoOut, frameOf, linear, mix, quadOut, quartOut, quintInOut, ramp, useT} from '../ui';

const START = cues.cuts.prompt;
const cubicOut = Easing.out(Easing.cubic);
const TEXT = 'Create a beautiful landing page for my business';
// [second, characters shown], read from the original every 3 frames; 23 characters per second on average, fast first, slower after "landing".
const TYPED: [number, number][] = [[13.833, 1], [13.933, 3], [14.033, 6], [14.133, 10], [14.233, 14], [14.333, 18], [14.433, 21], [14.533, 25], [14.633, 27], [14.733, 28], [14.833, 28], [14.933, 30], [15.033, 31], [15.133, 34], [15.233, 37], [15.333, 39], [15.433, 42], [15.533, 44], [15.633, 46], [15.833, 47]];
const CHIPS: [string, number, number][] = [['Landing Page', 320, 300], ['App Screens', 690, 280], ['Dashboard', 1040, 250], ['Website', 1360, 230]];

// Card scale-in at the cut (pill 92 to 116 px tall), about the bar centre.
const s0 = (t: number) => mix(92 / 116, 1, ramp(t, START, START + 1.6, expoOut));

// Zoom A: an ease-in push that is cut at its fastest frame (13.467) and continues as an ease-out settle.
export function zoomA(t: number) {
	if (t < 13.467) return (117.24 + 27.51 * ramp(t, 12.857, 13.531, cubicIn)) / 117.24;
	return (174.49 + 23.18 * ramp(t, 13.414, 14.921, expoOut)) / 117.24;
}
// Zoom B: same pattern, cut at 16.667, centred on the send button.
export function zoomB(t: number) {
	if (t < 15.889) return 1;
	if (t < 16.667) return (197.24 + 29.65 * ramp(t, 15.889, 16.672, cubicIn)) / 197.24;
	return (314.43 + 50.62 * ramp(t, 16.668, 17.475, quartOut)) / 197.24;
}
// Camera pans left with the caret while the line is typed.
export const panX = (t: number) => mix(0, -985, ramp(t, 14.448, 15.657, quintInOut));

const typedCount = (t: number) => {
	if (t < TYPED[0][0]) return 0;
	for (let i = 0; i < TYPED.length - 1; i++) {
		const [a, n] = TYPED[i];
		const [b, m] = TYPED[i + 1];
		if (t < b) return Math.floor(mix(n, m, (t - a) / (b - a)));
	}
	return TEXT.length;
};

function Arrow({scale}: {scale: number}) {
	return (
		<svg width={40 * scale} height={58 * scale} viewBox="0 0 40 58" style={{display: 'block', overflow: 'visible'}}>
			<path d="M 3 3 L 3 46 L 14 36 L 22 54 L 30 50 L 22 33 L 37 33 Z" fill={INK} stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" />
		</svg>
	);
}

export function Prompt() {
	const t = useT();
	const f = frameOf(t);
	const sc0 = s0(t);
	const barL = 960 + (mix(400, 270, ramp(t, START, START + 1.58, expoOut)) - 960) / sc0;
	const barR = 960 + (mix(1006, 1660, ramp(t, START, START + 1.82, expoOut)) - 960) / sc0;
	const n = typedCount(t);
	const caretOn = t >= 13.733 && !(f >= 472 && (f - 472) % 9 < 3);
	const c1 = ramp(t, 12.133, 13.483, cubicOut);
	const c2 = ramp(t, 16.433, 17.033, quadOut);
	const press = ramp(t, 17.033, 17.133, linear);
	const sendPop = t >= 17.033 && t < 17.1 ? 1.9 : 1;
	const sendColor = t >= 17.1 ? '#a09d96' : INK;
	const wipeR = mix(25, 1500, ramp(t, 17.3, 17.41, linear));

	return (
		<AbsoluteFill>
			<Wash
				base="#e8641a"
				blur={170}
				blobs={[[80, 60, 420, '#ec6369'], [880, 40, 360, '#f5bd71'], [1800, 60, 420, '#d08ac7'], [960, 520, 420, '#e25714'], [180, 1000, 420, '#f0880d'], [1550, 960, 460, '#b61f0c']]}
			/>
			<div style={{position: 'absolute', inset: 0, transformOrigin: '1692px 177px', transform: `scale(${zoomB(t)})`}}>
				<div style={{position: 'absolute', inset: 0, transform: `translateX(${panX(t)}px)`}}>
					<div style={{position: 'absolute', inset: 0, transformOrigin: '228px 539px', transform: `scale(${zoomA(t)})`}}>
						<div style={{position: 'absolute', inset: 0, transformOrigin: '960px 448px', transform: `scale(${sc0})`}}>
							<div style={{position: 'absolute', left: barL - 24, top: 374, width: barR - barL + 48, height: 262, borderRadius: 44, background: 'rgba(150,40,10,0.16)'}} />
							<div style={{position: 'absolute', left: barL, top: 390, width: barR - barL, height: 116, borderRadius: 58, background: '#fdfcfb', boxShadow: '0 10px 30px rgba(120,40,10,0.12)', overflow: 'hidden'}}>
								<div style={{position: 'absolute', left: 42, top: 32, width: 52, height: 52, borderRadius: '50%', background: 'radial-gradient(circle at 40% 30%, #f8d9a0 0%, #f09a5a 45%, #e0607a 100%)'}} />
								<div style={{position: 'absolute', left: 117, top: 0, height: 116, lineHeight: '116px', fontFamily: SANS, fontWeight: 400, fontSize: 32, whiteSpace: 'pre', color: '#3a3532'}}>
									{t < 13.733 ? <span style={{color: '#9a9590', opacity: ramp(t, 12.0, 12.2, linear)}}>Ask me to build...</span> : TEXT.slice(0, n)}
									<span style={{display: 'inline-block', width: 3, height: 40, marginLeft: 2, verticalAlign: 'middle', background: '#3a3532', opacity: caretOn ? 1 : 0}} />
								</div>
							</div>
							<div style={{position: 'absolute', left: barR - 92, top: 422, width: 52, height: 52, borderRadius: '50%', background: sendColor, transform: `scale(${sendPop})`}}>
								<svg width={52} height={52} viewBox="0 0 52 52">
									<path d="M 26 36 L 26 17 M 18 24 L 26 16 L 34 24" stroke="#ffffff" strokeWidth={3.5} fill="none" strokeLinecap="round" />
								</svg>
							</div>
							{CHIPS.map(([label, x, w], i) => (
								<div
									key={i}
									style={{
										position: 'absolute',
										left: x,
										top: 530,
										width: w,
										height: 66,
										borderRadius: 33,
										background: 'rgba(255,255,255,0.22)',
										border: '1.5px solid rgba(255,255,255,0.45)',
										color: '#ffffff',
										fontFamily: SANS,
										fontWeight: 500,
										fontSize: 27,
										lineHeight: '63px',
										textAlign: 'center',
										opacity: ramp(t, 11.867 + 0.1 * i, 12.0 + 0.1 * i, linear),
									}}
								>
									{label}
								</div>
							))}
							{t >= 12.133 && t < 13.75 ? (
								<div style={{position: 'absolute', left: mix(1382, 429, c1), top: mix(1064, 457, c1)}}>
									<Arrow scale={1} />
								</div>
							) : null}
						</div>
					</div>
				</div>
			</div>
			{t >= 16.433 && t < 17.167 ? (
				<div style={{position: 'absolute', left: mix(1861, 1337, c2), top: mix(1005, 559, c2), transform: `scale(${1 - 0.28 * press})`, transformOrigin: '0 0'}}>
					<Arrow scale={2.6} />
				</div>
			) : null}
			{t >= 17.3 ? <div style={{position: 'absolute', left: 1336 - wipeR, top: 555 - wipeR, width: 2 * wipeR, height: 2 * wipeR, borderRadius: '50%', background: '#a09d96'}} /> : null}
		</AbsoluteFill>
	);
}
