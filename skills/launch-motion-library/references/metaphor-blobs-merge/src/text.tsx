import React from 'react';
import {interpolate} from 'remotion';
import {MONO} from './font';
import {BUBBLES, Bubble, CAPTIONS, CHEVRON, INK, PROMPTS, TEXT} from './timeline';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const BUBBLE_FILL = 'rgba(205,198,170,0.7)';
const LINE = 49;
const FONT = 37;

function Cursor({on}: {on: boolean}) {
	return (
		<span style={{position: 'relative', display: 'inline-block', width: 0}}>
			{on ? <span style={{position: 'absolute', left: 1, top: -27, width: 18, height: 32, background: TEXT}} /> : null}
		</span>
	);
}

function typed(t: number, start: number, end: number, total: number) {
	return Math.floor(interpolate(t, [start, end], [0, total], clamp));
}

const blinkOn = (t: number, end: number) => t < end || Math.floor((t - end) / 0.5) % 2 === 1;

// three thought dots, small to large, leading from the speaker to the bubble corner
const DOTS = [
	{r: 7, dx: 58, dy: 48},
	{r: 11, dx: 35, dy: 28},
	{r: 16, dx: 11, dy: 8},
];

function Dots({b, t}: {b: Bubble; t: number}) {
	const [x0, y0, x1, y1] = b.rect;
	const right = b.corner === 'tr' || b.corner === 'br';
	const bottom = b.corner === 'bl' || b.corner === 'br';
	const cx = right ? x1 : x0;
	const cy = bottom ? y1 : y0;
	const sx = right ? 1 : -1;
	const sy = bottom ? 1 : -1;
	const out = interpolate(t, [b.fadeOut, b.gone], [1, 0], clamp);
	return (
		<>
			{DOTS.map((d, i) => {
				const at = b.typeStart - 0.36 + i * 0.1;
				const pop = interpolate(t, [at, at + 0.09], [0, 1], clamp);
				if (pop <= 0) return null;
				const r = d.r * (0.4 + 0.6 * pop);
				return (
					<div
						key={i}
						style={{
							position: 'absolute',
							left: cx + sx * d.dx - r,
							top: cy + sy * d.dy - r,
							width: 2 * r,
							height: 2 * r,
							borderRadius: '50%',
							background: INK,
							opacity: pop * out,
						}}
					/>
				);
			})}
		</>
	);
}

function BubbleView({b, t}: {b: Bubble; t: number}) {
	const appear = interpolate(t, [b.typeStart - 0.16, b.typeStart], [0, 1], clamp);
	const out = interpolate(t, [b.fadeOut, b.gone], [1, 0], clamp);
	const opacity = appear * out;
	if (opacity <= 0) return null;
	const total = b.lines.reduce((n, l) => n + l.length, 0);
	let left = typed(t, b.typeStart, b.typeEnd, total);
	const typing = t >= b.typeStart;
	let cursorPlaced = false;
	const [x0, y0, x1, y1] = b.rect;
	return (
		<div
			style={{
				position: 'absolute',
				left: x0,
				top: y0,
				width: x1 - x0,
				height: y1 - y0,
				borderRadius: 22,
				background: BUBBLE_FILL,
				opacity,
				display: 'flex',
				flexDirection: 'column',
				justifyContent: 'center',
				alignItems: 'center',
				fontFamily: MONO,
				fontSize: FONT,
				lineHeight: `${LINE}px`,
				color: TEXT,
				whiteSpace: 'pre',
				fontVariantLigatures: 'normal',
			}}
		>
			{b.lines.map((line, i) => {
				const shown = Math.max(0, Math.min(line.length, left));
				left -= line.length;
				const last = i === b.lines.length - 1;
				const cursorHere = typing && !cursorPlaced && (shown < line.length || last);
				if (cursorHere) cursorPlaced = true;
				return (
					<div key={i}>
						<span>{line.slice(0, shown)}</span>
						{cursorHere ? <Cursor on={blinkOn(t, b.typeEnd)} /> : null}
						<span style={{visibility: 'hidden'}}>{line.slice(shown)}</span>
					</div>
				);
			})}
		</div>
	);
}

export function Bubbles({t}: {t: number}) {
	return (
		<>
			{BUBBLES.map((b, i) => (
				<React.Fragment key={i}>
					<Dots b={b} t={t} />
					<BubbleView b={b} t={t} />
				</React.Fragment>
			))}
		</>
	);
}

export function PromptLine({t}: {t: number}) {
	const p = PROMPTS.find((q) => t >= q.typeStart && t < q.gone);
	if (!p) return null;
	const shown = typed(t, p.typeStart, p.typeEnd, p.text.length);
	const opacity = interpolate(t, [p.fadeOut, p.gone], [1, 0], clamp);
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: 955,
				textAlign: 'center',
				fontFamily: MONO,
				fontWeight: 500,
				fontSize: 40,
				lineHeight: '48px',
				whiteSpace: 'pre',
				opacity,
			}}
		>
			<span style={{color: CHEVRON}}>{'> '}</span>
			<span style={{color: TEXT}}>{p.text.slice(0, shown)}</span>
			<span style={{visibility: 'hidden'}}>{p.text.slice(shown)}</span>
		</div>
	);
}

export function CaptionLine({t}: {t: number}) {
	const c = CAPTIONS.find((q) => t >= q.in && t < q.out + 0.08);
	if (!c) return null;
	const opacity = interpolate(t, [c.in, c.in + 0.1, c.out, c.out + 0.08], [0, 1, 1, 0], clamp);
	return (
		<div
			style={{
				position: 'absolute',
				left: 0,
				right: 0,
				top: 1010,
				textAlign: 'center',
				fontFamily: MONO,
				fontSize: 38,
				lineHeight: '44px',
				color: TEXT,
				whiteSpace: 'pre',
				opacity,
			}}
		>
			{c.text}
		</div>
	);
}
