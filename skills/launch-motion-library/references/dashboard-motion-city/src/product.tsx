import React from 'react';
import {interpolate, Easing} from 'remotion';
import {Mini, clay, gold, ink, pink, teal} from './kit';
import {sans, serif} from './fonts';

const ease = Easing.bezier(0.16, 1, 0.3, 1);

const stat = (label: string, value: string, note: string, color: string) => ({label, value, note, color});

const stats = [
  stat('Trips, 12 months', '445K', 'All riders, every station', ink),
  stat('Busiest day', '2,999', 'Sat, Jul 11', ink),
  stat('Weekday rides 6–9 am', '21%', 'Peak at 8 am, 161 an hour', ink),
  stat('Empty-dock moments', '4,200', 'July to September 2026', gold),
  stat('Share on the hill', '71%', 'Fernhill empty by 8:15 am on a typical weekday', teal),
  stat('Bikes to move uphill', '92', 'Each weekday, after the morning rush runs downhill', teal),
];

const ridesPath = 'M 20 150 C 80 150, 120 160, 180 145 C 250 128, 320 150, 390 130 C 460 110, 520 90, 600 78 C 680 66, 740 90, 820 84 C 900 78, 960 100, 1040 92';

export const Dashboard: React.FC<{scroll?: number; compact?: boolean}> = ({scroll = 0, compact = false}) => (
  <div style={{width: 1560, height: compact ? 860 : 1100, background: '#fff', color: ink, fontFamily: sans, padding: '28px 36px', boxSizing: 'border-box', transform: `translateY(${scroll}px)`}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 16}}>
      <div style={{fontWeight: 600}}>● Bike share</div>
      <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
        <span style={{color: '#888'}}>Riders</span>
        <span style={{background: '#111', color: '#fff', borderRadius: 8, padding: '4px 10px'}}>All</span>
        <span>Members</span>
        <span>Casual</span>
      </div>
    </div>
    <div style={{fontFamily: serif, fontSize: 48, fontWeight: 600, marginTop: 8, letterSpacing: -1}}>System overview</div>
    <div style={{color: '#666', marginBottom: 16}}>24 stations, 512 docks, Oct 2025 to Sep 2026</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 12}}>
      {stats.map((item) => (
        <div key={item.label} style={{borderTop: `3px solid ${item.color}`, paddingTop: 8}}>
          <div style={{fontSize: 13, color: '#666', minHeight: 32}}>{item.label}</div>
          <div style={{fontSize: 34, fontWeight: 600, color: item.color, letterSpacing: -1}}>{item.value}</div>
          <div style={{fontSize: 12, color: '#777', lineHeight: 1.3}}>{item.note}</div>
        </div>
      ))}
    </div>
    <div style={{display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18, marginTop: 22}}>
      <Chart title="Rides per day" sub="Seven-day average in bold, all riders">
        <svg width="100%" height="180" viewBox="0 0 1080 190">
          <path d={ridesPath} fill="none" stroke={teal} strokeWidth="4" />
          <text x="20" y="180" fontSize="14" fill="#888">Nov</text>
          <text x="980" y="180" fontSize="14" fill="#888">Sep</text>
          <text x="620" y="70" fontSize="14" fill="#666">Busiest day: Jul 11, 2,999</text>
          <text x="860" y="110" fontSize="14" fill="#666">1,541 7-day avg</text>
        </svg>
      </Chart>
      <Chart title="Rides by hour" sub="Average per hour across the year, all riders">
        <svg width="100%" height="180" viewBox="0 0 640 190">
          <path d="M 40 150 C 80 150, 100 40, 150 36 C 190 40, 210 120, 250 110 C 300 100, 340 70, 390 78 C 440 90, 500 130, 580 145" fill="none" stroke={teal} strokeWidth="4" />
          <path d="M 40 155 C 120 150, 180 80, 250 70 C 320 64, 400 90, 580 140" fill="none" stroke="#c5c9ce" strokeWidth="3" />
          <text x="150" y="28" fontSize="14" fill={teal}>Weekdays</text>
          <text x="300" y="58" fontSize="14" fill="#889">Weekends</text>
          <text x="40" y="175" fontSize="13" fill="#888">12 am</text>
          <text x="250" y="175" fontSize="13" fill="#888">6 am</text>
          <text x="500" y="175" fontSize="13" fill="#888">6 pm</text>
        </svg>
      </Chart>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 18, marginTop: 16}}>
      <StationMap />
      <NetBars />
    </div>
  </div>
);

