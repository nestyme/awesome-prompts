import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {computeCursorState, CursorConfig} from '../../../references/cursor-smooth/src/cursorPhysics';
import {CursorSmoothOverlay} from '../../../references/cursor-smooth/src/CursorSmoothOverlay';
import {LogoPartDockScene, NEUTRAL_DEMO_LOGO_SVG} from '../../../references/logo-lockup-split/src/Root';

const FPS = 30;
const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const expoOut = (x: number) => (clamp(x) >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(x)));
const inOutCubic = (x: number) => {
  const c = clamp(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const inOutSine = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const ramp = (t: number, a: number, b: number, ease = outCubic) => ease(clamp((t - a) / Math.max(0.001, b - a)));

// Light editorial palette for body recipes. Endings use a flat black stage with white text (INK_ON_BLACK).
const C = {
  bg: '#F7F6F2',
  panel: '#FFFFFF',
  panel2: '#EFECE6',
  line: 'rgba(17,17,17,0.12)',
  text: '#111111',
  muted: '#5C5B57',
  accent: '#111111',
  cyan: '#2563EB',
  pink: '#B4532F',
  green: '#15803D',
};
const INK_ON_BLACK = {text: '#FFFFFF', soft: '#D4D4D8', bg: '#000000'};
const SHADOW = '0 14px 44px rgba(40,20,10,0.08)';

const FONT = 'Inter, -apple-system, BlinkMacSystemFont, sans-serif';

const card: React.CSSProperties = {background: C.panel, border: `1.5px solid ${C.line}`, boxShadow: SHADOW, borderRadius: 28};

const Stage: React.FC<{children: React.ReactNode; bg?: string; grid?: boolean}> = ({children, bg = C.bg, grid = true}) => (
  <AbsoluteFill style={{background: bg, fontFamily: FONT, overflow: 'hidden'}}>
    {grid ? (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(rgba(17,17,17,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(17,17,17,0.04) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
    ) : null}
    {children}
  </AbsoluteFill>
);

const CaptionBar: React.FC<{t: number; text: string; inAt?: number}> = ({t, text, inAt = 0.0}) => {
  const p = inAt <= 0 ? 1 : ramp(t, inAt, inAt + 0.45, outCubic);
  const b = (1 - p) * 4;
  return (
    <div
      style={{
        position: 'absolute',
        left: 96,
        right: 96,
        top: 56,
        textAlign: 'center',
        fontSize: 72,
        fontWeight: 700,
        letterSpacing: '-0.028em',
        color: C.text,
        opacity: p,
        transform: `translate3d(0, ${((1 - p) * 8).toFixed(2)}px, 0)`,
        filter: b > 0.02 ? `blur(${b.toFixed(2)}px)` : 'none',
      }}
    >
      {text}
    </div>
  );
};

// 1. DEFAULT APPROVED ENDING: ending-logo-part-dock
export const RecipeEndingLogoPartDock: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return <LogoPartDockScene t={t} svgText={NEUTRAL_DEMO_LOGO_SVG} markIndices={[3]} scaleFactor={6.6} closingLine="Launch videos your team can ship" urlText="pulsecraft.example" />;
};

// 2. ENDING VARIANT 1: ending-mark-dock-left
export const RecipeEndingMarkDockLeft: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const markP = ramp(t, 0.0, 0.55, outCubic);
  const slideP = ramp(t, 0.45, 0.95, inOutCubic);
  const wordP = ramp(t, 0.9, 1.4, outCubic);
  const subP = ramp(t, 1.35, 1.75, outCubic);
  const MARK = 200;
  const MARK_LEFT = 360;
  const mx = 960 - MARK / 2 - slideP * (960 - MARK / 2 - MARK_LEFT);
  return (
    <Stage grid={false} bg={INK_ON_BLACK.bg}>
      <div style={{position: 'absolute', left: Math.round(mx), top: 300, width: MARK, height: MARK, borderRadius: 48, background: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: markP, transform: `scale(${(0.72 + 0.28 * markP).toFixed(4)})`}}>
        <svg width="106" height="106" viewBox="0 0 100 100" fill="none">
          <path d="M50 10 L86 30 L86 70 L50 90 L14 70 L14 30 Z" stroke="#000000" strokeWidth="9" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: MARK_LEFT + MARK + 44, top: 400, transform: `translateY(-50%) translate3d(0, ${((1 - wordP) * 8).toFixed(2)}px, 0)`, fontSize: 150, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: INK_ON_BLACK.text, opacity: wordP, filter: wordP < 0.99 ? `blur(${((1 - wordP) * 4).toFixed(2)}px)` : 'none'}}>
        PULSECRAFT
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', fontSize: 64, fontWeight: 500, color: INK_ON_BLACK.text, opacity: subP}}>Launch videos your team can ship</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontSize: 52, fontWeight: 600, color: INK_ON_BLACK.soft, opacity: subP}}>pulsecraft.example</div>
    </Stage>
  );
};

