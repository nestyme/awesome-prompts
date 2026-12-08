import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadSans} from '@remotion/google-fonts/Geist';
import {loadFont as loadSerif} from '@remotion/google-fonts/Newsreader';
import {loadFont as loadDisplay} from '@remotion/google-fonts/BricolageGrotesque';

export const SANS = loadSans('normal', {weights: ['400', '500'], subsets: ['latin']}).fontFamily;
export const SERIF = loadSerif('italic', {weights: ['600'], subsets: ['latin']}).fontFamily;
export const DISPLAY = loadDisplay('normal', {weights: ['800'], subsets: ['latin']}).fontFamily;

export const STAGE_WHITE = '#fcfcfc';
export const STAGE = '#f9f4ec';
export const INK = '#0b0400';
export const GREY_INK = '#343434';

// Every curve below was fitted to pixel tracks of the original film (see the breakdown, section c).
export const settle = Easing.bezier(0.16, 1, 0.3, 1);
export const expoOut = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
export const quadOut = Easing.out(Easing.quad);
export const quartOut = Easing.out(Easing.poly(4));
export const quintOut = Easing.out(Easing.poly(5));
export const cubicIn = Easing.in(Easing.cubic);
export const cubicInOut = Easing.inOut(Easing.cubic);
export const quintInOut = Easing.inOut(Easing.poly(5));
export const linear = (p: number) => p;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useT = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return frame / fps;
};

// ramp has no default curve on purpose: every call names its easing.
export const ramp = (t: number, a: number, b: number, easing: (p: number) => number) =>
	interpolate(t, [a, b], [0, 1], {...clamp, easing});

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

// Stop-motion clock: holds each pose for 1/rate s (15 = "on twos" at 30 fps).
export const stepped = (t: number, rate = 15) => Math.floor(t * rate + 1e-6) / rate;

export const frameOf = (t: number) => Math.round(t * 30);

function sector(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
	const p = (r: number, a: number) => `${cx + r * Math.cos((a * Math.PI) / 180)} ${cy + r * Math.sin((a * Math.PI) / 180)}`;
	return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a1)} L ${p(r0, a1)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
}

export const WEDGES = [
	{a: -42, color: '#8677e0'},
	{a: 0, color: '#eb8455'},
	{a: 42, color: '#e9789a'},
];

// Neutral mark with the same construction as the original: a disc that starts as a warm ball,
// a black core that grows to fill it, then wedge segments that slide in from the right rim.
export function Mark({size, core, wedges}: {size: number; core: number; wedges: number[]}) {
	return (
		<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}}>
			<defs>
				<clipPath id="mark-disc">
					<circle cx={50} cy={50} r={50} />
				</clipPath>
				<radialGradient id="mark-ball" cx="38%" cy="34%" r="70%">
					<stop offset="0%" stopColor="#f6b25a" />
					<stop offset="55%" stopColor="#ec6a3c" />
					<stop offset="100%" stopColor="#d23a32" />
				</radialGradient>
			</defs>
			<circle cx={50} cy={50} r={50} fill="url(#mark-ball)" />
			<circle cx={50} cy={50} r={50 * core} fill={INK} />
			<g clipPath="url(#mark-disc)">
				{WEDGES.map((w, i) => (
					<path key={i} d={sector(50, 50, 13, 42, w.a - 17, w.a + 17)} fill={w.color} transform={`translate(${(1 - (wedges[i] ?? 0)) * 58} 0)`} />
				))}
				<circle cx={50} cy={50} r={7 * Math.min(1, wedges[1] ?? 0)} fill={STAGE} />
			</g>
		</svg>
	);
}

export const WORD = ['b', 'r', 'a', 'n', 'd'];
export const LETTER_COLOR = '#f29a3e';

export type Letter = {dx: number; opacity: number; ink: number};

