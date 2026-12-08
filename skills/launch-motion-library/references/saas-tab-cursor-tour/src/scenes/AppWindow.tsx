import React from 'react';
import {C, CUE, ramp} from '../clock';
import {CONTENT, MAIN_X, SIDEBAR, TABS, TAB_H, TAB_Y, TOGGLE, WIN, panelState, tabLeft, tabProgress} from './layout';

const abs = (x: number, y: number, w: number, h: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});

// Rows inside a panel rise 8 px one after another when the panel enters.
const rowIn = (t: number, inAt: number, i: number) => {
  const k = inAt < 0 ? ramp(t, 0.25 + i * 0.05, 0.7 + i * 0.05) : ramp(t, inAt + 0.12 + i * 0.045, inAt + 0.5 + i * 0.045);
  return {opacity: k, transform: `translateY(${Math.round(8 * (1 - k))}px)`};
};

const card: React.CSSProperties = {background: C.surface, border: `1px solid ${C.line}`, borderRadius: 16, boxShadow: '0 1px 2px rgba(16,24,40,0.04)'};

function Overview({t, inAt}: {t: number; inAt: number}) {
  const stats = [
    ['Open tasks', '128', '+12 this week'],
    ['Completed', '342', '+38 this week'],
    ['Members', '14', '2 invited'],
  ];
  const rows = ['Launch plan review', 'Q3 report draft', 'Research notes', 'Roadmap sync'];
  const cw = (CONTENT.w - 32) / 3;
  return (
    <>
      {stats.map(([label, value, note], i) => (
        <div key={label} style={{...abs(i * (cw + 16), 0, cw, 132), ...card, padding: 24, boxSizing: 'border-box', ...rowIn(t, inAt, i)}}>
          <div style={{fontSize: 16, color: C.ink2, fontWeight: 500}}>{label}</div>
          <div style={{fontSize: 40, color: C.ink, fontWeight: 600, marginTop: 8, letterSpacing: -0.8}}>{value}</div>
          <div style={{fontSize: 14, color: C.green, fontWeight: 500, position: 'absolute', right: 24, top: 26}}>{note}</div>
        </div>
      ))}
      <div style={{...abs(0, 156, CONTENT.w, 300), ...card, ...rowIn(t, inAt, 3)}}>
        {rows.map((r, i) => (
          <div key={r} style={{...abs(24, 18 + i * 68, CONTENT.w - 48, 52), borderBottom: i < 3 ? `1px solid ${C.line}` : 'none', display: 'flex', alignItems: 'center', gap: 16, ...rowIn(t, inAt, 4 + i)}}>
            <div style={{width: 20, height: 20, borderRadius: 6, border: `1.5px solid ${C.muted}`}} />
            <div style={{fontSize: 18, color: C.ink, fontWeight: 500, flex: 1}}>{r}</div>
            <div style={{fontSize: 15, color: C.muted}}>Due Fri</div>
          </div>
        ))}
      </div>
    </>
  );
}

const PEOPLE = [
  ['Avery', '#3B82F6', 'updated Q3 report'],
  ['Jordan', '#14B8A6', 'commented on Launch plan'],
  ['Sam', '#F59E0B', 'uploaded Research notes'],
  ['Riley', '#EF6C4D', 'closed 4 tasks'],
  ['Morgan', '#22A06B', 'joined Project Atlas'],
];

