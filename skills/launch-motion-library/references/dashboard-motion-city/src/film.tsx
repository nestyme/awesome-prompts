import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {CityMap, DockView} from './city';
import {sans, serif} from './fonts';
import {Arrow, Mini, Paper, PlayerChrome, useLocalTime} from './kit';
import {AllComments, ChatPane, CommentCard, Dashboard, EndCard, ExportBurst, IconRow, PinkCard, ProjectLine, StationMap, Thumbs, Wordmark} from './product';
import {cuts, sec} from './timing';

const span = (start: number, end: number) => ({
  from: sec(start),
  durationInFrames: Math.max(1, sec(end) - sec(start)),
});

const GrayWell: React.FC<{bars?: boolean}> = ({bars = false}) => (
  <div style={{position: 'absolute', inset: 0, background: '#d4d0c8'}}>
    {bars ? (
      <>
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 78, background: '#e7c9d8'}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 78, background: '#e7c9d8'}} />
      </>
    ) : null}
  </div>
);

const OpenCity: React.FC = () => {
  const {t} = useLocalTime();
  return <CityMap second={t} />;
};

const PlayerMap: React.FC = () => {
  const {t} = useLocalTime();
  const showDash = t > 0.72;
  return (
    <PlayerChrome progress={0.48 + t * 0.06} rewind cursor={{x: 860 + t * 40, y: 900}}>
      {showDash ? (
        <div style={{width: 1560, transform: 'scale(0.72)', transformOrigin: 'left top'}}>
          <Dashboard compact />
        </div>
      ) : (
        <div style={{width: 1920, height: 1080, transform: 'scale(0.62)', transformOrigin: 'center center', position: 'absolute', left: '50%', top: '46%', marginLeft: -960, marginTop: -540}}>
          <CityMap second={4.2 + t} />
        </div>
      )}
    </PlayerChrome>
  );
};

const EmptyPlayer: React.FC<{comment?: boolean}> = ({comment = false}) => {
  const {t} = useLocalTime();
  const progress = comment ? 0.42 + t * 0.01 : Math.max(0.08, 0.55 - t * 0.1);
  return (
    <PlayerChrome progress={progress} cursor={{x: comment ? 980 : 520 - t * 30, y: 900}}>
      <GrayWell bars={!comment && t < 1.5} />
      {comment && t > 3.2 ? <CommentCard t={t - 3.2} /> : null}
    </PlayerChrome>
  );
};

const PinkPlayer: React.FC = () => {
  const {t} = useLocalTime();
  return (
    <PlayerChrome progress={0.22} side={<Thumbs />}>
      <PinkCard t={t} />
    </PlayerChrome>
  );
};

