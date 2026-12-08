import React from 'react';
import {AbsoluteFill} from 'remotion';
import {
	Abs, AddedPill, AgentFace, AppTile, BlobFace, Bubble, Card, CheckDot, GradSquare, MONO, Mini, Ring, StarFace, mix, popStyle, ramp, useT,
} from '../ui';

const BUBBLE = {x: 352, y: 427, w: 1219, h: 225};

function SceneBubble({t, color, lines, id}: {t: number; color: string; lines: string[]; id: string}) {
	const rise = ramp(t, 0, 0.35);
	return (
		<div style={{position: 'absolute', inset: 0, zIndex: 8, opacity: ramp(t, 0, 0.08)}}>
			<Bubble {...BUBBLE} y={mix(BUBBLE.y + 34, BUBBLE.y, rise)} color={color} lines={lines} grainId={id} />
		</div>
	);
}

const gray = '#9a9a9a';

function Peach({t}: {t: number}) {
	return (
		<AbsoluteFill style={{background: '#fcede5', overflow: 'hidden'}}>
			<GradSquare id="pa" x={1402} y={184} w={244} h={191} z={1} t={t} tin={0.35} from="#f06a1c" to="#f8a466" />
			<GradSquare id="pb" x={698} y={638} w={221} h={230} z={1} t={t} tin={0.03} from="#ef7a2c" to="#f6a060" />
			<GradSquare id="pc" x={281} y={375} w={281} h={214} z={1} t={t} tin={1.8} from="#f07425" to="#f7a76c" />
			<Card x={938} y={112} w={562} h={440} z={2} t={t} tin={1.4} tout={2.25}>
				<Abs x={34} y={30}><AppTile size={34} color="#3b82f6" glyph="stack" /></Abs>
				<Abs x={80} y={28} style={{fontSize: 28, fontWeight: 600}}>Storage</Abs>
				<Abs x={410} y={32} style={{fontSize: 22, color: gray}}>200 GB plan</Abs>
				<div style={{position: 'absolute', left: 151, top: 100, width: 260, height: 260}}>
					<Ring size={260} stroke={34} pct={0.41 * ramp(t, 1.5, 2.1)} color="#f26b1d" />
					<div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 700}}>
						{Math.round(41 * ramp(t, 1.5, 2.1))}%
					</div>
				</div>
			</Card>
			<Card x={1125} y={306} w={456} h={502} z={3} t={t} tin={0.35} tout={2.2} bg="#f6f4f2">
				<Abs x={36} y={34} style={{fontSize: 28, fontWeight: 600}}>Agent handoff launch</Abs>
				<Abs x={392} y={32}><AppTile size={36} color="#222" glyph="doc" /></Abs>
				<Abs x={36} y={96} style={{fontSize: 19, color: '#888'}}>T  Name</Abs>
				<Abs x={200} y={96} style={{fontSize: 19, color: '#888'}}><Mini name="status" />  Status</Abs>
				<Abs x={318} y={96} style={{fontSize: 19, color: '#888'}}><Mini name="owner" />  Owner</Abs>
				<div style={{position: 'absolute', left: 36, top: 132, width: 384, height: 2, background: '#e4e0dc'}} />
			</Card>
			<Card x={917} y={619} w={392} h={371} z={4} t={t} tin={0.4}>
				{[
					['folder', 'Brand_Photography', '#555'],
					['folder', 'Logos', '#555'],
					['PDF', 'Press_kit.pdf', '#e5484d'],
					['image', 'OG_Image_01.png', '#e5484d'],
				].map(([icon, name, c], i) => (
					<React.Fragment key={name}>
						<Abs x={30} y={46 + i * 42} style={{fontSize: icon === 'PDF' ? 9 : 16, color: c, fontWeight: 700, width: 22, textAlign: 'center'}}>{icon === 'PDF' ? icon : <Mini name={icon as 'folder' | 'image'} size={18} />}</Abs>
						<Abs x={62} y={44 + i * 42} style={{fontSize: 17, color: '#333'}}>{name}</Abs>
						<Abs x={344} y={44 + i * 42}><CheckDot size={22} /></Abs>
					</React.Fragment>
				))}
			</Card>
			<Card x={379} y={206} w={817} h={460} z={5} t={t} tin={0.3} tout={1.9}>
				<Abs x={32} y={30} style={{fontSize: 19, fontWeight: 700}}><Mini name="spark" style={{color: '#f07a2a'}} /> Assistant</Abs>
				<Abs x={32} y={72} style={{fontSize: 28, fontWeight: 600}}>Summary of Launch plan</Abs>
				{['Staged rollout starts Oct 7 at 10% of workspaces', 'GA on Oct 14 with blog post and changelog', 'Two checklist items still open: flag and changelog'].map((s, i) => (
					<Abs key={s} x={32} y={121 + i * 35} style={{fontSize: 20, color: '#222'}}><span style={{color: '#f07a2a', marginRight: 12}}>•</span>{s}</Abs>
				))}
			</Card>
			<Card x={232} y={319} w={500} h={320} z={4} t={t} tin={0.2} tout={1.8}>
				<div style={{position: 'absolute', left: 23, top: 28, width: 64, height: 64, borderRadius: 14, border: '2px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><AppTile size={36} color="#e8590c" glyph="shapes" /></div>
				<Abs x={21} y={106} style={{fontSize: 34}}>Design</Abs>
				<Abs x={21} y={156} style={{fontSize: 34, color: gray}}>Link design files</Abs>
			</Card>
			<Card x={180} y={502} w={587} h={331} z={6} t={t} tin={0.03} tout={1.95}>
				<div style={{position: 'absolute', left: 23, top: 23, width: 67, height: 64, borderRadius: 14, border: '2px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><AppTile size={44} color="#222" glyph="doc" /></div>
				<Abs x={23} y={108} style={{fontSize: 37}}>Docs</Abs>
				<Abs x={23} y={178} style={{fontSize: 34, color: gray}}>Read and update roadmap pages</Abs>
				<AddedPill x={23} y={242} w={206} h={74} font={34} />
			</Card>
			{t >= 0.1 ? (
				<div style={{position: 'absolute', left: mix(415, 414, ramp(t, 1.8, 2.3)), top: mix(731, 667, ramp(t, 1.8, 2.3)), zIndex: 9, ...popStyle(t, 0.1, 2.35)}}>
					<BlobFace size={92} rot={18 + 6 * Math.sin(t * 4)} />
				</div>
			) : null}
			<SceneBubble t={t} id="gp" color="#3e0c00" lines={['Draft launch copy in Design and Docs and', 'recap campaign results for the team.']} />
		</AbsoluteFill>
	);
}

function Purple({t}: {t: number}) {
	const notif = 'rgba(122,104,150,0.78)';
	return (
		<AbsoluteFill style={{background: '#f3ecfd', overflow: 'hidden'}}>
			<GradSquare id="qa" x={1519} y={319} w={244} h={193} z={1} t={t} tin={0.05} from="#7c3aed" to="#a98bfb" />
			<GradSquare id="qb" x={262} y={728} w={286} h={157} z={1} t={t} tin={0} from="#8b47f5" to="#b190fc" />
			<GradSquare id="qc" x={741} y={193} w={140} h={60} z={1} t={t} tin={0.1} from="#8b47f5" to="#b190fc" />
			<Card x={499} y={214} w={469} h={581} z={2} t={t} tin={0.6}>
				<Abs x={30} y={30}><AppTile size={30} color="#6d5bd0" glyph="bars" /></Abs>
				<Abs x={72} y={30} style={{fontSize: 22, fontWeight: 600}}>Cycle 42</Abs>
				<div style={{position: 'absolute', left: 45, top: 64, width: 380, height: 380}}>
					<Ring size={380} stroke={26} pct={0.68 * ramp(t, 0.7, 1.5)} color="#8b5cf6" />
				</div>
				{[['Scope', '48', 28], ['Started', '12', 170], ['Completed', '33', 309]].map(([l, v, x]) => (
					<React.Fragment key={l as string}>
						<Abs x={x as number} y={500} style={{fontSize: 16, color: gray}}>{l}</Abs>
						<Abs x={x as number} y={528} style={{fontSize: 22, fontWeight: 600}}>{v}</Abs>
					</React.Fragment>
				))}
			</Card>
			<Card x={868} y={146} w={576} h={430} z={3} t={t} tin={0.3} tout={2.2}>
				<Abs x={40} y={34} style={{fontSize: 22, fontWeight: 600}}><Mini name="file" /> search/boot.ts</Abs>
				<Abs x={470} y={34} style={{fontSize: 20, fontWeight: 600}}><span style={{color: '#8b5cf6'}}>+3</span> <span style={{color: '#e5484d'}}>−1</span></Abs>
				<div style={{position: 'absolute', left: 40, top: 82, width: 496, height: 2, background: '#ececec'}} />
				<div style={{position: 'absolute', left: 0, top: 254, width: 576, height: 36, background: '#fde4e4'}} />
				{[['40', 'export async function boot() {'], ['41', '  const index = await loadIndex()'], ['−', '  // warmup removed']].map(([n, c], i) => (
					<Abs key={n} x={40} y={184 + i * 35} style={{fontFamily: MONO, fontSize: 20, color: i === 2 ? '#c03a3f' : '#222'}}>{n}<span style={{marginLeft: 40, whiteSpace: 'pre'}}>{c}</span></Abs>
				))}
			</Card>
			<Card x={1125} y={369} w={512} h={512} z={4} t={t} tin={0.2} tout={2.3} bg="#f8f7fb">
				<Abs x={40} y={32}><AppTile size={26} color="#6d5bd0" glyph="bars" /></Abs>
				<Abs x={78} y={30} style={{fontSize: 22, fontWeight: 600}}>Inbox</Abs>
				<div style={{position: 'absolute', left: 452, top: 34, width: 26, height: 26, borderRadius: 13, background: '#6366f1', color: '#fff', fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1</div>
				<Abs x={40} y={96} style={{fontSize: 17, color: gray}}>Agent commented on ISSUE-408</Abs>
				<div style={{position: 'absolute', left: 40, top: 150, width: 432, height: 110, borderRadius: 14, background: '#edeaf3'}} />
			</Card>
			<Card x={126} y={388} w={654} h={366} z={5} t={t} tin={0.1} tout={2.5}>
				<div style={{position: 'absolute', left: 28, top: 28, width: 75, height: 75, borderRadius: 16, border: '2px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><AppTile size={44} color="#111" glyph="branch" /></div>
				<Abs x={28} y={126} style={{fontSize: 38}}>Code</Abs>
				<Abs x={28} y={180} style={{fontSize: 38, color: gray}}>Connect pull requests</Abs>
				<AddedPill x={26} y={255} w={231} h={77} font={36} />
			</Card>
			<Card x={609} y={619} w={542} h={362} z={6} t={t} tin={0} tout={2.4}>
				<div style={{position: 'absolute', left: 197, top: -34, width: 150, height: 150, borderRadius: 75, background: '#ece3fd'}} />
				<div style={{position: 'absolute', left: 226, top: -5, width: 92, height: 92, borderRadius: 46, background: '#c9b0fb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b1a78', fontSize: 34}}>⑂</div>
				<Abs x={0} y={112} style={{width: 542, textAlign: 'center', fontSize: 64, fontWeight: 600, letterSpacing: -1.5}}>Merged</Abs>
				<Abs x={0} y={196} style={{width: 542, textAlign: 'center', fontSize: 18, color: '#555'}}>into <span style={{fontFamily: MONO, background: '#eee', padding: '1px 6px', borderRadius: 4}}>main</span></Abs>
				<Abs x={0} y={302} style={{width: 542, textAlign: 'center', fontSize: 18, color: '#555'}}>Restore search cache warmup on boot</Abs>
			</Card>
			<Card x={1063} y={690} w={718} h={154} z={7} t={t} tin={0.3} tout={2.3} bg={notif} style={{color: '#fff'}}>
				<div style={{position: 'absolute', left: 28, top: 36, width: 80, height: 80, borderRadius: 18, background: '#f4f2f8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><StarFace size={56} /></div>
				<Abs x={132} y={22} style={{fontSize: 26, fontWeight: 600}}>Product</Abs>
				<Abs x={132} y={58} style={{fontSize: 26, fontWeight: 600}}>Engineer</Abs>
				<Abs x={132} y={94} style={{fontSize: 26}}>Triaged 5 new bugs. 2 assigned to mobile.</Abs>
				<Abs x={0} y={22} style={{width: 674, textAlign: 'right', fontSize: 26}}>11:12 AM</Abs>
			</Card>
			{t >= 0.15 ? (
				<div style={{position: 'absolute', left: mix(385, 419, ramp(t, 2.4, 2.9)), top: mix(277, 265, ramp(t, 2.4, 2.9)), zIndex: 9, ...popStyle(t, 0.15)}}>
					<div style={{transform: `rotate(${8 * Math.sin(t * 3)}deg)`}}><StarFace size={122} /></div>
				</div>
			) : null}
			<SceneBubble t={t} id="gq" color="#2a1450" lines={['Triage new bugs in the tracker and post', 'what ships in the repo to the team.']} />
		</AbsoluteFill>
	);
}

function Green({t}: {t: number}) {
	const rows: [string, string, number][] = [['Prospecting', '$1.4M', 1], ['Qualification', '$980K', 0.7], ['Needs Analysis', '$760K', 0.54], ['Proposal', '$620K', 0.44], ['Negotiation', '$440K', 0.31]];
	const chartPts = [[20, 380], [80, 360], [140, 300], [200, 250], [250, 170], [300, 120], [350, 60], [400, 10]];
	const dotted = [[20, 260], [90, 240], [150, 260], [220, 200], [280, 215], [340, 170], [400, 150]];
	const grow = ramp(t, 0.3, 1.2);
	return (
		<AbsoluteFill style={{background: '#e6fbef', overflow: 'hidden'}}>
			<GradSquare id="ra" x={294} y={381} w={150} h={200} z={1} t={t} tin={0.13} from="#14e070" to="#7ef5b2" />
			<GradSquare id="rb" x={1643} y={683} w={123} h={195} z={1} t={t} tin={0.2} from="#1fe57a" to="#8ef7bd" />
			<Card x={924} y={137} w={576} h={420} z={2} t={t} tin={0.3}>
				<Abs x={45} y={36}><AppTile size={32} color="#1f9d55" glyph="grid" /></Abs>
				<Abs x={84} y={36} style={{fontSize: 26, fontWeight: 600}}>Q4 launch tracker</Abs>
				<Abs x={500} y={34} style={{fontSize: 24, color: '#777'}}><Mini name="star" /></Abs>
				<Abs x={45} y={110} style={{fontFamily: MONO, fontSize: 19, color: '#444'}}><i>fx</i>  =SUM(</Abs>
				<Abs x={150} y={180} style={{fontSize: 17, color: '#888'}}>A</Abs>
			</Card>
			<Card x={1121} y={375} w={522} h={615} z={3} t={t} tin={0.2} tout={1.65}>
				<div style={{position: 'absolute', left: 300, top: 20, width: 190, height: 40, borderRadius: 20, background: '#f1f1f1', display: 'flex', alignItems: 'center', fontSize: 15, fontWeight: 600}}>
					<span style={{width: 90, textAlign: 'center', color: '#666'}}>WEEKLY</span>
					<span style={{width: 96, height: 34, borderRadius: 17, background: '#111', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>MONTHLY</span>
				</div>
				<svg width={522} height={420} style={{position: 'absolute', left: 60, top: 100}}>
					<polyline points={dotted.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#333" strokeWidth="2" strokeDasharray="5 6" />
					<polyline points={chartPts.slice(0, 2 + Math.floor(grow * 6)).map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="#111" strokeWidth="3.5" />
				</svg>
				<Abs x={130} y={430} style={{fontSize: 64, fontWeight: 700}}>7%</Abs>
				{['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'].map((m, i) => (
					<Abs key={m} x={70 + i * 62} y={560} style={{fontSize: 14, color: '#777'}}>{m}</Abs>
				))}
				<div style={{position: 'absolute', left: 345, top: 281, width: 22, height: 22, borderRadius: 11, background: '#5af0a0'}} />
				<AgentFace size={86} color="#19e57b" style={{left: 327, top: 310}} lookY={0.04} eyeW={0.15} eyeH={0.3} gap={0.26} />
			</Card>
			<Card x={441} y={249} w={572} h={300} z={3} t={t} tin={0.25} tout={1.7}>
				<Abs x={45} y={36}><AppTile size={30} color="#1f9d55" glyph="grid" /></Abs>
				<Abs x={84} y={36} style={{fontSize: 26, fontWeight: 600}}>Sheet</Abs>
				<Abs x={500} y={38} style={{fontSize: 22, color: '#666'}}>F9</Abs>
			</Card>
			<Card x={675} y={366} w={576} h={572} z={4} t={t} tin={0.13}>
				<Abs x={45} y={40}><AppTile size={30} color="#1f9d55" glyph="grid" /></Abs>
				<Abs x={84} y={40} style={{fontSize: 26, fontWeight: 600}}>Sheet</Abs>
				<Abs x={500} y={42} style={{fontSize: 22, color: '#666'}}>F9</Abs>
				<div style={{position: 'absolute', left: 140, top: 286, width: 400, height: 66, borderRadius: 8, background: '#f1f1f1', fontFamily: MONO, fontSize: 18, color: '#333', padding: '6px 14px', boxSizing: 'border-box', lineHeight: '27px'}}>
					=SUMIFS(sum_range, criteria_range1,<br />criterion1, …)
				</div>
				<Abs x={40} y={480} style={{fontSize: 20, color: '#777'}}>Result</Abs>
				<Abs x={0} y={458} style={{width: 534, textAlign: 'right', fontSize: 64, fontWeight: 600, letterSpacing: -1}}>$19,500</Abs>
			</Card>
			<Card x={278} y={581} w={590} h={334} z={5} t={t} tin={0.13} tout={1.6}>
				<Abs x={24} y={22} style={{fontSize: 19, fontWeight: 600}}><span style={{display: 'inline-block', width: 12, height: 12, borderRadius: 6, background: '#2bd46b', marginRight: 6}} /> Q4 pipeline</Abs>
				<Abs x={24} y={60} style={{fontSize: 41, fontWeight: 700, letterSpacing: -1}}>$4.2<sup style={{fontSize: 18}}>M</sup></Abs>
				<Abs x={140} y={80} style={{fontSize: 12, color: gray}}>open pipeline</Abs>
				{rows.map(([l, v, p], i) => (
					<React.Fragment key={l}>
						<Abs x={24} y={128 + i * 38} style={{fontSize: 13, color: '#555'}}>{l}</Abs>
						<div style={{position: 'absolute', left: 121, top: 132 + i * 38, width: 398, height: 10, borderRadius: 5, background: '#e2e8e4'}}>
							<div style={{width: `${p * 100 * grow}%`, height: 10, borderRadius: 5, background: '#2bd46b'}} />
						</div>
						<Abs x={530} y={128 + i * 38} style={{fontSize: 13, fontWeight: 600}}>{v}</Abs>
					</React.Fragment>
				))}
			</Card>
			<Card x={1106} y={244} w={694} h={150} z={7} t={t} tin={0.35} tout={1.5} bg="rgba(105,145,120,0.78)" style={{color: '#fff'}}>
				<div style={{position: 'absolute', left: 28, top: 34, width: 80, height: 80, borderRadius: 18, background: '#f2f6f3'}}>
					<AgentFace size={56} color="#19e57b" style={{left: 12, top: 12}} eyeW={0.15} eyeH={0.3} gap={0.26} />
				</div>
				<Abs x={132} y={20} style={{fontSize: 26, fontWeight: 600}}>Product</Abs>
				<Abs x={132} y={56} style={{fontSize: 26, fontWeight: 600}}>Sales Agent</Abs>
				<Abs x={132} y={92} style={{fontSize: 26}}>2 renewals due this week. Added to tracker.</Abs>
				<Abs x={0} y={20} style={{width: 650, textAlign: 'right', fontSize: 26}}>9:16 AM</Abs>
			</Card>
			<SceneBubble t={t} id="gr" color="#063f1e" lines={['Keep our pipeline sheet current and flag', 'renewals the team needs to chase.']} />
		</AbsoluteFill>
	);
}

export function Collage({kind, at}: {kind: 'peach' | 'purple' | 'green'; at?: number}) {
	const live = useT();
	const t = at ?? live;
	if (kind === 'peach') return <Peach t={t} />;
	if (kind === 'purple') return <Purple t={t} />;
	return <Green t={t} />;
}