const Chart: React.FC<{title: string; sub: string; children: React.ReactNode}> = ({title, sub, children}) => (
  <div style={{border: '1px solid #eee', borderRadius: 16, padding: '14px 16px'}}>
    <div style={{fontWeight: 600, fontSize: 18}}>{title}</div>
    <div style={{color: '#888', fontSize: 13, marginBottom: 6}}>{sub}</div>
    {children}
  </div>
);

export const StationMap: React.FC<{big?: boolean}> = ({big = false}) => (
  <div style={{border: big ? 'none' : '1px solid #eee', borderRadius: 16, padding: 16, background: '#fff', height: big ? 640 : 280, position: 'relative', fontFamily: sans}}>
    <div style={{fontWeight: 600, fontSize: big ? 28 : 18}}>Morning departures by station</div>
    <div style={{color: '#888', fontSize: big ? 16 : 13}}>Typical weekday, 6 to 9 am, July to September</div>
    <svg width="100%" height={big ? 500 : 190} viewBox="0 0 760 360">
      {Array.from({length: 8}).map((_, i) => (
        <line key={i} x1="0" x2="760" y1={30 + i * 40} y2={30 + i * 40} stroke="#eee" />
      ))}
      <ellipse cx="230" cy="150" rx="150" ry="100" fill="none" stroke="#e7c56a" strokeWidth="2" />
      <text x="180" y="70" fontSize="14" fill={gold}>THE HILL</text>
      {[[180, 120], [230, 100], [260, 150], [200, 170], [240, 190]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={big ? 22 : 16} fill="#f0b429" />
      ))}
      <text x="150" y="230" fontSize="16" fill={ink}>Fernhill</text>
      {[[470, 150], [510, 180], [540, 140], [500, 210], [560, 200]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={big ? 16 : 12} fill={teal} />
      ))}
      {[[360, 130], [390, 170], [420, 150], [340, 190]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="11" fill="#d5d8dc" />
      ))}
      <text x="470" y="120" fontSize="14" fill={teal}>DOWNTOWN</text>
      <text x="430" y="250" fontSize="16" fill={ink}>Canal Street</text>
      <path d="M 40 300 C 180 280, 300 320, 500 300 C 620 286, 700 310, 740 300" fill="none" stroke="#b7c9d4" strokeWidth="16" />
      <text x="80" y="292" fontSize="14" fill="#7f93a1">River</text>
    </svg>
    <div style={{position: 'absolute', left: 16, bottom: 12, fontSize: 13, color: '#666'}}>● Hill   ● Downtown   ● Other areas</div>
    <div style={{position: 'absolute', right: 16, bottom: 12, fontSize: 13, color: '#888'}}>1 km</div>
  </div>
);

const bars = [
  ['Fernhill', -21],
  ['Orchard Steps', -18],
  ['Highline', -12],
  ['Harbor Street', 14],
  ['Union Station', 16],
  ['Canal Street', 19],
  ['Ferry Landing', 22],
];

