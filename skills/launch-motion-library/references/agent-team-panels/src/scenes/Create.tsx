import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import cues from '../cues.json';
import {FONT, easeOut, mix, ramp, useT} from '../ui';

function Hand({tipX, tipY, scale}: {tipX: number; tipY: number; scale: number}) {
	const k = 1.8 * scale;
	const shapes = (
		<>
			<rect x="22" y="4" width="16" height="70" rx="8" />
			<rect x="38" y="40" width="16" height="42" rx="8" />
			<rect x="54" y="46" width="16" height="40" rx="8" />
			<rect x="70" y="54" width="14" height="36" rx="7" />
			<rect x="24" y="62" width="60" height="58" rx="20" />
			<rect x="4" y="66" width="16" height="36" rx="8" transform="rotate(-35 14 98)" />
		</>
	);
	return (
		<svg width={100 * k} height={130 * k} viewBox="0 0 100 130" style={{position: 'absolute', left: tipX - 30 * k, top: tipY - 4 * k, overflow: 'visible'}}>
			<g fill="#000" stroke="#000" strokeWidth="9" strokeLinejoin="round">{shapes}</g>
			<g fill="#fff">{shapes}</g>
			<path d="M38 50v14M54 56v14M70 62v12" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
		</svg>
	);
}

export function Create() {
	const t = useT();
	const press = cues.handPress - cues.cuts.create;
	const lift = ramp(t, 0, 1.6, easeOut);
	const cardY = mix(307, 255, lift);
	const move = ramp(t, 0, 0.5, easeOut);
	const settle = ramp(t, 0.5, 1.4, easeOut);
	const tipX = mix(mix(787, 1155, move), 1222, settle);
	const tipY = mix(487, 570, move) + (cardY - 307);
	const down = interpolate(t, [press - 0.06, press, press + 0.14], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{background: '#ededed', overflow: 'hidden'}}>
			<div style={{position: 'absolute', left: 82, top: cardY, width: 2000, height: 1200, borderRadius: 80, background: '#fafafa', border: '2px solid #e3e3e3', boxShadow: '0 8px 40px rgba(0,0,0,0.05)'}}>
				<div style={{position: 'absolute', left: 58, top: 53, width: 2000, height: 315, borderRadius: 158, background: down > 0 ? `rgb(${240 - 10 * down},${240 - 10 * down},${240 - 10 * down})` : '#f0f0f0'}}>
					<div style={{position: 'absolute', left: 52, top: 52, width: 210, height: 210, borderRadius: '50%', background: '#e6e6e6', border: '2px solid #cacaca', boxSizing: 'border-box'}}>
						<div style={{position: 'absolute', left: 74, top: 102, width: 58, height: 6, borderRadius: 3, background: '#3b3b3b'}} />
						<div style={{position: 'absolute', left: 100, top: 76, width: 6, height: 58, borderRadius: 3, background: '#3b3b3b'}} />
					</div>
					<div style={{position: 'absolute', left: 340, top: 0, height: 315, display: 'flex', alignItems: 'center', fontFamily: FONT, fontSize: 111, color: '#1a1a1a', letterSpacing: -0.5}}>Create new team agent</div>
				</div>
				<div style={{position: 'absolute', left: 0, top: 417, width: 2000, height: 2, background: '#e6e6e6'}} />
			</div>
			<Hand tipX={tipX} tipY={tipY} scale={1 - 0.1 * down} />
		</AbsoluteFill>
	);
}