// 3. ENDING VARIANT 2: ending-dot-first-lockup
export const RecipeEndingDotFirstLockup: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const pop = ramp(t, 0.0, 0.45, outCubic);
  const slide = ramp(t, 0.4, 0.9, inOutCubic);
  const wordP = ramp(t, 0.85, 1.35, outCubic);
  const subP = ramp(t, 1.3, 1.7, outCubic);
  const DOT = 48;
  const [x0, y0] = [960 - DOT / 2, 400 - DOT / 2];
  const [x1, y1] = [1534, 404];
  const dx = x0 + slide * (x1 - x0);
  const dy = y0 + slide * (y1 - y0);
  return (
    <Stage grid={false} bg={INK_ON_BLACK.bg}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center', fontSize: 176, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: INK_ON_BLACK.text, opacity: wordP, transform: `translate3d(0, ${((1 - wordP) * 6).toFixed(2)}px, 0)`, filter: wordP < 0.99 ? `blur(${((1 - wordP) * 4).toFixed(2)}px)` : 'none'}}>
        PULSECRAFT
      </div>
      <div style={{position: 'absolute', left: Math.round(dx), top: Math.round(dy), width: DOT, height: DOT, borderRadius: '50%', background: C.cyan, opacity: pop, transform: `scale(${(0.5 + 0.5 * pop).toFixed(4)})`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 590, textAlign: 'center', fontSize: 64, fontWeight: 500, color: INK_ON_BLACK.text, opacity: subP}}>Every frame made for the phone</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontSize: 52, fontWeight: 600, color: INK_ON_BLACK.soft, opacity: subP}}>pulsecraft.example</div>
    </Stage>
  );
};

// 4. ENDING VARIANT 3: ending-letters-assemble
export const RecipeEndingLettersAssemble: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const words = ['PULSE', 'CRAFT'];
  const subP = ramp(t, 1.0, 1.45, outCubic);
  return (
    <Stage grid={false} bg={INK_ON_BLACK.bg}>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36}}>
        <div style={{display: 'flex', gap: 44}}>
          {words.map((w, i) => {
            const p = ramp(t, 0.1 + i * 0.22, 0.65 + i * 0.22, outCubic);
            return (
              <div key={w} style={{fontSize: 176, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: i === 1 ? INK_ON_BLACK.soft : INK_ON_BLACK.text, opacity: p, transform: `translate3d(0, ${((1 - p) * 26).toFixed(2)}px, 0)`}}>
                {w}
              </div>
            );
          })}
        </div>
        <div style={{fontSize: 64, fontWeight: 500, color: INK_ON_BLACK.text, opacity: subP}}>Clean launches, frame by frame</div>
        <div style={{fontSize: 52, fontWeight: 600, color: INK_ON_BLACK.soft, opacity: subP}}>pulsecraft.example</div>
      </div>
    </Stage>
  );
};