const NetBars: React.FC = () => (
  <div style={{border: '1px solid #eee', borderRadius: 16, padding: 16}}>
    <div style={{fontWeight: 600}}>Net bikes by 9 am</div>
    <div style={{color: '#888', fontSize: 13, marginBottom: 8}}>Arriving minus leaving, typical weekday, 6 to 9 am</div>
    {bars.map(([name, value]) => {
      const n = Number(value);
      const width = Math.abs(n) * 6;
      return (
        <div key={String(name)} style={{display: 'grid', gridTemplateColumns: '140px 1fr 36px', alignItems: 'center', gap: 8, fontSize: 13, marginBottom: 4}}>
          <div>{name}</div>
          <div style={{height: 8, background: n < 0 ? gold : teal, width, marginLeft: n < 0 ? 120 - width : 120}} />
          <div>{n}</div>
        </div>
      );
    })}
  </div>
);

export const ChatPane: React.FC<{mode: 'dash' | 'film'}> = ({mode}) => (
  <div style={{width: 460, height: 860, background: '#f7f6f3', borderRadius: 28, padding: '70px 28px 24px', boxSizing: 'border-box', fontFamily: sans, color: ink, position: 'relative'}}>
    <div style={{position: 'absolute', left: 18, top: 16, display: 'flex', gap: 8}}>
      <Dot c="#ff5f57" /><Dot c="#febc2e" /><Dot c="#28c840" />
    </div>
    <div style={{fontSize: 14, color: '#888', marginBottom: 16}}>Empty dock...</div>
    {mode === 'dash' ? <DashChat /> : <FilmChat />}
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 54, height: 48, borderRadius: 24, border: '1px solid #e4e0d8', background: '#fff', display: 'flex', alignItems: 'center', padding: '0 16px', color: '#999'}}>Reply</div>
    <div style={{position: 'absolute', left: 28, bottom: 18, fontSize: 13, color: '#888'}}>Model A &nbsp; Medium &nbsp; Auto</div>
  </div>
);

const Dot: React.FC<{c: string}> = ({c}) => <div style={{width: 12, height: 12, borderRadius: 6, background: c}} />;

const bubble: React.CSSProperties = {background: '#fff', borderRadius: 16, padding: '12px 14px', fontSize: 16, lineHeight: 1.35, marginBottom: 14};

const DashChat: React.FC = () => (
  <>
    <div style={bubble}>Create a dashboard from a year of our ride data. The docks on the hill are empty by 8:15 every weekday and we need to get to the bottom of it.</div>
    <p>I'll pull the last twelve months of trips and dock counts from the warehouse, then lay them out as a dashboard.</p>
    <div style={{...bubble, display: 'flex', justifyContent: 'space-between'}}>
      <span>Bike Share System Overview</span><span>Hide</span>
    </div>
    <p>Here's the dashboard. The hill stands out: riders hit an empty dock 4,200 times last quarter, 71% of them up there, and Fernhill runs dry by 8:15 on a typical weekday.</p>
  </>
);

const FilmChat: React.FC = () => (
  <>
    <div style={bubble}>@Assistant turn this into an animation for our all-hands. The whole company is watching so keep it simple: the hill running dry by 8:15, and the 92 bikes we carry back up.</div>
    <div style={{fontSize: 15, color: '#888', marginBottom: 12}}>View thread &gt;</div>
    <p>I'll build it from the dashboard's own station map, so the room sees the chart they know come to life.</p>
    <div style={{...bubble, display: 'flex', justifyContent: 'space-between'}}>
      <span>Bike share: the morning rush</span><span>Hide</span>
    </div>
    <p>Here's the film: 38 seconds, from the map to the morning rush to the empty dock at Fernhill, then the way back up the hill.</p>
  </>
);

