import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {Mascot, useT} from '../ui';

// Placeholder for 19 photoreal 3D shots of 4 frames each (0.133 s). Each flat frame keeps the shot's measured
// edge colour (background) and centre colour (floor band), with the mascot in the middle.
export function Montage() {
	const t = useT();
	let shot = cues.montage[0] as [number, string, string];
	let idx = 0;
	(cues.montage as [number, string, string][]).forEach((row, i) => {
		if (t >= row[0] - 1e-6) {
			shot = row;
			idx = i;
		}
	});
	const [, edge, centre] = shot;
	return (
		<AbsoluteFill style={{background: edge}}>
			<div style={{position: 'absolute', left: 0, top: 640, width: 1920, height: 440, background: centre}} />
			<div style={{position: 'absolute', left: 960 - 190 + ((idx * 37) % 5) * 12 - 24, top: 540 - 190 + ((idx * 53) % 3) * 14 - 14}}>
				<Mascot size={380} />
			</div>
		</AbsoluteFill>
	);
}
