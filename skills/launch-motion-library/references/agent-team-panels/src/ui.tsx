import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadSans} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/RobotoMono';

export const FONT = loadSans('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.5, 0, 0.75, 0);
export const backOut = Easing.out(Easing.back(1.5));
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const useT = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return frame / fps;
};

export const ramp = (t: number, a: number, b: number, easing = easeOut) =>
	interpolate(t, [a, b], [0, 1], {...clamp, easing});

export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export function popStyle(t: number, tin: number, tout?: number, dy = 60): React.CSSProperties {
	const pin = ramp(t, tin, tin + 0.45, backOut);
	const fin = ramp(t, tin, tin + 0.18);
	const pout = tout === undefined ? 0 : ramp(t, tout, tout + 0.32, easeIn);
	return {
		opacity: fin * (1 - pout),
		transform: `translateY(${(1 - pin) * dy - pout * 50}px) scale(${0.94 + 0.06 * pin - 0.05 * pout})`,
	};
}

export function Grain({id, opacity = 0.22, freq = 0.9}: {id: string; opacity?: number; freq?: number}) {
	return (
		<svg style={{position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'overlay', opacity, pointerEvents: 'none'}}>
			<filter id={id}>
				<feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={2} seed={7} stitchTiles="stitch" />
				<feColorMatrix type="saturate" values="0" />
			</filter>
			<rect width="100%" height="100%" filter={`url(#${id})`} />
		</svg>
	);
}

export function Bubble({
	x, y, w, h, color, lines, font = 55, lh = 77, pad = 55, textColor = '#fff', tail = 'br', radius = 50, grainId, style,
}: {
	x: number; y: number; w: number; h: number; color: string; lines: string[]; font?: number; lh?: number; pad?: number;
	textColor?: string; tail?: 'br' | 'bl'; radius?: number; grainId?: string; style?: React.CSSProperties;
}) {
	const r = radius;
	const br = tail === 'br' ? `${r}px ${r}px 8px ${r}px` : `${r}px ${r}px ${r}px 8px`;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: br, background: color, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: pad, boxSizing: 'border-box', ...style}}>
			{grainId ? <Grain id={grainId} opacity={0.35} /> : null}
			{lines.map((l) => (
				<div key={l} style={{position: 'relative', fontFamily: FONT, fontSize: font, lineHeight: `${lh}px`, color: textColor, whiteSpace: 'nowrap', letterSpacing: -0.2}}>{l}</div>
			))}
		</div>
	);
}

export function Card({
	x, y, w, h, z, t, tin, tout, bg = '#ffffff', radius = 22, children, style,
}: {
	x: number; y: number; w: number; h: number; z: number; t: number; tin: number; tout?: number; bg?: string; radius?: number;
	children?: React.ReactNode; style?: React.CSSProperties;
}) {
	if (t < tin) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, ...popStyle(t, tin, tout)}}>
			<div style={{position: 'absolute', inset: 0, borderRadius: radius, background: bg, boxShadow: '0 14px 44px rgba(40,20,10,0.08), 0 1px 0 rgba(0,0,0,0.03)', overflow: 'hidden', fontFamily: FONT, color: '#151515', ...style}}>
				{children}
			</div>
		</div>
	);
}

export function GradSquare({x, y, w, h, z, t, tin, tout, from, to, id}: {x: number; y: number; w: number; h: number; z: number; t: number; tin: number; tout?: number; from: string; to: string; id: string}) {
	if (t < tin) return null;
	return (
		<div style={{position: 'absolute', left: x, top: y, width: w, height: h, zIndex: z, ...popStyle(t, tin, tout, 40)}}>
			<div style={{position: 'absolute', inset: 0, background: `linear-gradient(135deg, ${from}, ${to})`, overflow: 'hidden'}}>
				<Grain id={id} opacity={0.5} freq={1.1} />
			</div>
		</div>
	);
}