export const PinkCard: React.FC<{t: number}> = ({t}) => {
  const bike = interpolate(t, [0, 3.6], [80, 760], {extrapolateRight: 'clamp'});
  const hi = interpolate(t, [0.2, 0.6, 2.2, 2.6], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', inset: 0, background: pink, fontFamily: serif, color: ink}}>
      <svg width="100%" height="220" viewBox="0 0 1000 220" style={{marginTop: 36}}>
        <line x1="70" x2="930" y1="120" y2="120" stroke="#1c1c1c" strokeWidth="3" />
        <polygon points="430,120 520,120 500,78" fill="#b64068" />
        <text x="120" y="156" fontSize="18" fontFamily={sans}>01</text>
        <text x="360" y="156" fontSize="18" fontFamily={sans}>02</text>
        <text x="600" y="156" fontSize="18" fontFamily={sans}>03</text>
        <text x="820" y="156" fontSize="18" fontFamily={sans}>04</text>
        <g transform={`translate(${bike} 78)`}>
          <circle cx="0" cy="28" r="14" fill="none" stroke="#1c1c1c" strokeWidth="3" />
          <circle cx="46" cy="28" r="14" fill="none" stroke="#1c1c1c" strokeWidth="3" />
          <path d="M0 28 L18 8 L34 8 L46 28 M18 8 L22 28 L34 8" fill="none" stroke="#1c1c1c" strokeWidth="3" />
        </g>
      </svg>
      <div style={{padding: '0 64px', fontSize: 64, fontWeight: 600, lineHeight: 1.02, letterSpacing: -1.5}}>
        Meet the new<br />
        <span style={{background: `rgba(176, 206, 232, ${hi})`}}>Assistant Charts</span><br />
        and Assistant Film
      </div>
      <div style={{position: 'absolute', right: 48, bottom: 48, border: '1.5px solid #1c1c1c', borderRadius: 999, padding: '8px 16px', fontFamily: sans, fontSize: 18}}>Now in beta</div>
    </div>
  );
};

export const Thumbs: React.FC = () => (
  <div style={{display: 'flex', flexDirection: 'column', gap: 18}}>
    {['bars', 'line', 'pie'].map((kind) => (
      <div key={kind} style={{width: 168, height: 132, borderRadius: 18, border: '3px solid #1a1a1a', background: '#fff', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 8, padding: 16, boxSizing: 'border-box'}}>
        {kind === 'bars' ? [40, 70, 48, 90].map((h) => <div key={h} style={{width: 18, height: h, background: pink, borderRadius: 4}} />) : null}
        {kind === 'line' ? <svg width="120" height="70" viewBox="0 0 120 70"><path d="M4 60 L30 40 L55 48 L90 16 L116 22" fill="none" stroke="#d7a0b8" strokeWidth="6" /></svg> : null}
        {kind === 'pie' ? <svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="36" fill="#f3d5e2" /><path d="M45 45 L45 9 A36 36 0 0 1 78 62 Z" fill="#b64068" /></svg> : null}
      </div>
    ))}
  </div>
);

type ShapeKind = 'circle' | 'square' | 'triangle' | 'ring' | 'diamond' | 'bars' | 'plus' | 'dots';

export const Shape: React.FC<{kind: ShapeKind; color: string; size?: number}> = ({kind, color, size = 52}) => (
  <svg width={size} height={size} viewBox="0 0 52 52">
    {kind === 'circle' ? <circle cx="26" cy="26" r="17" fill={color} /> : null}
    {kind === 'square' ? <rect x="10" y="10" width="32" height="32" rx="6" fill={color} /> : null}
    {kind === 'triangle' ? <path d="M26 8 L45 42 L7 42 Z" fill={color} /> : null}
    {kind === 'ring' ? <circle cx="26" cy="26" r="16" fill="none" stroke={color} strokeWidth="6" /> : null}
    {kind === 'diamond' ? <path d="M26 6 L46 26 L26 46 L6 26 Z" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" /> : null}
    {kind === 'bars' ? [10, 21, 32].map((x, i) => <rect key={x} x={x} y={30 - i * 8} width="8" height={14 + i * 8} rx="2" fill={color} />) : null}
    {kind === 'plus' ? <path d="M26 9 V43 M9 26 H43" stroke={color} strokeWidth="7" strokeLinecap="round" /> : null}
    {kind === 'dots' ? [14, 26, 38].flatMap((x) => [14, 26, 38].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={color} />)) : null}
  </svg>
);

