import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {Mark, MASCOT_BODY, Mascot, STAGE, cubicIn, expoOut, linear, mix, ramp, settle, useT} from '../ui';

const DOT = '#ef7a2a';
const DOT_X = [352, 428, 504];
const MASCOT_X = [693, 960, 1227, 1478];
// Colour swaps measured on the original: [start, end, target body colour]. The first mascot turns into the mark.
const SWAPS: [number, number, string][] = [[0, 0, MASCOT_BODY], [28.5, 29.267, '#a19e9a'], [28.6, 29.3, '#f2a9c6'], [28.8, 29.3, '#c9b3f2']];

export function Row() {
	const t = useT();
	const slide = mix(275.6, 0, ramp(t, 27.868, 28.898, expoOut));
	const exit = -55 * ramp(t, 30.708, 31.067, cubicIn);
	const merge = ramp(t, 29.367, 29.467, linear);
	const mini = ramp(t, 29.4, 29.55, settle);
	const wheel = ramp(t, 29.4, 29.9, settle);

	return (
		<AbsoluteFill style={{background: STAGE}}>
			<div style={{position: 'absolute', inset: 0, transform: `translate(${slide}px, ${exit}px)`}}>
				{DOT_X.map((x, k) => {
					const y = 522 - 21 * Math.cos((2 * Math.PI * (t - 28.467 - 0.067 * k)) / 1.6);
					const grow = k === 2 ? merge : 0;
					const cx = k === 2 ? mix(x, 526, merge) : x;
					const size = mix(52, 69, grow);
					const fade = k < 2 ? 1 - merge : 1;
					return <div key={k} style={{position: 'absolute', left: cx - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%', background: DOT, border: '4px solid #0b0400', boxSizing: 'border-box', opacity: fade}} />;
				})}
				{mini > 0 ? (
					<div style={{position: 'absolute', left: 426 - 65, top: 538 - 65, transform: `scale(${mini})`}}>
						<Mascot size={130} />
					</div>
				) : null}
				{MASCOT_X.map((x, i) => {
					const [a, b, col] = SWAPS[i];
					const body = i === 0 ? MASCOT_BODY : interpolateColors(ramp(t, a, b, linear), [0, 1], [MASCOT_BODY, col]);
					return (
						<div key={i} style={{position: 'absolute', left: x - 82, top: 538 - 82}}>
							<div style={{opacity: i === 0 ? 1 - wheel : 1}}>
								<Mascot size={164} body={body} />
							</div>
							{i === 0 && wheel > 0 ? (
								<div style={{position: 'absolute', left: 82 - 70, top: 82 - 70, transform: `scale(${wheel})`}}>
									<Mark size={140} core={1} wedges={[1, 1, 1]} />
								</div>
							) : null}
						</div>
					);
				})}
			</div>
		</AbsoluteFill>
	);
}
