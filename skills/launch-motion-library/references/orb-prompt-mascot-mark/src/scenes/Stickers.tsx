import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISPLAY, Mark, Mascot, STAGE, cubicIn, ramp, stepped, useT} from '../ui';

const PAPER = '#f2eee8';
const EDGE = {border: '8px solid #ffffff', boxShadow: '0 6px 14px rgba(60,40,20,0.12)', boxSizing: 'border-box' as const};

// Each sticker: [time, centre x, centre y, phase] keys held on twos. 'back' = white paper side, 'front' = printed side.
type Key = [number, number, number, 'back' | 'front' | 'half'];
const pose = (t: number, keys: Key[]) => {
	let k: Key | null = null;
	for (const key of keys) if (t >= key[0] - 1e-6) k = key;
	return k;
};

const RING: Key[] = [[31.1, 373, 515, 'back'], [31.167, 373, 515, 'front']];
const LEMON: Key[] = [[31.167, 820, 220, 'back'], [31.233, 944, 344, 'back'], [31.3, 1045, 446, 'front'], [31.4, 1062, 493, 'front']];
const CARD: Key[] = [[31.333, 1405, 833, 'front'], [31.533, 1399, 652, 'front'], [31.733, 1400, 592, 'front']];
const LABEL: Key[] = [[31.4, 350, 700, 'back'], [31.467, 350, 700, 'half'], [31.533, 350, 700, 'front']];
const BADGE: Key[] = [[31.667, 1828, 740, 'back'], [31.733, 1791, 700, 'back'], [31.8, 1720, 625, 'back'], [31.833, 1676, 572, 'front']];

function Placed({k, w, h, rot, children, radius}: {k: Key | null; w: number; h: number; rot: number; radius: number | string; children: React.ReactNode}) {
	if (!k) return null;
	const [, x, y, phase] = k;
	return (
		<div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg)`}}>
			{phase === 'back' ? (
				<div style={{width: '100%', height: '100%', borderRadius: radius, background: PAPER, boxShadow: EDGE.boxShadow}} />
			) : (
				<div style={{width: '100%', height: '100%', clipPath: phase === 'half' ? 'inset(0 0 0 55%)' : undefined}}>{children}</div>
			)}
		</div>
	);
}

export function Stickers() {
	const t = stepped(useT());
	const drift = -59 * ramp(t, 31.5, 32.433, cubicIn);
	return (
		<AbsoluteFill style={{background: STAGE}}>
			<div style={{position: 'absolute', inset: 0, transform: `translateY(${drift}px)`}}>
				<Placed k={pose(t, RING)} w={325} h={325} rot={0} radius="50%">
					<div style={{...EDGE, width: '100%', height: '100%', borderRadius: '50%', background: '#ec6f95', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<div style={{width: 170, height: 170, borderRadius: '50%', background: '#f6d9e2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
							<Mark size={120} core={1} wedges={[1, 1, 1]} />
						</div>
					</div>
				</Placed>
				<Placed k={pose(t, LEMON)} w={420} h={340} rot={15} radius="46% 54% 50% 50%">
					<div style={{...EDGE, width: '100%', height: '100%', borderRadius: '46% 54% 50% 50%', background: '#f5d23a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 96, color: '#ffffff'}}>brand</div>
				</Placed>
				<Placed k={pose(t, CARD)} w={330} h={380} rot={12} radius={6}>
					<div style={{...EDGE, width: '100%', height: '100%', borderRadius: 6, background: '#ffffff', padding: 14}}>
						<div style={{width: '100%', height: 270, background: '#c9a4d8', position: 'relative', overflow: 'hidden'}}>
							{[[40, 40], [150, 30], [250, 60], [80, 150], [200, 170], [60, 240], [230, 250]].map(([x, y], i) => (
								<div key={i} style={{position: 'absolute', left: x, top: y, width: 58, height: 58, borderRadius: '50%', background: '#f07a4a'}} />
							))}
						</div>
					</div>
				</Placed>
				<Placed k={pose(t, LABEL)} w={440} h={170} rot={-18} radius={70}>
					<div style={{...EDGE, width: '100%', height: '100%', borderRadius: 70, background: '#ee5a1c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: DISPLAY, fontWeight: 800, fontSize: 120, color: '#ffffff'}}>brand</div>
				</Placed>
				<Placed k={pose(t, BADGE)} w={150} h={150} rot={10} radius={36}>
					<div style={{...EDGE, width: '100%', height: '100%', borderRadius: 36, background: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<Mascot size={124} />
					</div>
				</Placed>
			</div>
		</AbsoluteFill>
	);
}