const sources: {kind: ShapeKind; color: string}[] = [
  {kind: 'square', color: ink},
  {kind: 'ring', color: teal},
  {kind: 'bars', color: gold},
  {kind: 'triangle', color: clay},
  {kind: 'circle', color: '#5a8fd0'},
  {kind: 'plus', color: '#8a6fc0'},
];

export const IconRow: React.FC<{t: number}> = ({t}) => (
  <div style={{position: 'absolute', inset: 0, background: '#f6f4ee', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36}}>
    {sources.map((g, i) => {
      const y = Math.sin(t * 1.4 + i) * 10;
      const show = interpolate(t, [i * 0.08, i * 0.08 + 0.35], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
      return (
        <div key={g.kind} style={{width: 116, height: 116, borderRadius: 22, border: '3px solid #1a1a1a', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${y}px) scale(${show})`}}>
          <Shape kind={g.kind} color={g.color} />
        </div>
      );
    })}
  </div>
);

export const ProjectLine: React.FC<{t: number}> = ({t}) => {
  const reveal = interpolate(t, [0.05, 0.95], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const text = 'Projecting dashboard coordinates into a 3D city grid';
  const count = Math.floor(reveal * text.length);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fbfbfb', fontFamily: sans}}>
      {[[180, 120, gold], [260, 180, gold], [120, 240, gold], [520, 160, '#d5d8dc'], [860, 220, '#d5d8dc'], [1280, 300, teal], [1460, 420, teal], [1180, 520, teal]].map(([x, y, c], i) => (
        <div key={i} style={{position: 'absolute', left: Number(x), top: Number(y), width: 54 + (i % 3) * 18, height: 54 + (i % 3) * 18, borderRadius: 80, background: String(c), opacity: 0.85}} />
      ))}
      <div style={{position: 'absolute', left: 180, top: 470, fontSize: 36, color: ink}}>
        <span style={{color: clay}}>● </span>
        {text.slice(0, count)}
      </div>
    </div>
  );
};

export const CommentCard: React.FC<{t: number}> = ({t}) => {
  const reply = t > 3.4;
  return (
    <div style={{position: 'absolute', right: 36, top: 80, width: 420, background: '#fff', borderRadius: 18, boxShadow: '0 12px 30px rgba(0,0,0,0.12)', padding: '16px 18px', fontFamily: sans, color: ink}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#777'}}><span>Comment</span><Mini name="check" /></div>
      <Line who="A" name="Person A" body={<span><b style={{color: '#2b6cb0'}}>@Assistant</b> did Person B change outfits here?</span>} />
      <Line who="*" name="Assistant" body={<span>Yes, at 0:14 he switches to an orange shirt.</span>} />
      {reply ? <Line who="B" name="Person B" body={<span>I'm method acting!</span>} /> : null}
    </div>
  );
};

const Line: React.FC<{who: string; name: string; body: React.ReactNode}> = ({who, name, body}) => (
  <div style={{display: 'grid', gridTemplateColumns: '36px 1fr', gap: 8, marginTop: 12, fontSize: 18, lineHeight: 1.3}}>
    <div style={{width: 28, height: 28, borderRadius: 14, background: who === '*' ? clay : '#e8e6e1', color: who === '*' ? '#fff' : ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14}}>{who === '*' ? <Mark size={18} color="#fff" stroke={9} /> : who}</div>
    <div>
      <div style={{fontWeight: 600, fontSize: 14}}>{name}</div>
      {body}
    </div>
  </div>
);

export const AllComments: React.FC = () => (
  <div style={{width: 460, background: '#fff', borderRadius: 16, boxShadow: '0 18px 40px rgba(0,0,0,0.12)', padding: '18px 18px 22px', fontFamily: sans, color: ink}}>
    <div style={{fontWeight: 600, fontSize: 22, marginBottom: 12}}>All comments</div>
    <Line who="C" name="Person C" body={<span>Can we name the van route here? Ops will ask.</span>} />
    <Line who="D" name="Person D" body={<span>Love the 4,200. Put it on the all-hands title slide too.</span>} />
    <Line who="B" name="Person B" body={<span>Hold on the empty dock a beat longer so it lands.</span>} />
    <div style={{marginLeft: 44, marginTop: 6, color: '#2b6cb0', fontSize: 14}}>1 reply</div>
  </div>
);

const orbit: {x: number; y: number; kind: ShapeKind; color: string}[] = [
  {x: -260, y: -40, kind: 'triangle', color: clay},
  {x: -180, y: 120, kind: 'ring', color: teal},
  {x: 40, y: 150, kind: 'square', color: ink},
  {x: 220, y: 40, kind: 'circle', color: '#5a8fd0'},
  {x: 180, y: -130, kind: 'diamond', color: '#8a6fc0'},
  {x: -20, y: -160, kind: 'bars', color: gold},
  {x: -200, y: -120, kind: 'plus', color: clay},
  {x: 80, y: 40, kind: 'dots', color: ink},
];

export const ExportBurst: React.FC<{t: number}> = ({t}) => {
  const burst = interpolate(t, [0, 0.7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <div style={{position: 'absolute', inset: 0, backgroundColor: '#f3f1ea', backgroundImage: 'radial-gradient(#e3dfd6 1.1px, transparent 1.2px)', backgroundSize: '18px 18px'}}>
      <div style={{position: 'absolute', left: '50%', top: '46%', transform: 'translate(-50%, -50%)'}}>
        {t > 1.6
          ? orbit.map((item) => (
            <div key={item.kind} style={{position: 'absolute', left: item.x * burst, top: item.y * burst, width: 92, height: 92, marginLeft: -46, marginTop: -46, borderRadius: 18, border: '3px solid #111', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Shape kind={item.kind} color={item.color} size={46} />
            </div>
          ))
          : null}
        <div style={{position: 'relative', background: clay, color: ink, borderRadius: 18, border: '3px solid #1a1a1a', padding: '18px 42px', fontFamily: sans, fontSize: 36, fontWeight: 600}}>Export</div>
      </div>
    </div>
  );
};

export const EndCard: React.FC<{t: number}> = ({t}) => {
  const full = t > 2.4;
  const selected = t < 2.4;
  return (
    <div style={{position: 'absolute', inset: 0, background: '#f4f2eb', fontFamily: serif, color: ink}}>
      <div style={{position: 'absolute', left: 620, top: 300, border: '2px solid #111', borderRadius: 12, padding: '8px 14px', fontFamily: sans, fontSize: 18, display: 'flex', gap: 12}}>
        <Mini name="block" /><span>B</span><span>I</span><span>U</span><span>≡</span><Mini name="menu" />
      </div>
      <div style={{position: 'absolute', left: 360, top: 420, fontSize: 64, letterSpacing: -1, background: selected ? '#d5e6f5' : 'transparent', border: selected ? '2px solid #8eb4d6' : 'none', padding: '8px 18px'}}>
        {full ? 'Assistant drafts. You decide.' : 'Assistant drafts.'}
      </div>
    </div>
  );
};

export const Mark: React.FC<{size?: number; color?: string; stroke?: number}> = ({size = 54, color = clay, stroke = 7}) => (
  <svg width={size} height={size} viewBox="0 0 54 54">
    <circle cx="27" cy="27" r={22 - stroke / 2} fill="none" stroke={color} strokeWidth={stroke} />
    <circle cx="27" cy="27" r={stroke * 0.7} fill={color} />
  </svg>
);

export const Wordmark: React.FC<{t: number}> = ({t}) => {
  const word = t < 1.3 ? 'Assistan' : 'Assistant';
  return (
    <div style={{position: 'absolute', inset: 0, background: '#f4f2eb', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontFamily: serif}}>
      <Mark />
      <div style={{fontSize: 72, fontWeight: 600, letterSpacing: -1.5}}>{word}</div>
    </div>
  );
};