export const Abs = ({x, y, children, style}: {x: number; y: number; children?: React.ReactNode; style?: React.CSSProperties}) => (
	<div style={{position: 'absolute', left: x, top: y, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

/** Round agent face: a filled circle with two white eye pills. */
export function AgentFace({size, color, lookX = 0, lookY = 0, tilt = 0, eyeW = 0.13, eyeH = 0.3, gap = 0.2, right = 1, style}: {
	size: number; color: string; lookX?: number; lookY?: number; tilt?: number; eyeW?: number; eyeH?: number; gap?: number; right?: number; style?: React.CSSProperties;
}) {
	const ew = eyeW * size;
	const eh = eyeH * size;
	const cx = size / 2 + lookX * size;
	const cy = size * 0.46 + lookY * size;
	const eye = (dx: number, k: number) => (
		<div style={{position: 'absolute', left: cx + dx - ew / 2, top: cy - (eh * k) / 2, width: ew, height: eh * k, borderRadius: ew, background: '#fff', transform: `rotate(${tilt}deg)`}} />
	);
	return (
		<div style={{position: 'absolute', width: size, height: size, borderRadius: '50%', background: color, overflow: 'hidden', ...style}}>
			{eye((-gap * size) / 2, 1)}
			{eye((gap * size) / 2, right)}
		</div>
	);
}

/** Neutral end-card mark: a ring with a center dot. Replace with your own mark. */
export function Mark({size}: {size: number}) {
	return (
		<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block'}}>
			<circle cx="50" cy="50" r="40" fill="none" stroke="#000" strokeWidth="16" />
			<circle cx="50" cy="50" r="11" fill="#000" />
		</svg>
	);
}

export function BlobFace({size, rot = 18}: {size: number; rot?: number}) {
	return (
		<div style={{position: 'absolute', width: size * 1.2, height: size, borderRadius: size * 0.48, background: '#f2621a', transform: `rotate(${rot}deg)`}}>
			<div style={{position: 'absolute', left: size * 0.36, top: size * 0.34, width: size * 0.14, height: size * 0.26, borderRadius: size, background: '#fff', transform: 'rotate(-30deg)'}} />
			<div style={{position: 'absolute', left: size * 0.62, top: size * 0.4, width: size * 0.14, height: size * 0.26, borderRadius: size, background: '#fff', transform: 'rotate(-30deg)'}} />
		</div>
	);
}

export function StarFace({size}: {size: number}) {
	return (
		<svg width={size} height={size} viewBox="0 0 100 100" style={{display: 'block'}}>
			<path d="M50 6 C58 30 70 42 94 50 C70 58 58 70 50 94 C42 70 30 58 6 50 C30 42 42 30 50 6Z" fill="#8b4cf6" stroke="#8b4cf6" strokeWidth="14" strokeLinejoin="round" />
			<rect x="37" y="38" width="8" height="18" rx="4" fill="#fff" />
			<rect x="55" y="38" width="8" height="18" rx="4" fill="#fff" />
		</svg>
	);
}

export type Glyph = 'grid' | 'doc' | 'shapes' | 'branch' | 'bars' | 'stack' | 'chat';

/** Neutral app icon: a colored rounded square with a plain geometric glyph. Stands in for any third-party app. */
export function AppTile({size, color, glyph}: {size: number; color: string; glyph: Glyph}) {
	const w = '#fff';
	const g: Record<Glyph, React.ReactNode> = {
		grid: <><rect x="11" y="12" width="8" height="6" fill={w} /><rect x="21" y="12" width="8" height="6" fill={w} /><rect x="11" y="20" width="8" height="6" fill={w} /><rect x="21" y="20" width="8" height="6" fill={w} /><rect x="11" y="28" width="8" height="2" fill={w} /><rect x="21" y="28" width="8" height="2" fill={w} /></>,
		doc: <><rect x="12" y="12" width="16" height="3" rx="1.5" fill={w} /><rect x="12" y="19" width="12" height="3" rx="1.5" fill={w} /><rect x="12" y="26" width="15" height="3" rx="1.5" fill={w} /></>,
		shapes: <><circle cx="15" cy="15" r="5" fill={w} /><rect x="21" y="10" width="10" height="10" rx="2" fill={w} /><path d="M15 22l6 10H9z" fill={w} /><circle cx="26" cy="27" r="5" fill="none" stroke={w} strokeWidth="2.5" /></>,
		branch: <><circle cx="14" cy="12" r="3" fill={w} /><circle cx="14" cy="28" r="3" fill={w} /><circle cx="27" cy="16" r="3" fill={w} /><path d="M14 15v10M27 19c0 5-6 6-11 8" stroke={w} strokeWidth="2.5" fill="none" /></>,
		bars: <><rect x="11" y="22" width="5" height="9" rx="1.5" fill={w} /><rect x="18" y="16" width="5" height="15" rx="1.5" fill={w} /><rect x="25" y="10" width="5" height="21" rx="1.5" fill={w} /></>,
		stack: <><path d="M20 9l11 6-11 6-11-6z" fill={w} /><path d="M9 21l11 6 11-6" stroke={w} strokeWidth="2.5" fill="none" strokeLinejoin="round" /></>,
		chat: <><rect x="9" y="11" width="22" height="15" rx="5" fill={w} /><path d="M14 25l-2 6 7-5z" fill={w} /></>,
	};
	return (
		<svg width={size} height={size} viewBox="0 0 40 40" style={{display: 'block'}}>
			<rect x="1" y="1" width="38" height="38" rx="10" fill={color} />
			{g[glyph]}
		</svg>
	);
}

export type MiniName = 'status' | 'owner' | 'folder' | 'image' | 'file' | 'spark' | 'star';

/** Small line icons drawn in code, for labels inside text. Sized in em so they follow the font size. */
export function Mini({name, size = '1em', style}: {name: MiniName; size?: number | string; style?: React.CSSProperties}) {
	const g: Record<MiniName, React.ReactNode> = {
		status: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" /></>,
		owner: <><circle cx="12" cy="8.5" r="3.5" /><path d="M5 20v-1.5a7 7 0 0 1 14 0V20" /></>,
		folder: <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" />,
		image: <><rect x="3.5" y="4.5" width="17" height="15" rx="2.5" /><path d="M4 17l5-5 4 4 3-3 4 4" /><circle cx="15.5" cy="9" r="1.5" /></>,
		file: <><path d="M6 3.5h8l4.5 4.5v12.5H6z" /><path d="M14 3.5V8h4.5" /></>,
		spark: <path d="M12 3.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2z" fill="currentColor" stroke="none" />,
		star: <path d="M12 4l2.4 5.1 5.6.7-4.1 3.8 1.1 5.5L12 16.4 7 19.1l1.1-5.5L4 9.8l5.6-.7z" />,
	};
	return (
		<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{display: 'inline-block', verticalAlign: '-0.15em', ...style}}>
			{g[name]}
		</svg>
	);
}

export const CheckDot = ({size, color = '#f07a2a', bg = '#fbd9c2'}: {size: number; color?: string; bg?: string}) => (
	<svg width={size} height={size} viewBox="0 0 20 20">
		<circle cx="10" cy="10" r="10" fill={bg} />
		<path d="M5.5 10.5l3 3 6-7" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const AddedPill = ({x, y, w, h, font}: {x: number; y: number; w: number; h: number; font: number}) => (
	<div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h / 2, background: '#e3f6ea', color: '#22a35a', fontSize: font, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: font * 0.35, fontFamily: FONT}}>
		<svg width={font * 0.7} height={font * 0.7} viewBox="0 0 20 20"><path d="M3 10.5l4.5 4.5L17 5" stroke="#22a35a" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
		Added
	</div>
);

export function Ring({size, stroke, pct, color, track = '#e6e6e6'}: {size: number; stroke: number; pct: number; color: string; track?: string}) {
	const r = (size - stroke) / 2;
	const c = 2 * Math.PI * r;
	return (
		<svg width={size} height={size} style={{position: 'absolute', left: 0, top: 0, transform: 'rotate(-90deg)'}}>
			<circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
			<circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${c * pct} ${c}`} />
		</svg>
	);
}
