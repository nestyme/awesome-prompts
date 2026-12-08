import React from 'react';
import {Easing, interpolate} from 'remotion';
import {drift, FIELD, FieldBlob} from './field';
import {GooInk, InkTexture, mix} from './ink';
import {HOLES, lobes, POSES} from './shapes';
import {CENTER, END_INK, END_SCALE, FIELD_END_GONE, FIELD_END_IN, GOO_BLUR, GOO_END, GOO_START, INK, MERGE, PAPER, SRC_H, SRC_W} from './timeline';

const MARGIN = 60;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const smooth = (p: number) => p * p * (3 - 2 * p);
const easeInOut = Easing.inOut(Easing.cubic);

function FieldBlobView({b, j, cx, cy, k, fill, blur}: {b: FieldBlob; j: number; cx: number; cy: number; k: number; fill: string; blur: number}) {
	const half = b.r * 1.3 + MARGIN;
	return (
		<svg
			width={2 * half}
			height={2 * half}
			viewBox={`${-half} ${-half} ${2 * half} ${2 * half}`}
			style={{position: 'absolute', left: cx - half, top: cy - half, overflow: 'visible', filter: blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : undefined}}
		>
			<defs>
				<InkTexture id={`tex-${j}`} seed={j + 1} />
			</defs>
			<g transform={`scale(${k})`} filter={`url(#tex-${j})`}>
				<path d={b.d} fill={fill} />
			</g>
		</svg>
	);
}

// The scattered field: every blob focuses in from a pale, blurred, slightly larger ghost.
export function FieldBuild({t}: {t: number}) {
	if (t >= GOO_START) return null;
	return (
		<>
			{FIELD.map((b, j) => {
				const start = b.tGhost - 0.3;
				if (t < start) return null;
				const e = smooth(interpolate(t, [start, b.tDark], [0, 1], clamp));
				const [x, y] = drift(b, t);
				return <FieldBlobView key={j} b={b} j={j} cx={x} cy={y} k={1 + 0.3 * (1 - e)} fill={mix(PAPER, INK, Math.pow(e, 1.1))} blur={16 * (1 - e)} />;
			})}
		</>
	);
}

// Each blob slides toward the centre on its own delay and swells, so neighbours touch and fuse in the goo.
function mergedField(t: number) {
	const [cx, cy] = CENTER;
	const fade = interpolate(t, [12.2, 12.4], [1, 0], clamp);
	if (fade <= 0) return null;
	return FIELD.map((b, j) => {
		const gather = easeInOut(interpolate(t, [MERGE[0] + b.delay, MERGE[1] - 0.6], [0, 1], clamp));
		const fuse = easeInOut(interpolate(t, [MERGE[1] - 0.45, MERGE[1]], [0, 1], clamp));
		const p = 0.55 * gather + 0.42 * fuse;
		const [x, y] = drift(b, t);
		const k = 1 + 1.1 * gather;
		return <path key={j} d={b.d} opacity={fade} transform={`translate(${cx + (x - cx) * (1 - p)} ${cy + (y - cy) * (1 - p)}) scale(${k})`} />;
	});
}

function poses(t: number) {
	return POSES.map((pose, i) => {
		const w = interpolate(t, [...pose.fadeIn, ...pose.fadeOut], [0, 1, 1, 0], clamp);
		if (w <= 0) return null;
		const growing = pose.grow && t < pose.fadeIn[1];
		const opacity = growing ? 1 : w;
		const scale = growing ? 0.05 + 0.95 * easeInOut(w) : 1;
		return (
			<g key={pose.name} opacity={opacity}>
				{pose.rect ? <rect x={pose.rect.x} y={pose.rect.y} width={pose.rect.w} height={pose.rect.h} /> : null}
				{pose.circles?.flatMap((c, j) =>
					[c, ...lobes(c, t, i * 3.1 + j * 1.7)].map((q, n) => (
						<circle key={`${j}-${n}`} cx={c.x + (q.x - c.x) * scale} cy={c.y + (q.y - c.y) * scale} r={q.r * scale} />
					)),
				)}
			</g>
		);
	});
}

// Everything after the field: merge, ring, square and every answer shape, drawn through one goo filter.
export function GooLayer({t}: {t: number}) {
	if (t < GOO_START || t >= GOO_END + 0.1) return null;
	const blur = interpolate(t, GOO_BLUR[0], GOO_BLUR[1], clamp);
	const ink = interpolate(t, [25.62, GOO_END], [1, 0.7], clamp);
	const opacity = interpolate(t, [GOO_END - 0.02, GOO_END + 0.08], [1, 0], clamp);
	return (
		<svg width={SRC_W} height={SRC_H} viewBox={`0 0 ${SRC_W} ${SRC_H}`} style={{position: 'absolute', inset: 0, opacity}}>
			<defs>
				<GooInk id="goo" blur={blur} width={SRC_W} height={SRC_H} />
				<mask id="holes" maskUnits="userSpaceOnUse" x={0} y={0} width={SRC_W} height={SRC_H}>
					<rect width={SRC_W} height={SRC_H} fill="white" />
					{HOLES.map((h, i) => {
						const r = interpolate(t, h.at, h.r, clamp);
						return r > 0 ? <circle key={i} cx={h.x} cy={h.y} r={r} fill="black" /> : null;
					})}
				</mask>
			</defs>
			<g mask="url(#holes)">
				<g filter="url(#goo)" fill={mix(PAPER, INK, ink)}>
					{mergedField(t)}
					{poses(t)}
				</g>
			</g>
		</svg>
	);
}

// The closing burst: the one blob breaks back into the field, contracted around the centre, and fades into the paper.
export function FieldBurst({t}: {t: number}) {
	if (t < FIELD_END_IN || t >= FIELD_END_GONE) return null;
	const [cx, cy] = CENTER;
	const s = interpolate(t, END_SCALE[0], END_SCALE[1], clamp);
	const ink = interpolate(t, END_INK[0], END_INK[1], clamp);
	const appear = interpolate(t, [FIELD_END_IN, FIELD_END_IN + 0.06], [0, 1], clamp);
	return (
		<div style={{position: 'absolute', inset: 0, opacity: appear}}>
			{FIELD.map((b, j) => {
				const [x, y] = drift(b, t);
				return <FieldBlobView key={j} b={b} j={j} cx={cx + (x - cx) * s} cy={cy + (y - cy) * s} k={0.45 + 0.6 * s} fill={mix(PAPER, INK, ink)} blur={1.5 + 5 * (1 - ink)} />;
			})}
		</div>
	);
}