// Mark plus wordmark at final size: disc 213 px, word starts 38 px right of the disc edge.
export function Lockup({cx, cy = 540, d = 213, core, wedges, letters, scale = 1, anchor = 'bottom'}: {cx: number; cy?: number; d?: number; core: number; wedges: number[]; letters: Letter[]; scale?: number; anchor?: 'bottom' | 'centre'}) {
	return (
		<div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${scale})`, transformOrigin: `${cx}px ${cy}px`}}>
			<div style={{position: 'absolute', left: cx - d / 2, top: anchor === 'bottom' ? 646 - d - (540 - cy) : cy - d / 2}}>
				<Mark size={d} core={core} wedges={wedges} />
			</div>
			<div style={{position: 'absolute', left: cx + 213 / 2 + 38, top: cy - 152, display: 'flex', fontFamily: DISPLAY, fontWeight: 800, fontSize: 183, lineHeight: '300px', letterSpacing: -3, whiteSpace: 'nowrap'}}>
				{WORD.map((ch, i) => {
					const l = letters[i];
					return (
						<span key={i} style={{display: 'inline-block', opacity: l.opacity, transform: `translateX(${l.dx}px)`, color: l.ink >= 1 ? INK : `color-mix(in srgb, ${INK} ${Math.round(l.ink * 100)}%, ${LETTER_COLOR})`}}>
							{ch}
						</span>
					);
				})}
			</div>
		</div>
	);
}

export const MASCOT_BODY = '#f4b13f';

// Simple-shape stand-in for the mascot: a soft square body, two pill eyes, a fruit wedge in the lower left.
export function Mascot({size, body = MASCOT_BODY, eyeShift = 0, wink = 0, face = 1}: {size: number; body?: string; eyeShift?: number; wink?: number; face?: number}) {
	return (
		<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block', overflow: 'visible'}}>
			<defs>
				<clipPath id={`m-body-${Math.round(size)}`}>
					<path d="M 13 24 Q 12 9 28 9 L 73 8 Q 89 8 88 24 L 90 73 Q 91 91 73 91 L 29 92 Q 11 92 11 75 Z" />
				</clipPath>
			</defs>
			<path d="M 13 24 Q 12 9 28 9 L 73 8 Q 89 8 88 24 L 90 73 Q 91 91 73 91 L 29 92 Q 11 92 11 75 Z" fill={body} />
			<g clipPath={`url(#m-body-${Math.round(size)})`} opacity={face}>
				<g transform={`translate(${eyeShift * -26} 0)`}>
					<path d="M 10 92 L 10 48 A 44 44 0 0 1 54 92 Z" fill="#ef6a1f" />
					<path d="M 10 92 L 26 56 M 10 92 L 40 64 M 10 92 L 50 80" stroke="#fde6c8" strokeWidth={3} />
				</g>
				<g transform={`translate(${eyeShift * -30} 0)`}>
					<rect x={56} y={26} width={7} height={16} rx={3.5} fill={INK} />
					<rect x={67} y={26} width={7} height={16} rx={3.5} fill={INK} transform={`translate(0 ${34 * wink}) scale(1 ${1 - 0.85 * wink})`} style={{transformOrigin: '70px 34px'}} />
				</g>
			</g>
			<path d="M 13 24 Q 12 9 28 9 L 73 8 Q 89 8 88 24 L 90 73 Q 91 91 73 91 L 29 92 Q 11 92 11 75 Z" fill="none" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
		</svg>
	);
}

// Soft color field built from flat blurred ellipses (no gradient fills), used for the washes and the prompt stage.
export function Wash({base, blobs, blur = 150}: {base: string; blobs: [number, number, number, string][]; blur?: number}) {
	return (
		<div style={{position: 'absolute', inset: 0, background: base, overflow: 'hidden'}}>
			<div style={{position: 'absolute', inset: -200, filter: `blur(${blur}px)`}}>
				{blobs.map(([x, y, r, c], i) => (
					<div key={i} style={{position: 'absolute', left: x + 200 - r, top: y + 200 - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: c}} />
				))}
			</div>
		</div>
	);
}