const SplitDash: React.FC<{mode: 'dash' | 'film'; scroll?: number}> = ({mode, scroll = 0}) => {
  const {t} = useLocalTime();
  const rise = Math.min(1, t / 0.45);
  return (
    <Paper plain>
      <div style={{display: 'flex', gap: 22, padding: '36px 40px', opacity: rise, transform: `translateY(${(1 - rise) * 28}px)`}}>
        <ChatPane mode={mode} />
        <div style={{flex: 1, background: '#fff', borderRadius: 22, overflow: 'hidden', border: '1px solid #eceae4', height: 900}}>
          <div style={{height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', fontFamily: sans}}>
            <span>{mode === 'dash' ? 'Bike Share System Overview' : 'Bike share: the morning rush'}</span>
            <span style={{background: '#111', color: '#fff', borderRadius: 12, padding: '6px 12px'}}>Share</span>
          </div>
          <div style={{transform: 'scale(0.86)', transformOrigin: 'left top', width: 1560}}>
            {mode === 'dash' ? <Dashboard scroll={scroll} /> : <StationMap big />}
          </div>
        </div>
      </div>
    </Paper>
  );
};

const FullDash: React.FC = () => {
  const {t} = useLocalTime();
  const scroll = Math.min(0, -t * 42);
  return (
    <Paper plain>
      <div style={{position: 'absolute', inset: 16, background: '#fff', borderRadius: 18, overflow: 'hidden'}}>
        <div style={{height: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid #eee', fontFamily: sans}}>
          <span>Bike Share System Overview</span>
          <span style={{background: '#111', color: '#fff', borderRadius: 10, padding: '6px 12px'}}>Share</span>
        </div>
        <Dashboard scroll={scroll} />
        <Arrow x={980} y={420 + t * 8} />
      </div>
    </Paper>
  );
};

const Scatter: React.FC = () => (
  <Paper plain>
    <div style={{position: 'absolute', left: 80, top: 80, width: 980}}>
      <StationMap big />
    </div>
    <div style={{position: 'absolute', right: 70, top: 160, width: 620, background: '#fff', borderRadius: 24, boxShadow: '0 18px 50px rgba(0,0,0,0.1)', padding: '22px 26px', fontFamily: sans, fontSize: 28, lineHeight: 1.35}}>
      <div style={{fontWeight: 600, marginBottom: 8}}>Morning departures by station</div>
      <span style={{background: '#d9ecfb', borderRadius: 8, padding: '0 6px'}}>@Assistant</span> turn this into an animation for our all-hands. The whole company is watching so keep it simple: the hill running dry by 8:15, and the 92 bikes we carry back up.
      <div style={{marginTop: 18, display: 'flex', justifyContent: 'space-between', fontSize: 22}}>
        <span><Mini name="check" /> Send to Assistant</span>
        <span style={{background: '#c86b52', color: '#fff', borderRadius: 12, padding: '8px 12px'}}>↑</span>
      </div>
    </div>
  </Paper>
);

const NoteShot: React.FC = () => (
  <Paper plain>
    <div style={{display: 'flex', height: '100%'}}>
      <div style={{width: 760, padding: '180px 48px', fontFamily: sans, fontSize: 28, lineHeight: 1.35}}>
        <div style={{background: '#fff', borderRadius: 18, padding: 22, boxShadow: '0 10px 30px rgba(0,0,0,0.06)'}}>
          <div>Comment on “Bike share: the morning rush” sent to Assistant</div>
          <div style={{fontWeight: 600, marginTop: 16}}>Hold on the empty dock a beat longer so it lands.</div>
          <div style={{marginTop: 18, color: '#666'}}>View thread &gt;</div>
        </div>
      </div>
      <div style={{flex: 1, position: 'relative'}}>
        <DockView second={58} />
      </div>
    </div>
  </Paper>
);

const CommentsShot: React.FC = () => (
  <div style={{position: 'absolute', inset: 0}}>
    <DockView second={60} />
    <div style={{position: 'absolute', right: 50, top: 70}}>
      <AllComments />
    </div>
    <Arrow x={1180} y={96} />
  </div>
);

const ZoomShot: React.FC = () => {
  const {t} = useLocalTime();
  return (
    <PlayerChrome progress={0.72} cursor={{x: 1040, y: 430}}>
      <div style={{width: 1920, height: 1080, transform: 'scale(1.35)', transformOrigin: '42% 48%'}}>
        <CityMap second={54 + t} />
      </div>
      <div style={{position: 'absolute', right: 80, bottom: 80, fontFamily: serif, fontSize: 92, color: '#c8922a', fontWeight: 600}}>4,200</div>
      <div style={{position: 'absolute', right: 90, bottom: 176, fontFamily: sans, color: '#666'}}>July to September</div>
    </PlayerChrome>
  );
};

const Morning: React.FC<{night?: boolean; offset: number}> = ({night = false, offset}) => {
  const {t} = useLocalTime();
  return <CityMap second={offset + t} night={night} />;
};

const DockShot: React.FC = () => {
  const {t} = useLocalTime();
  return <DockView second={cuts.dock + t} />;
};

export const Film: React.FC = () => (
  <AbsoluteFill style={{background: '#f1f2ed'}}>
    <Sequence {...span(0, cuts.player)}><OpenCity /></Sequence>
    <Sequence {...span(cuts.player, cuts.emptyA)}><PlayerMap /></Sequence>
    <Sequence {...span(cuts.emptyA, cuts.pink)}><EmptyPlayer /></Sequence>
    <Sequence {...span(cuts.pink, cuts.emptyB)}><PinkPlayer /></Sequence>
    <Sequence {...span(cuts.emptyB, cuts.icons)}><EmptyPlayer comment /></Sequence>
    <Sequence {...span(cuts.icons, cuts.chat)}><Icons /></Sequence>
    <Sequence {...span(cuts.chat, cuts.dash)}><SplitDash mode="dash" /></Sequence>
    <Sequence {...span(cuts.dash, cuts.scatter)}><FullDash /></Sequence>
    <Sequence {...span(cuts.scatter, cuts.project)}><Scatter /></Sequence>
    <Sequence {...span(cuts.project, cuts.motion)}><Project /></Sequence>
    <Sequence {...span(cuts.motion, cuts.night)}><SplitDash mode="film" /></Sequence>
    <Sequence {...span(cuts.night, cuts.morning)}><Morning night offset={47.5} /></Sequence>
    <Sequence {...span(cuts.morning, cuts.dock)}><Morning offset={50.7} /></Sequence>
    <Sequence {...span(cuts.dock, cuts.note)}><DockShot /></Sequence>
    <Sequence {...span(cuts.note, cuts.comments)}><NoteShot /></Sequence>
    <Sequence {...span(cuts.comments, cuts.zoom)}><CommentsShot /></Sequence>
    <Sequence {...span(cuts.zoom, cuts.exportAt)}><ZoomShot /></Sequence>
    <Sequence {...span(cuts.exportAt, cuts.type)}><ExportScene /></Sequence>
    <Sequence {...span(cuts.type, cuts.logo)}><TypeScene /></Sequence>
    <Sequence {...span(cuts.logo, cuts.end)}><LogoScene /></Sequence>
  </AbsoluteFill>
);

const Icons: React.FC = () => {
  const {t} = useLocalTime();
  return <IconRow t={t} />;
};
const Project: React.FC = () => {
  const {t} = useLocalTime();
  return <ProjectLine t={t} />;
};
const ExportScene: React.FC = () => {
  const {t} = useLocalTime();
  return <ExportBurst t={t} />;
};
const TypeScene: React.FC = () => {
  const {t} = useLocalTime();
  return (
    <>
      <EndCard t={t} />
      <Arrow x={1180} y={500} />
    </>
  );
};
const LogoScene: React.FC = () => {
  const {t} = useLocalTime();
  return <Wordmark t={t} />;
};
