import React from 'react';
import {C, CUE, clamp, inOutCubic, mix, ramp} from '../clock';
import {depthLook} from '../depth';

const CARD = {w: 760, h: 460, cx: 960, cy: 600};

const header = (title: string, note: string, tint: string) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
    <div style={{width: 40, height: 40, borderRadius: 12, background: tint, opacity: 0.14}} />
    <div style={{flex: 1}}>
      <div style={{fontSize: 22, fontWeight: 600, color: C.ink, letterSpacing: -0.3}}>{title}</div>
      <div style={{fontSize: 15, color: C.ink2, marginTop: 2}}>{note}</div>
    </div>
  </div>
);

const Report = () => (
  <>
    {header('Q3 report', 'Weekly active members', C.accent)}
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, height: 240, marginTop: 36}}>
      {[42, 58, 50, 66, 61, 78, 72, 88, 84, 96].map((v, i) => (
        <div key={i} style={{flex: 1, height: `${v}%`, borderRadius: 8, background: i === 9 ? C.accent : '#DCE6FB'}} />
      ))}
    </div>
  </>
);

const Inbox = () => (
  <>
    {header('Inbox', '3 unread messages', C.teal)}
    {[['Avery', 'Notes from the roadmap sync'], ['Jordan', 'Can you review the launch plan?'], ['Sam', 'New files in Research']].map(([n, m], i) => (
      <div key={n} style={{display: 'flex', alignItems: 'center', gap: 16, height: 76, borderBottom: i < 2 ? `1px solid ${C.line}` : 'none', marginTop: i === 0 ? 24 : 0}}>
        <div style={{width: 44, height: 44, borderRadius: 22, background: [C.accent, C.teal, C.amber][i], color: '#fff', fontWeight: 600, fontSize: 17, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n[0]}</div>
        <div>
          <div style={{fontSize: 18, fontWeight: 600, color: C.ink}}>{n}</div>
          <div style={{fontSize: 16, color: C.ink2, marginTop: 2}}>{m}</div>
        </div>
      </div>
    ))}
  </>
);

const Tasks = () => (
  <>
    {header('Tasks', '5 of 8 done this sprint', C.green)}
    {['Draft Q3 report', 'Review launch plan', 'Update roadmap', 'Plan research calls'].map((x, i) => (
      <div key={x} style={{display: 'flex', alignItems: 'center', gap: 14, height: 62, marginTop: i === 0 ? 22 : 0}}>
        <div style={{width: 24, height: 24, borderRadius: 7, background: i < 2 ? C.green : 'transparent', border: i < 2 ? 'none' : `1.5px solid ${C.muted}`}} />
        <div style={{fontSize: 18, color: i < 2 ? C.muted : C.ink, fontWeight: 500, textDecoration: i < 2 ? 'line-through' : 'none'}}>{x}</div>
      </div>
    ))}
  </>
);

const Team = () => (
  <>
    {header('Team', 'Workspace members', C.amber)}
    <div style={{display: 'flex', gap: 18, marginTop: 40}}>
      {['AV', 'JO', 'SA', 'RI', 'MO'].map((x, i) => (
        <div key={x} style={{width: 96, height: 96, borderRadius: 48, background: [C.accent, C.teal, C.amber, C.coral, C.green][i], color: '#fff', fontWeight: 600, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{x}</div>
      ))}
    </div>
    <div style={{fontSize: 17, color: C.ink2, marginTop: 34}}>Riley and 4 others edited this week</div>
  </>
);

const Invoices = () => (
  <>
    {header('Invoices', 'Last 30 days', C.coral)}
    {[['#1042', 'Paid', '$1,280'], ['#1041', 'Paid', '$940'], ['#1040', 'Due', '$2,150'], ['#1039', 'Paid', '$610']].map(([n, s, v], i) => (
      <div key={n} style={{display: 'flex', alignItems: 'center', height: 60, borderBottom: i < 3 ? `1px solid ${C.line}` : 'none', marginTop: i === 0 ? 20 : 0, fontSize: 18}}>
        <div style={{flex: 1, color: C.ink, fontWeight: 500}}>Invoice {n}</div>
        <div style={{width: 120, color: s === 'Paid' ? C.green : C.amber, fontWeight: 600}}>{s}</div>
        <div style={{width: 110, textAlign: 'right', color: C.ink, fontVariantNumeric: 'tabular-nums'}}>{v}</div>
      </div>
    ))}
  </>
);

const CARDS = [Report, Inbox, Tasks, Team, Invoices];

export const Stack: React.FC<{t: number}> = ({t}) => {
  const spread = ramp(t, CUE.fanOpen, CUE.fanOpen + 0.6, 0, 1, inOutCubic) - ramp(t, CUE.fanClose, CUE.fanClose + 0.6, 0, 0.7, inOutCubic);
  const advance = CUE.leaves.reduce((s, l) => s + ramp(t, l + 0.1, l + 0.75, 0, 1, inOutCubic), 0);
  const groupIn = ramp(t, CUE.cardsIn, CUE.cardsIn + 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, opacity: groupIn}}>
      {CARDS.map((Body, i) => {
        const look = depthLook(Math.max(0, i - advance), spread);
        // Cards rise in from the back of the stack first.
        const rise = ramp(t, CUE.cardsIn + (CARDS.length - 1 - i) * 0.1, CUE.cardsIn + (CARDS.length - 1 - i) * 0.1 + 0.6);
        // The front card leaves up and to the right.
        const leaveAt = CUE.leaves[i];
        const lp = leaveAt === undefined ? 0 : ramp(t, leaveAt, leaveAt + 0.6, 0, 1, (x) => x * x * (3 - 2 * x));
        if (lp >= 1) return null;
        const x = look.x + 1300 * lp;
        const y = look.y + 60 * (1 - rise) - 140 * lp;
        const rot = look.rotate + 9 * lp;
        const sc = look.scale * mix(0.96, 1, rise) * (1 + 0.04 * lp);
        // Stay opaque until the card has cleared the stack, so no card shows through another.
        const op = look.opacity * clamp((1 - lp) / 0.4);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: CARD.cx - CARD.w / 2,
              top: CARD.cy - CARD.h / 2,
              width: CARD.w,
              height: CARD.h,
              boxSizing: 'border-box',
              padding: 32,
              background: C.surface,
              borderRadius: 20,
              border: `1px solid ${C.line}`,
              boxShadow: look.shadow,
              zIndex: look.z + (lp > 0 ? 50 : 0),
              opacity: op,
              filter: lp > 0 ? 'none' : look.filter,
              transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${rot.toFixed(3)}deg) scale(${sc.toFixed(4)})`,
              transformOrigin: '50% 100%',
            }}
          >
            <Body />
          </div>
        );
      })}
    </div>
  );
};

