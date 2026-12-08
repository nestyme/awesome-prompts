import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AgentFace, Bubble, backOut, mix, ramp, useT} from '../ui';

export function Hello() {
	const t = useT();
	const rise = ramp(t, 0, 0.6);
	const pop = ramp(t, 0.05, 0.4, backOut);
	const look = Math.sin(t * 3.2);
	return (
		<AbsoluteFill style={{background: '#fdfdfd'}}>
			<Bubble
				x={383} y={mix(439, 412, rise)} w={1140} h={210} color="#ebebeb" textColor="#0f0f0f" tail="bl"
				lines={["Hi, I'm a new team agent. What can I help", 'the team with?']} font={50} lh={72} pad={46}
				style={{opacity: ramp(t, 0, 0.12)}}
			/>
			<div style={{position: 'absolute', left: 424 - 41, top: mix(776, 705, rise) - 41, transform: `scale(${pop})`}}>
				<AgentFace size={82} color="#000" lookX={0.06 * look} lookY={-0.04 + 0.03 * Math.cos(t * 2.1)} tilt={look > 0.3 ? 20 : 0} eyeW={0.13} eyeH={0.32} gap={0.22} />
			</div>
		</AbsoluteFill>
	);
}
