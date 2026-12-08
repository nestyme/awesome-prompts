import React from 'react';
import {AbsoluteFill} from 'remotion';
import cues from '../cues.json';
import {AgentFace, BlobFace, FONT, StarFace, backOut, mix, ramp, useT} from '../ui';

const c = cues.cuts;
const PAIRS = [
	{start: c.chatA, reply: c.replyA, bg: '#d7ece0', card: '#2f5642', name: 'Person A', mention: '@Directory', ask: "who's our contact at Acme?", time: '9:16 AM', agent: 'Directory', answer: 'Person D, VP Ops. Renewal due Oct 15.', icon: '#0b2a1d'},
	{start: c.chatB, reply: c.replyB, bg: '#edded6', card: '#291105', name: 'Person B', mention: '@Marketer', ask: "how'd the launch do?", time: '10:18 AM', agent: 'Marketer', answer: "Signups +12%. Recap's in Docs.", icon: '#2a1006'},
	{start: c.chatC, reply: c.replyC, bg: '#e4ddee', card: '#3d2a59', name: 'Person C', mention: '@Engineer', ask: "what's blocking mobile?", time: '1:42 PM', agent: 'Engineer', answer: 'MOB-214. Waiting on API.', icon: '#2a1650'},
];

function Row({icon, name, time, children, dark}: {icon: React.ReactNode; name: string; time: string; children: React.ReactNode; dark: boolean}) {
	return (
		<>
			<div style={{position: 'absolute', left: 49, top: 59, width: 101, height: 101, borderRadius: 22, overflow: 'hidden'}}>{icon}</div>
			<div style={{position: 'absolute', left: 184, top: 54, fontSize: 41, fontWeight: 600, color: dark ? '#fff' : '#111'}}>{name}</div>
			<div style={{position: 'absolute', right: 48, top: 54, fontSize: 40, color: dark ? 'rgba(255,255,255,0.9)' : '#222'}}>{time}</div>
			<div style={{position: 'absolute', left: 184, top: 112, fontSize: 42, color: dark ? '#fff' : '#111', whiteSpace: 'nowrap'}}>{children}</div>
		</>
	);
}

function AgentIcon({i}: {i: number}) {
	return (
		<div style={{position: 'absolute', inset: 0, background: PAIRS[i].icon, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			{i === 0 ? <AgentFace size={66} color="#19e57b" style={{position: 'relative'}} eyeW={0.15} eyeH={0.32} gap={0.26} /> : null}
			{i === 1 ? <div style={{position: 'relative', width: 70, height: 56, marginLeft: -10}}><BlobFace size={56} rot={10} /></div> : null}
			{i === 2 ? <StarFace size={76} /> : null}
		</div>
	);
}

function PersonIcon({name}: {name: string}) {
	return (
		<div style={{position: 'absolute', inset: 0, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
			<div style={{width: 72, height: 72, borderRadius: 36, background: '#d9d9d9', color: '#333', fontSize: 36, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{name.slice(-1)}</div>
		</div>
	);
}

/** One question card per beat; the agent's reply card slides up over it and pushes it back. */
export function ChatThread() {
	const t = useT() + c.chatA;
	let i = PAIRS.length - 1;
	while (i > 0 && t < PAIRS[i].start) i--;
	const p = PAIRS[i];
	const local = t - p.start;
	const rise = ramp(local, 0, 0.5, backOut);
	const r = t >= p.reply ? ramp(t, p.reply, p.reply + 0.4, backOut) : 0;
	const qY = mix(mix(469, 412, rise), 445, r);
	return (
		<AbsoluteFill style={{background: p.bg, fontFamily: FONT}}>
			<div style={{position: 'absolute', left: 442, top: qY, width: 1024, height: 218, borderRadius: 38, background: p.card, transform: `scale(${mix(1, 0.92, r)})`, opacity: ramp(local, 0, 0.1)}}>
				<Row dark name={p.name} time={p.time} icon={<PersonIcon name={p.name} />}>
					<b>{p.mention}</b> {p.ask}
				</Row>
			</div>
			{t >= p.reply ? (
				<div style={{position: 'absolute', left: 431, top: mix(470, 405, r), width: 1047, height: 221, borderRadius: 38, background: 'rgba(252,253,252,0.94)', boxShadow: '0 20px 50px rgba(0,0,0,0.12)', opacity: ramp(t, p.reply, p.reply + 0.1), transform: `scale(${mix(0.96, 1, r)})`}}>
					<Row dark={false} name={p.agent} time={p.time} icon={<AgentIcon i={i} />}>{p.answer}</Row>
				</div>
			) : null}
		</AbsoluteFill>
	);
}