// 5. hook-with-metric (Frame 0 already alive!)
export const RecipeHookWithMetric: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const numP = expoOut(clamp((t + 0.08) / 0.95));
  const val = Math.round(12400 * numP);
  const badgeP = ramp(t, 0.25, 0.75, outCubic);
  return (
    <Stage>
      <CaptionBar t={t} text="Ship your launch video today" />
      <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, height: 720, borderRadius: 32, padding: '64px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 56, fontWeight: 600, color: C.muted}}>Launch videos shipped</div>
          <div style={{padding: '18px 36px', borderRadius: 999, background: C.text, fontSize: 48, fontWeight: 600, color: '#FFFFFF', opacity: badgeP}}>This week</div>
        </div>
        <div style={{fontSize: 240, fontWeight: 800, color: C.text, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>
          {val.toLocaleString('en-US')}+
        </div>
        <div style={{fontSize: 60, fontWeight: 500, color: C.text}}>by teams of every size</div>
      </div>
    </Stage>
  );
};

// 6. list-stagger
export const RecipeListStagger: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const rows = [
    ['01', 'Script from your notes', 'Draft'],
    ['02', 'Scenes from your app', 'Build'],
    ['03', 'Captions for sound off', 'Edit'],
    ['04', 'Sized for every feed', 'Share'],
  ];
  return (
    <Stage>
      <CaptionBar t={t} text="Everything a launch needs" />
      <div style={{position: 'absolute', left: 160, top: 200, width: 1600, display: 'flex', flexDirection: 'column', gap: 26}}>
        {rows.map(([n, title, tag], i) => {
          const p = ramp(t, 0.05 + i * 0.14, 0.55 + i * 0.14, outCubic);
          return (
            <div key={n} style={{...card, height: 172, borderRadius: 24, padding: '0 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: p, transform: `translate3d(0, ${((1 - p) * 28).toFixed(2)}px, 0)`}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 44}}>
                <div style={{fontSize: 56, fontWeight: 700, color: C.muted, fontVariantNumeric: 'tabular-nums'}}>{n}</div>
                <div style={{fontSize: 64, fontWeight: 600, color: C.text}}>{title}</div>
              </div>
              <div style={{fontSize: 52, fontWeight: 600, color: C.cyan}}>{tag}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 7. screen-with-cursor-tour (Uses mandatory CursorSmooth!)
export const RecipeScreenWithCursorTour: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cfg: CursorConfig = {from: [380, 820], to: [1040, 680], bow: -68, travelStart: 0.2, travelDur: 0.72, clickAt: 1.05, postDrift: [6, 4]};
  const s = computeCursorState(t, cfg);
  const active = s.uiReaction > 0.05;
  const BTN_W = 440;
  const BTN_H = 116;
  return (
    <Stage>
      <CaptionBar t={t} text="Click through the real product" />
      <div style={{...card, position: 'absolute', left: 180, top: 200, width: 1560, height: 740, border: `2px solid ${active ? C.accent : C.line}`, padding: '56px 64px'}}>
        <div style={{fontSize: 52, fontWeight: 600, color: C.muted}}>Project</div>
        <div style={{fontSize: 92, fontWeight: 700, color: C.text, marginTop: 12, lineHeight: 1.1}}>Spring launch video</div>
        <div style={{fontSize: 56, color: C.muted, marginTop: 20}}>Three scenes, captions on</div>
      </div>
      <div style={{position: 'absolute', left: cfg.to[0] - BTN_W / 2, top: cfg.to[1] - BTN_H / 2, width: BTN_W, height: BTN_H, transform: `scale(${s.targetScale.toFixed(4)})`, borderRadius: 20, background: active ? C.text : C.panel2, color: active ? '#FFFFFF' : C.text, border: `2px solid ${s.hoverProgress > 0.1 ? C.accent : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 52, fontWeight: 600}}>
        {active ? 'Exporting' : 'Export video'}
      </div>
      <div style={{position: 'absolute', left: 244, top: cfg.to[1] + 120, fontSize: 52, fontWeight: 600, color: C.green, opacity: s.uiReaction}}>Ready in 2 minutes</div>
      <CursorSmoothOverlay t={t} config={cfg} />
    </Stage>
  );
};

// 8. tilt-reveal (3D perspective pitch/yaw settle)
export const RecipeTiltReveal: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.08, 0.95, expoOut);
  const rx = (1 - p) * 18;
  const ry = (1 - p) * -14;
  return (
    <Stage>
      <CaptionBar t={t} text="Your product, front and center" />
      <div style={{position: 'absolute', inset: 0, perspective: 1500, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 120}}>
        <div style={{...card, width: 1500, height: 680, borderRadius: 30, padding: '64px 72px', transform: `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{fontSize: 56, fontWeight: 600, color: C.cyan}}>New in Pulsecraft</div>
          <div style={{fontSize: 92, fontWeight: 700, color: C.text, lineHeight: 1.12}}>Auto captions in 30 languages</div>
          <div style={{fontSize: 56, color: C.muted}}>Turn them on once for every scene</div>
        </div>
      </div>
    </Stage>
  );
};

// 9. counter-and-chart (STRICTLY LOCKED PLATE: 0.0 px camera/card motion!)
export const RecipeCounterAndChart: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = expoOut(clamp((t + 0.06) / 1.05));
  const v1 = Math.round(60 * p);
  const v2 = Math.round(10000 * p);
  const v3 = Math.round(100 * p);
  const dash = Math.max(0, 1200 * (1 - p));
  return (
    <Stage>
      <CaptionBar t={t} text="Launch week in numbers" />
      <div style={{...card, position: 'absolute', left: 130, top: 200, width: 1660, height: 750, padding: '52px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: 56}}>
          {[
            [`${v1}+`, 'countries'],
            [`${v2.toLocaleString('en-US')}+`, 'new sign-ups'],
            [`${v3}+`, 'partners'],
          ].map(([num, lbl]) => (
            <div key={lbl} style={{borderTop: `2px solid ${C.line}`, paddingTop: 24}}>
              <div style={{fontSize: 128, fontWeight: 700, color: C.text, fontVariantNumeric: 'tabular-nums', lineHeight: 1}}>{num}</div>
              <div style={{fontSize: 56, color: C.muted, marginTop: 16}}>{lbl}</div>
            </div>
          ))}
        </div>
        <svg width="1532" height="250" viewBox="0 0 1540 260" fill="none">
          <path d="M 20 220 C 260 210, 440 175, 680 140 C 960 98, 1220 58, 1520 22" stroke={C.accent} strokeWidth="8" strokeLinecap="round" strokeDasharray="1600" strokeDashoffset={dash.toFixed(1)} />
        </svg>
      </div>
    </Stage>
  );
};

// 10. testimonial-card
export const RecipeTestimonialCard: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.0, 0.55, outCubic);
  return (
    <Stage>
      <CaptionBar t={t} text="Loved by product teams" />
      <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, height: 720, borderRadius: 30, padding: '72px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: p, transform: `translate3d(0, ${((1 - p) * 24).toFixed(2)}px, 0)`}}>
        <div style={{fontSize: 84, fontWeight: 600, color: C.text, lineHeight: 1.18, letterSpacing: '-0.02em'}}>
          "We shipped our launch video in one afternoon."
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 36}}>
          <div style={{width: 136, height: 136, borderRadius: 32, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, fontWeight: 700, color: C.text}}>AK</div>
          <div>
            <div style={{fontSize: 60, fontWeight: 700, color: C.text}}>Alex Kim</div>
            <div style={{fontSize: 52, color: C.muted, marginTop: 6}}>Head of Growth, Northwind</div>
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 11. logo-lockup (Whole-logo fallback when SVG cannot be split)
export const RecipeLogoLockup: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.15, 0.75, outCubic);
  const sub = ramp(t, 0.7, 1.2, outCubic);
  const zoom = 1.06 - 0.06 * inOutSine(clamp(t / 1.0));
  return (
    <Stage grid={false} bg={INK_ON_BLACK.bg}>
      <AbsoluteFill style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, transform: `scale(${zoom.toFixed(5)})`}}>
        <div style={{fontSize: 176, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.1, color: INK_ON_BLACK.text, opacity: p, transform: `translate3d(0, ${((1 - p) * 10).toFixed(2)}px, 0)`, filter: p < 0.99 ? `blur(${((1 - p) * 4).toFixed(2)}px)` : 'none'}}>PULSECRAFT</div>
        <div style={{fontSize: 64, fontWeight: 500, color: INK_ON_BLACK.text, opacity: sub}}>Launch videos your team can ship</div>
        <div style={{fontSize: 52, fontWeight: 600, color: INK_ON_BLACK.soft, opacity: sub}}>pulsecraft.example</div>
      </AbsoluteFill>
    </Stage>
  );
};

// 12. speaker-portrait-row
export const RecipeSpeakerPortraitRow: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const ringP = ramp(t, 0.7, 1.15, expoOut);
  const cols = ['#E9E4DA', '#DCE5EA', '#EDDDD6', '#DEE7DA', '#EBE3D1', '#E0E1EC'];
  const names = ['Maya', 'Leo', 'Ana', 'Sam', 'Noor', 'Kai', 'Eva', 'Omar', 'Lin', 'Ivy', 'Jon', 'Rosa'];
  return (
    <Stage>
      <CaptionBar t={t} text="Meet the speakers" />
      <div style={{position: 'absolute', left: 110, right: 110, top: 210, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 28}}>
        {names.map((name, i) => {
          const p = ramp(t, (i % 6) * 0.05, 0.4 + (i % 6) * 0.05, outCubic);
          const featured = i === 1 || i === 3 || i === 8;
          return (
            <div key={name} style={{height: 340, borderRadius: 28, background: cols[i % cols.length], border: featured && ringP > 0.1 ? `5px solid ${C.accent}` : `1.5px solid ${C.line}`, boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: p, transform: `translate3d(0, ${((1 - p) * 20).toFixed(2)}px, 0)`}}>
              <div style={{width: 140, height: 140, borderRadius: '50%', background: 'rgba(17,17,17,0.14)'}} />
              <div style={{marginTop: 24, fontSize: 56, fontWeight: 600, color: C.text}}>{name}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 13. expert-card-trio
export const RecipeExpertCardTrio: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cards = [
    ['Jordan M.', 'ML Director', 'Northwind', 'JM'],
    ['Elena K.', 'AI Lead', 'Lumen Pay', 'EK'],
    ['Sam R.', 'Design Lead', 'Arc Mobility', 'SR'],
  ];
  return (
    <Stage>
      <CaptionBar t={t} text="Speakers from teams you know" />
      <div style={{position: 'absolute', left: 100, right: 100, top: 210, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32}}>
        {cards.map(([name, role, org, initials], i) => {
          const p = ramp(t, 0.06 + i * 0.12, 0.56 + i * 0.12, outCubic);
          return (
            <div key={name} style={{...card, height: 730, padding: '48px 48px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: p, transform: `translate3d(0, ${((1 - p) * 26).toFixed(2)}px, 0)`}}>
              <div style={{width: 200, height: 200, borderRadius: 28, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 72, fontWeight: 700, color: C.text}}>{initials}</div>
              <div>
                <div style={{fontSize: 68, fontWeight: 700, color: C.text}}>{name}</div>
                <div style={{fontSize: 52, color: C.muted, marginTop: 12}}>{role}</div>
                <div style={{fontSize: 52, fontWeight: 600, color: C.cyan, marginTop: 12}}>{org}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 14. case-study-showcase (1 deliberate S-curve focus zoom <= 8% + sibling dim)
export const RecipeCaseStudyShowcase: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const focusP = ramp(t, 0.5, 1.35, inOutSine);
  const scale = 1.0 + 0.07 * focusP;
  const cards = [
    ['Growth', 'Northwind doubled sign-ups', true],
    ['Retail', 'Lumen cut ad costs in half', false],
    ['Fintech', 'Arc launched in 12 markets', false],
  ] as const;
  return (
    <Stage>
      <CaptionBar t={t} text="How teams launch with Pulsecraft" />
      <div style={{position: 'absolute', left: 130, right: 130, top: 210, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, transform: `scale(${scale.toFixed(4)})`, transformOrigin: '320px 380px'}}>
        {cards.map(([tag, title, hero]) => (
          <div key={title} style={{...card, height: 700, border: `2.5px solid ${hero ? C.accent : C.line}`, padding: '48px 48px', opacity: hero ? 1 : 1 - 0.4 * focusP, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div style={{fontSize: 52, fontWeight: 600, color: C.muted}}>{tag}</div>
            <div style={{fontSize: 68, fontWeight: 700, color: C.text, lineHeight: 1.15}}>{title}</div>
            <div style={{fontSize: 52, fontWeight: 600, color: C.cyan}}>Read story</div>
          </div>
        ))}
      </div>
    </Stage>
  );
};

// 15. before-after-split (Whole panels, NEVER straight-edge slice!)
export const RecipeBeforeAfterSplit: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p1 = ramp(t, 0.0, 0.45, outCubic);
  const p2 = ramp(t, 0.35, 0.85, outCubic);
  return (
    <Stage>
      <CaptionBar t={t} text="Launch video turnaround" />
      <div style={{position: 'absolute', left: 110, right: 110, top: 210, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 36}}>
        <div style={{height: 720, borderRadius: 28, background: C.panel2, border: `1.5px solid ${C.line}`, padding: '56px 56px', opacity: p1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{fontSize: 56, fontWeight: 600, color: C.muted}}>Before</div>
          <div style={{fontSize: 136, fontWeight: 700, color: C.muted, letterSpacing: '-0.03em'}}>2 weeks</div>
          <div style={{fontSize: 56, color: C.muted}}>Briefs, edits, reviews</div>
        </div>
        <div style={{...card, height: 720, border: `2.5px solid ${C.accent}`, padding: '56px 56px', opacity: p2, transform: `translate3d(0, ${((1 - p2) * 28).toFixed(2)}px, 0)`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
          <div style={{fontSize: 56, fontWeight: 600, color: C.text}}>After</div>
          <div style={{fontSize: 136, fontWeight: 700, color: C.text, letterSpacing: '-0.03em'}}>1 afternoon</div>
          <div style={{fontSize: 56, color: C.green, fontWeight: 600}}>Script to finished video</div>
        </div>
      </div>
    </Stage>
  );
};

// 16. node-flow-diagram
export const RecipeNodeFlowDiagram: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const wire = ramp(t, 0.25, 1.05, inOutCubic);
  const nodes = [
    [130, 270, 'Script', 'Your notes'],
    [730, 270, 'Scenes', 'Your app'],
    [1330, 270, 'Video', 'Ready to post'],
  ] as const;
  return (
    <Stage>
      <CaptionBar t={t} text="From notes to finished video" />
      <svg style={{position: 'absolute', inset: 0}} width="1920" height="1080" fill="none">
        <path d="M 590 540 C 660 540, 660 540, 730 540" stroke={C.accent} strokeWidth="6" strokeDasharray="200" strokeDashoffset={(200 * (1 - wire)).toFixed(1)} />
        <path d="M 1190 540 C 1260 540, 1260 540, 1330 540" stroke={C.cyan} strokeWidth="6" strokeDasharray="200" strokeDashoffset={(200 * (1 - wire)).toFixed(1)} />
      </svg>
      {nodes.map(([x, y, title, sub], i) => {
        const p = ramp(t, i * 0.16, 0.5 + i * 0.16, outCubic);
        return (
          <div key={title} style={{...card, position: 'absolute', left: x, top: y, width: 460, height: 540, border: `2px solid ${i === 1 ? C.accent : C.line}`, padding: '56px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: p, transform: `translate3d(0, ${((1 - p) * 20).toFixed(2)}px, 0)`}}>
            <div style={{fontSize: 48, color: C.cyan, fontWeight: 600}}>Step {i + 1}</div>
            <div style={{fontSize: 84, fontWeight: 700, color: C.text, lineHeight: 1.05}}>{title}</div>
            <div style={{fontSize: 52, color: C.muted}}>{sub}</div>
          </div>
        );
      })}
    </Stage>
  );
};

// 17. command-bar-search (Locked plate while typing!)
export const RecipeCommandBarSearch: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const query = 'spring launch';
  const chars = Math.min(query.length, Math.floor(clamp((t - 0.1) / 0.85) * query.length));
  const blink = Math.floor(t * 2.5) % 2 === 0 ? 1 : 0;
  const resP = ramp(t, 0.85, 1.3, outCubic);
  return (
    <Stage>
      <CaptionBar t={t} text="Find any project in seconds" />
      <div style={{...card, position: 'absolute', left: 140, top: 200, width: 1640, border: `2px solid ${C.accent}`}}>
        <div style={{padding: '44px 56px', borderBottom: `1.5px solid ${C.line}`, fontSize: 68, fontWeight: 500, color: C.text, display: 'flex', alignItems: 'center', height: 168, boxSizing: 'border-box'}}>
          <span style={{color: C.muted, marginRight: 28}}>Search</span>
          <span>{query.slice(0, chars)}</span>
          <span style={{display: 'inline-block', width: 5, height: 68, background: C.cyan, marginLeft: 8, opacity: blink}} />
        </div>
        <div style={{padding: '36px 56px 48px', display: 'flex', flexDirection: 'column', gap: 24, opacity: resP}}>
          {['Spring launch video', 'Spring launch captions', 'Spring launch thumbnails'].map((r) => (
            <div key={r} style={{padding: '36px 44px', borderRadius: 18, background: C.panel2, fontSize: 56, fontWeight: 500, color: C.text}}>{r}</div>
          ))}
        </div>
      </div>
    </Stage>
  );
};

// 18. notification-stack
export const RecipeNotificationStack: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const items = [
    ['Video exported', 'Spring launch, 30 seconds'],
    ['Captions ready', 'English and 12 more'],
    ['Shared with your team', '4 people can comment'],
  ];
  return (
    <Stage>
      <CaptionBar t={t} text="Know the moment it is ready" />
      <div style={{position: 'absolute', left: 220, top: 200, width: 1480, display: 'flex', flexDirection: 'column', gap: 28}}>
        {items.map(([h, b], i) => {
          const p = ramp(t, 0.08 + i * 0.25, 0.55 + i * 0.25, expoOut);
          return (
            <div key={h} style={{...card, borderRadius: 24, border: `2px solid ${i === 2 ? C.green : C.line}`, padding: '36px 56px', opacity: p, transform: `translate3d(0, ${((1 - p) * 32).toFixed(2)}px, 0)`}}>
              <div style={{fontSize: 64, fontWeight: 700, color: C.text}}>{h}</div>
              <div style={{fontSize: 52, color: C.muted, marginTop: 8}}>{b}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 19. code-diff-reveal
export const RecipeCodeDiffReveal: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.15, 0.75, outCubic);
  const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
  const row: React.CSSProperties = {padding: '32px 40px', borderRadius: 18, fontSize: 64, fontWeight: 500, fontFamily: MONO};
  return (
    <Stage>
      <CaptionBar t={t} text="One line changes every scene" />
      <div style={{...card, position: 'absolute', left: 160, top: 210, width: 1600, padding: '56px 64px', display: 'flex', flexDirection: 'column', gap: 28}}>
        <div style={{fontSize: 56, fontWeight: 600, color: C.muted, marginBottom: 8}}>video.config.ts</div>
        <div style={{...row, background: 'rgba(220,38,38,0.10)', color: '#B42318'}}>- title: 'Launch day'</div>
        <div style={{...row, background: 'rgba(22,163,74,0.12)', color: '#166534', opacity: p, transform: `translate3d(0, ${((1 - p) * 16).toFixed(2)}px, 0)`}}>+ title: 'Spring launch'</div>
        <div style={{...row, background: 'rgba(22,163,74,0.12)', color: '#166534', opacity: p, transform: `translate3d(0, ${((1 - p) * 16).toFixed(2)}px, 0)`}}>+ captions: true</div>
      </div>
    </Stage>
  );
};

// 20. mobile-device-unfold
export const RecipeMobileDeviceUnfold: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.08, 0.95, inOutCubic);
  const hinge = (1 - p) * 72;
  return (
    <Stage>
      <CaptionBar t={t} text="Script and preview, side by side" />
      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 110}}>
        <div style={{display: 'flex'}}>
          <div style={{width: 770, height: 730, borderRadius: '28px 0 0 28px', background: C.panel, border: `2px solid ${C.line}`, boxShadow: SHADOW, padding: 56, boxSizing: 'border-box'}}>
            <div style={{fontSize: 52, fontWeight: 600, color: C.muted}}>Script</div>
            <div style={{fontSize: 72, fontWeight: 700, color: C.text, marginTop: 24, lineHeight: 1.12}}>Hook, demo, ending</div>
            <div style={{fontSize: 52, color: C.muted, marginTop: 28, lineHeight: 1.25}}>Captions carry the story</div>
          </div>
          <div style={{width: 770, height: 730, borderRadius: '0 28px 28px 0', background: C.panel2, border: `2px solid ${C.accent}`, boxShadow: SHADOW, padding: 56, boxSizing: 'border-box', transformOrigin: '0% 50%', transform: `perspective(1600px) rotateY(${hinge.toFixed(2)}deg)`}}>
            <div style={{fontSize: 52, fontWeight: 600, color: C.cyan}}>Preview</div>
            <div style={{fontSize: 72, fontWeight: 700, color: C.text, marginTop: 24, lineHeight: 1.12}}>30 second cut</div>
            <div style={{fontSize: 52, color: C.muted, marginTop: 28, lineHeight: 1.25}}>Ready for every feed</div>
          </div>
        </div>
      </div>
    </Stage>
  );
};

// 21. kinetic-statement (each line rises whole: no mask edge crosses the text)
export const RecipeKineticStatement: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lines = ['Built for the phone screen', 'where your launch lives'];
  return (
    <Stage>
      <div style={{...card, position: 'absolute', left: 120, right: 120, top: 120, bottom: 120, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 72px'}}>
        {lines.map((line, i) => {
          const p = ramp(t, i * 0.22, 0.55 + i * 0.22, expoOut);
          return (
            <div key={line} style={{fontSize: 124, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.12, color: i === 1 ? C.muted : C.text, textAlign: 'center', opacity: p, transform: `translate3d(0, ${((1 - p) * 48).toFixed(2)}px, 0)`}}>
              {line}
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 22. feature-bento-grid
export const RecipeFeatureBentoGrid: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cells = [
    ['Auto captions', 'In 30 languages', C.text],
    ['Brand kit', 'Your fonts and colors', C.cyan],
    ['Smart cuts', 'Paced to your music', C.pink],
    ['One-click export', 'Sized for every feed', C.green],
  ];
  return (
    <Stage>
      <CaptionBar t={t} text="Everything in one place" />
      <div style={{position: 'absolute', left: 110, right: 110, top: 200, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30}}>
        {cells.map(([h, sub, col], i) => {
          const p = ramp(t, i * 0.1, 0.5 + i * 0.1, outCubic);
          return (
            <div key={h} style={{...card, height: 360, padding: '48px 56px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', opacity: p, transform: `translate3d(0, ${((1 - p) * 22).toFixed(2)}px, 0)`}}>
              <div style={{fontSize: 76, fontWeight: 700, color: col, letterSpacing: '-0.02em'}}>{h}</div>
              <div style={{fontSize: 56, color: C.muted}}>{sub}</div>
            </div>
          );
        })}
      </div>
    </Stage>
  );
};

// 23. timeline-milestone (Locked plate!)
export const RecipeTimelineMilestone: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const p = ramp(t, 0.1, 1.15, expoOut);
  const steps = [
    ['01', 'Script'],
    ['02', 'Build'],
    ['03', 'Review'],
    ['04', 'Ship'],
  ];
  return (
    <Stage>
      <CaptionBar t={t} text="Four steps to launch day" />
      <div style={{...card, position: 'absolute', left: 130, top: 230, width: 1660, height: 680, padding: '80px 80px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{position: 'relative', height: 12, background: 'rgba(17,17,17,0.10)', borderRadius: 999}}>
          <div style={{height: 12, width: `${(p * 100).toFixed(2)}%`, background: C.accent, borderRadius: 999}} />
        </div>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 28, marginTop: 64}}>
          {steps.map(([n, lbl], i) => {
            const on = p >= i / 3.4;
            return (
              <div key={n} style={{opacity: on ? 1 : 0.45}}>
                <div style={{fontSize: 56, fontWeight: 700, color: C.muted}}>{n}</div>
                <div style={{fontSize: 80, fontWeight: 700, color: C.text, marginTop: 12}}>{lbl}</div>
              </div>
            );
          })}
        </div>
      </div>
    </Stage>
  );
};

// 24. voice-waveform-prompt
export const RecipeVoiceWaveformPrompt: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const bars = [26, 52, 86, 118, 92, 64, 108, 124, 78, 48, 30];
  return (
    <Stage>
      <CaptionBar t={t} text="Say it, and the draft appears" />
      <div style={{...card, position: 'absolute', left: 160, top: 200, width: 1600, height: 490, padding: '56px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
        <div style={{fontSize: 52, color: C.muted, fontWeight: 600}}>Voice prompt</div>
        <div style={{fontSize: 80, fontWeight: 600, color: C.text, marginTop: 20, lineHeight: 1.15}}>Make a 30 second video for our spring launch</div>
      </div>
      <div style={{...card, position: 'absolute', left: 500, top: 730, width: 920, height: 230, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 26}}>
        {bars.map((baseH, i) => {
          const h = Math.round(baseH * (0.55 + 0.45 * Math.abs(Math.sin(t * 7 + i * 0.7))));
          return <div key={i} style={{width: 20, height: h, borderRadius: 999, background: i % 2 === 0 ? C.text : C.cyan}} />;
        })}
      </div>
    </Stage>
  );
};
