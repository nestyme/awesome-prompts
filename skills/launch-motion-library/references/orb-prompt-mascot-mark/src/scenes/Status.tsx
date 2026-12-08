import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {Mark, SANS, STAGE, cubicIn, mix, quadOut, quintOut, ramp, useT} from '../ui';

const WORDS: [string, number][] = [['Tuning', 18.0], ['your', 18.167], ['style', 18.367]];
const DOTS_START = 18.567;

export function Status() {
	const t = useT();
	const fade = ramp(t, 17.433, 17.667, quadOut);
	const bg = interpolateColors(fade, [0, 1], ['#c2bdb7', STAGE]);
	// The grey wipe shrinks to a small capsule, then the capsule stretches sideways into the dark pill.
	const shrink = ramp(t, 17.433, 17.567, quadOut);
	const grow = ramp(t, 17.567, 17.7, quadOut);
	const rectW = mix(mix(1920, 70, shrink), 535, grow);
	const rectH = mix(mix(1080, 200, shrink), 222, grow);
	const pillLeft = mix(731, 466, ramp(t, 17.658, 18.998, quintOut));
	const pillW = 2 * (959.5 - pillLeft);
	const lift = -168.5 * ramp(t, 18.482, 19.445, cubicIn);
	const dots = t >= DOTS_START ? (Math.floor((t - DOTS_START) / 0.1 + 1e-6) % 3) + 1 : 0;
	const shown = WORDS.filter(([, s]) => t >= s - 1e-6).map(([w]) => w).join(' ');

	return (
		<AbsoluteFill style={{background: bg}}>
			{t < 17.7 ? (
				<div style={{position: 'absolute', left: 954 - rectW / 2, top: 554 - rectH / 2, width: rectW, height: rectH, borderRadius: mix(0, 44, shrink), background: interpolateColors(grow, [0, 1], ['#b9b4ae', '#120705'])}} />
			) : (
				<div style={{position: 'absolute', left: pillLeft, top: 416 + lift, width: pillW, height: 222, borderRadius: 44, background: '#120705', boxShadow: '0 30px 60px rgba(60,30,20,0.22)', overflow: 'hidden'}}>
					<div style={{position: 'absolute', left: 92, top: 61}}>
						<Mark size={100} core={1} wedges={[1, 1, 1]} />
					</div>
					<div style={{position: 'absolute', left: 240, top: 0, height: 222, lineHeight: '222px', fontFamily: SANS, fontWeight: 500, fontSize: 76, color: '#fbf6f0', whiteSpace: 'pre'}}>
						{shown}
						{'.'.repeat(dots)}
					</div>
				</div>
			)}
		</AbsoluteFill>
	);
}