function Activity({t, inAt}: {t: number; inAt: number}) {
  return (
    <div style={{...abs(0, 0, CONTENT.w, 456), ...card}}>
      {PEOPLE.map(([name, color, what], i) => (
        <div key={name} style={{...abs(28, 20 + i * 84, CONTENT.w - 56, 72), display: 'flex', alignItems: 'center', gap: 18, borderBottom: i < 4 ? `1px solid ${C.line}` : 'none', ...rowIn(t, inAt, i)}}>
          <div style={{width: 44, height: 44, borderRadius: 22, background: color, color: '#fff', fontSize: 17, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{name[0]}</div>
          <div style={{fontSize: 18, color: C.ink, flex: 1}}>
            <span style={{fontWeight: 600}}>{name}</span> <span style={{color: C.ink2}}>{what}</span>
          </div>
          <div style={{fontSize: 15, color: C.muted}}>{i + 2}m ago</div>
        </div>
      ))}
    </div>
  );
}

const FILES = ['Q3 report.pdf', 'Roadmap.doc', 'Launch plan', 'Research notes', 'Budget.xlsx', 'Brand kit', 'Interview log', 'Sprint board'];
const FILE_TINT = ['#3B82F6', '#14B8A6', '#F59E0B', '#64748B'];

function Files({t, inAt}: {t: number; inAt: number}) {
  const tw = (CONTENT.w - 3 * 16) / 4;
  return (
    <>
      {FILES.map((f, i) => (
        <div key={f} style={{...abs((i % 4) * (tw + 16), Math.floor(i / 4) * 196, tw, 180), ...card, ...rowIn(t, inAt, i)}}>
          <div style={{...abs(16, 16, tw - 32, 100), background: C.subtle, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <svg width={40} height={48} viewBox="0 0 40 48">
              <path d="M4 4 h22 l10 10 v30 h-32 z" fill="#fff" stroke={FILE_TINT[i % 4]} strokeWidth={2} strokeLinejoin="round" />
              <path d="M26 4 v10 h10" fill="none" stroke={FILE_TINT[i % 4]} strokeWidth={2} strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{...abs(18, 130, tw - 36, 22), fontSize: 16, fontWeight: 500, color: C.ink}}>{f}</div>
        </div>
      ))}
    </>
  );
}

const SETTINGS = [
  ['Email digests', 'Send a summary every Monday', true],
  ['Public link', 'Anyone with the link can view', false],
  ['Auto archive', 'Archive done tasks after 30 days', true],
  ['Guest access', 'Invite people outside the workspace', false],
] as const;

function Toggle({on}: {on: number}) {
  return (
    <div style={{position: 'relative', width: TOGGLE.w, height: TOGGLE.h}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: '#D0D5DD'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 12, background: C.accent, opacity: on}} />
      <div style={{position: 'absolute', left: 2, top: 2, width: 20, height: 20, borderRadius: 10, background: '#fff', boxShadow: '0 1px 3px rgba(16,24,40,0.2)', transform: `translateX(${20 * on}px)`}} />
    </div>
  );
}

function Settings({t, inAt}: {t: number; inAt: number}) {
  const flip = ramp(t, CUE.toggleClick + 0.04, CUE.toggleClick + 0.3);
  const saved = ramp(t, CUE.saved, CUE.saved + 0.4);
  return (
    <>
      <div style={{...abs(0, 0, CONTENT.w, 300), ...card}}>
        {SETTINGS.map(([label, note, on], i) => (
          <div key={label} style={{...abs(28, 0 + i * 72, CONTENT.w - 56, 72), display: 'flex', alignItems: 'center', borderBottom: i < 3 ? `1px solid ${C.line}` : 'none', ...rowIn(t, inAt, i)}}>
            <div style={{flex: 1}}>
              <div style={{fontSize: 18, fontWeight: 500, color: C.ink}}>{label}</div>
              <div style={{fontSize: 15, color: C.ink2, marginTop: 2}}>{note}</div>
            </div>
            <Toggle on={i === 1 ? flip : on ? 1 : 0} />
          </div>
        ))}
      </div>
      <div style={{...abs(0, 324, CONTENT.w, 24), fontSize: 15, color: C.green, fontWeight: 500, opacity: saved, transform: `translateY(${Math.round(6 * (1 - saved))}px)`, filter: saved < 1 ? `blur(${2 * (1 - saved)}px)` : 'none'}}>
        Changes saved to Project Atlas
      </div>
    </>
  );
}

const PANELS = [Overview, Activity, Files, Settings];
const NAV = ['Home', 'Projects', 'Inbox', 'Reports', 'Members'];

export const AppWindow: React.FC<{t: number}> = ({t}) => {
  const enter = ramp(t, CUE.windowIn, CUE.windowIn + 0.6);
  const prog = tabProgress(t);
  const i0 = Math.min(Math.floor(prog), TABS.length - 1);
  const i1 = Math.min(i0 + 1, TABS.length - 1);
  const f = prog - i0;
  const ulX = tabLeft(i0) + (tabLeft(i1) - tabLeft(i0)) * f;
  const ulW = TABS[i0].w + (TABS[i1].w - TABS[i0].w) * f;
  return (
    <div
      style={{
        ...abs(WIN.x, WIN.y, WIN.w, WIN.h),
        background: C.surface,
        borderRadius: 20,
        border: `1px solid ${C.line}`,
        boxShadow: '0 32px 80px rgba(16,24,40,0.12), 0 4px 12px rgba(16,24,40,0.05)',
        overflow: 'hidden',
        opacity: enter,
        transform: `translateY(${Math.round(24 * (1 - enter))}px) scale(${0.98 + 0.02 * enter})`,
        transformOrigin: '50% 50%',
      }}
    >
      <div style={{...abs(0, 0, SIDEBAR, WIN.h), background: C.subtle, borderRight: `1px solid ${C.line}`}}>
        <div style={{...abs(24, 28, 200, 32), display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 30, height: 30, borderRadius: 8, background: C.ink}} />
          <div style={{fontSize: 17, fontWeight: 600, color: C.ink}}>Workspace</div>
        </div>
        {NAV.map((n, i) => (
          <div key={n} style={{...abs(14, 96 + i * 44, SIDEBAR - 28, 38), borderRadius: 10, background: i === 1 ? '#EEF1F5' : 'transparent', display: 'flex', alignItems: 'center', paddingLeft: 14, gap: 12, boxSizing: 'border-box'}}>
            <div style={{width: 16, height: 16, borderRadius: 5, border: `1.5px solid ${i === 1 ? C.ink : C.muted}`}} />
            <div style={{fontSize: 16, fontWeight: i === 1 ? 600 : 500, color: i === 1 ? C.ink : C.ink2}}>{n}</div>
          </div>
        ))}
      </div>
      <div style={{...abs(MAIN_X - WIN.x, 44, 700, 40), fontSize: 32, fontWeight: 600, color: C.ink, letterSpacing: -0.6}}>Project Atlas</div>
      <div style={{...abs(MAIN_X - WIN.x, 92, 700, 24), fontSize: 16, color: C.ink2}}>Updated 2 hours ago by Riley</div>
      <div style={{...abs(WIN.w - 48 - 132, 48, 132, 44), borderRadius: 12, background: C.ink, color: '#fff', fontSize: 16, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Share</div>
      <div style={{...abs(SIDEBAR, TAB_Y - WIN.y + TAB_H, WIN.w - SIDEBAR, 1), background: C.line}} />
      {TABS.map((tab, i) => {
        const active = Math.max(0, 1 - Math.abs(prog - i));
        return (
          <div key={tab.label} style={{...abs(tabLeft(i) - WIN.x, TAB_Y - WIN.y, tab.w, TAB_H), fontSize: 17, fontWeight: 500}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.muted, opacity: 1 - active}}>{tab.label}</div>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.ink, fontWeight: 600, opacity: active}}>{tab.label}</div>
          </div>
        );
      })}
      <div style={{...abs(0, TAB_Y - WIN.y + TAB_H - 2, 100, 2), background: C.accent, borderRadius: 1, transform: `translateX(${ulX - WIN.x}px) scaleX(${ulW / 100})`, transformOrigin: '0 0'}} />
      {PANELS.map((Panel, i) => {
        const s = panelState(t, i);
        if (s.opacity <= 0) return null;
        return (
          <div key={i} style={{...abs(CONTENT.x - WIN.x, CONTENT.y - WIN.y, CONTENT.w, CONTENT.h), opacity: s.opacity, transform: `translateX(${s.x}px)`}}>
            <Panel t={t} inAt={s.inAt} />
          </div>
        );
      })}
    </div>
  );
};
