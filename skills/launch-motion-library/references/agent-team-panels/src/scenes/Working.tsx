import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {AgentFace, Bubble, FONT, backOut, mix, ramp, useT} from '../ui';

const POP = cues.cuts.liveCard - cues.cuts.working;

function Shimmer({t, text}: {t: number; text: string}) {
	const p = ((t * 0.9) % 1.4) * text.length - 0.2 * text.length;
	return (
		<span style={{whiteSpace: 'pre'}}>
			{[...text].map((ch, i) => {
				const k = Math.max(0, 1 - Math.abs(i - p) / 2.5);
				const v = Math.round(154 - 112 * k);
				return <span key={i} style={{color: `rgb(${v},${v},${v})`}}>{ch}</span>;
			})}
		</span>
	);
}

export function Working() {
	const t = useT();
	const enter = ramp(t, 0, 0.22);
	const up = ramp(t, POP, POP + 0.4);
	const card = ramp(t, POP, POP + 0.5, backOut);
	const drift = ramp(t, POP + 0.6, 6.2) * 14;
	const bubbleY = mix(mix(386, 364, enter), 244, up) - drift;
	const avatar = mix(82, 262, card);
	const ax = mix(431, 450, card) - drift;
	const ay = mix(630 - (364 - bubbleY) * (1 - up), 664, card) - drift;
	const blink = Math.abs(Math.sin(t * 1.7)) > 0.985 ? 0.15 : 1;
	return (
		<AbsoluteFill style={{background: '#fdfdfd'}}>
			<Bubble x={574 - drift} y={bubbleY} w={1110} h={202} color="#054524" lines={['Keep our pipeline sheet current and flag', 'renewals the team needs to chase.']} font={50} lh={71} pad={46} grainId="gw" style={{opacity: mix(0.6, 1, enter)}} />
			{t >= POP ? (
				<div style={{position: 'absolute', left: 251 - drift, top: 476 - drift, width: 1242, height: 417, borderRadius: 56, background: '#ececec', opacity: ramp(t, POP, POP + 0.15), transform: `scale(${mix(0.92, 1, card)})`, transformOrigin: '20% 50%', fontFamily: FONT}}>
					<div style={{position: 'absolute', left: 447, top: 68, fontSize: 41, fontWeight: 500, color: '#111'}}>Directory is live for your team</div>
					<div style={{position: 'absolute', left: 447, top: 118, fontSize: 32, lineHeight: '48px', color: '#6a6a6a'}}>Teammates can find it in their Agents list,<br />or you can share the link directly.</div>
					<div style={{position: 'absolute', left: 443, top: 255, width: 277, height: 90, borderRadius: 45, background: '#080808', color: '#fff', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12}}>
						<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
						Copy link
					</div>
					<div style={{position: 'absolute', left: 747, top: 255, width: 281, height: 90, borderRadius: 45, background: '#e2e2e2', border: '2px solid #d4d4d4', boxSizing: 'border-box', color: '#222', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Add to Chat</div>
				</div>
			) : null}
			<div style={{position: 'absolute', left: ax - avatar / 2, top: ay - avatar / 2}}>
				<AgentFace size={avatar} color="#0fe274" lookX={mix(0, -0.1, card)} lookY={mix(0, -0.06, card)} tilt={mix(0, 18, card)} eyeW={mix(0.13, 0.2, card)} eyeH={mix(0.3, 0.42, card) * blink} gap={mix(0.22, 0.3, card)} right={mix(1, 0.85, card)} />
				{card > 0.01 ? (
					<div style={{position: 'absolute', left: avatar * 0.83 - 41, top: avatar * 0.83 - 41, width: 82 * card, height: 82 * card, borderRadius: 14, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<svg width={40 * card} height={40 * card} viewBox="0 0 24 24" fill="none" stroke="#555" strokeWidth="1.6"><rect x="6" y="3" width="12" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3" /></svg>
					</div>
				) : null}
			</div>
			<div style={{position: 'absolute', left: 510 - drift, top: ay - 26, fontFamily: FONT, fontSize: 40, opacity: 1 - ramp(t, POP, POP + 0.15)}}>
				<Shimmer t={t} text="Agent is working" />
			</div>
		</AbsoluteFill>
	);
}
