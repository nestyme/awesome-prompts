import React from 'react';
import {AbsoluteFill, spring} from 'remotion';
import {Mascot, STAGE, cubicIn, frameOf, mix, quintInOut, ramp, settle, stepped, useT} from '../ui';

// Fitted to the mascot height 25.98 to 26.6 s: damping ratio 0.39, natural frequency 14 rad/s.
const SQUASH_SPRING = {mass: 1, stiffness: 196, damping: 10.9};
const LAND = 25.985;

export function MascotTurn() {
	const t = useT();
	const f = frameOf(t);
	const ts = stepped(t);

	// Turnaround drawn on twos: face slides off to one side, back view, face returns from the other side.
	let eyeShift = 0;
	let face = 1;
	if (ts < 25.5) eyeShift = mix(0, -1, ramp(ts, 25.267, 25.5, settle));
	else if (ts < 25.833) face = 0;
	else eyeShift = mix(1, 0, ramp(ts, 25.833, 26.133, settle));
	eyeShift += mix(0, 0.5, ramp(t, 27.2, 27.533, settle));

	// Hop, fall, squash on landing, spring back with a visible overshoot.
	const hop = -37 * ramp(t, 25.5, 25.633, settle);
	const fall = 77 * ramp(t, 25.7, 25.867, cubicIn);
	let sy = 1;
	let dy = hop + fall;
	if (t >= 25.867 && t < LAND) {
		sy = 0.85;
		dy = 40;
	} else if (t >= LAND) {
		const s = spring({frame: f - frameOf(LAND), fps: 30, config: SQUASH_SPRING});
		sy = mix(0.85, 1, s);
		dy = mix(40, 0, s);
	}
	const sx = 1 / Math.pow(sy, 0.9);
	const wink = f >= 791 && f <= 794 ? 1 : 0;
	const exitX = mix(950, 752.7, ramp(t, 27.176, 28.586, quintInOut)) - 950;

	return (
		<AbsoluteFill style={{background: STAGE}}>
			<div style={{position: 'absolute', left: 961 - 260 + exitX, top: 540 - 260 + dy, transform: `scale(${sx}, ${sy})`, transformOrigin: '260px 460px'}}>
				<Mascot size={520} eyeShift={eyeShift} face={face} wink={wink} />
			</div>
		</AbsoluteFill>
	);
}
