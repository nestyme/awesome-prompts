import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Letter, Lockup, STAGE, WORD, cubicIn, cubicInOut, expoOut, linear, mix, quadOut, ramp, settle, useT} from '../ui';

// Times are local to the shot start. The end build was measured on frames 974 to 1100,
// the mid-film build on frames 178 to 264 (the mid build runs the same slide and letters 27.0 s earlier).
// The end dot grows up from a fixed bottom edge (y 646); the mid-film dot grows from its centre (y 540).
const BUILD = {
	end: {d0: 22, dotStart: -0.034, dotDur: 1.811, coreStart: 0.233, coreDur: 0.9, wedgeStart: 1.4, slideStart: 1.49, letterStart: 2.4, exitStart: Infinity},
	mid: {d0: 39, dotStart: 0, dotDur: 1.362, coreStart: -0.1, coreDur: 0.7, wedgeStart: 0.934, slideStart: 1.024, letterStart: 1.934, exitStart: 2.2},
};
const LETTER_OFFSETS = [0, 0.067, 0.267, 0.4, 0.6];
const SLIDE_DUR = 2.155;
const EXIT_PX = 185;
const EXIT_DUR = 0.7;

export function markState(t: number, variant: 'end' | 'mid') {
	const b = BUILD[variant];
	const d = mix(b.d0, 213, ramp(t, b.dotStart, b.dotStart + b.dotDur, expoOut));
	const core = ramp(t, b.coreStart, b.coreStart + b.coreDur, quadOut);
	const wedges = [0, 1, 2].map((i) => ramp(t, b.wedgeStart + 0.033 * i, b.wedgeStart + 0.4 + 0.033 * i, settle));
	const slide = ramp(t, b.slideStart, b.slideStart + SLIDE_DUR, cubicInOut);
	const exitP = t > b.exitStart ? Math.min(1.2, (t - b.exitStart) / EXIT_DUR) : 0;
	const cx = mix(962, 689, slide) - EXIT_PX * cubicIn(Math.min(exitP, 1)) * (exitP > 1 ? exitP : 1);
	const letters: Letter[] = WORD.map((_, i) => {
		const a = b.letterStart + LETTER_OFFSETS[i];
		return {
			dx: mix(150, 0, ramp(t, a, a + 0.8, settle)),
			opacity: ramp(t, a, a + 0.067, linear),
			ink: ramp(t, a + 0.1, a + 0.3, linear),
		};
	});
	return {d, core, wedges, cx, letters};
}

export function MarkBuild({variant, start}: {variant: 'end' | 'mid'; start: number}) {
	const t = useT() - start;
	const s = markState(t, variant);
	return (
		<AbsoluteFill style={{background: variant === 'end' ? STAGE : undefined}}>
			<Lockup cx={s.cx} d={s.d} core={s.core} wedges={s.wedges} letters={s.letters} anchor={variant === 'end' ? 'bottom' : 'centre'} />
		</AbsoluteFill>
	);
}
