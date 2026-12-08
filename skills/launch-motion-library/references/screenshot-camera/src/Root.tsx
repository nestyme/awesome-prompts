import React from 'react';
import {AbsoluteFill, Composition, Img, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {CUE, DURATION, FPS, clamp, inOutCubic, inOutSine, outCubic, ramp} from './clock';
import {Rect, Size, View, blendView, cameraOf, clampView, computeCrop, driftView} from './crop';
import {CAPTURE, FOCUS, SHOT, screenshotUrl} from './screenshot';

const {fontFamily} = loadFont('normal', {weights: ['500', '600'], subsets: ['latin']});

// The fixed window. The viewport is the part below the title bar that shows the screenshot.
const WIN = {x: 200, y: 90, w: 1520, h: 900, bar: 44, radius: 20};
const VP: Size = {w: WIN.w, h: WIN.h - WIN.bar};
const MAX = CAPTURE * 0.95; // leave room for the 3% drift so a hold never passes the capture scale

const WIDE = clampView({cx: SHOT.w / 2, cy: SHOT.h / 2, w: 1e6}, SHOT, VP);
const crops = {
  chart: computeCrop(FOCUS.chart, SHOT, VP, {maxScale: MAX}),
  row: computeCrop(FOCUS.row, SHOT, VP, {maxScale: MAX}),
  kpi: computeCrop(FOCUS.kpi, SHOT, VP, {maxScale: MAX}),
};

type Seg = {a: number; b: number; from: View; to: View; ease: (x: number) => number};
const d = (v: View, amount: number) => driftView(v, 1, amount);
// Moves use inOutCubic, drifts use inOutSine. Both start and end at zero speed,
// so a drift hands over to the next move without a hitch.
const SEGS: Seg[] = [
  {a: 0, b: CUE.toChart[0], from: WIDE, to: d(WIDE, 0.02), ease: inOutSine},
  {a: CUE.toChart[0], b: CUE.toChart[1], from: d(WIDE, 0.02), to: crops.chart.view, ease: inOutCubic},
  {a: CUE.toChart[1], b: CUE.toRow[0], from: crops.chart.view, to: d(crops.chart.view, 0.03), ease: inOutSine},
  {a: CUE.toRow[0], b: CUE.toRow[1], from: d(crops.chart.view, 0.03), to: crops.row.view, ease: inOutCubic},
  {a: CUE.toRow[1], b: CUE.toKpi[0], from: crops.row.view, to: d(crops.row.view, 0.03), ease: inOutSine},
  {a: CUE.toKpi[0], b: CUE.toKpi[1], from: d(crops.row.view, 0.03), to: crops.kpi.view, ease: inOutCubic},
  {a: CUE.toWide[0], b: CUE.toWide[1], from: crops.kpi.view, to: WIDE, ease: inOutCubic},
  {a: CUE.toWide[1], b: DURATION, from: WIDE, to: d(WIDE, 0.015), ease: outCubic},
];

export function viewAt(t: number): View {
  const s = SEGS.find((g) => t < g.b) ?? SEGS[SEGS.length - 1];
  return blendView(s.from, s.to, s.ease(clamp((t - s.a) / (s.b - s.a))), SHOT, VP);
}

const toScreen = (r: Rect, v: View): Rect => {
  const c = cameraOf(v, VP);
  return {x: r.x * c.scale + c.x, y: r.y * c.scale + c.y, w: r.w * c.scale, h: r.h * c.scale};
};

// Highlight ring around the current focus, drawn in screen space so its line width never scales.
function Ring({t, rect, on, off}: {t: number; rect: Rect; on: number; off: number}) {
  const o = ramp(t, on, on + 0.3, outCubic) * (1 - ramp(t, off, off + 0.25));
  if (o <= 0) return null;
  const pad = 10;
  return (
    <div style={{position: 'absolute', left: rect.x - pad, top: rect.y - pad, width: rect.w + pad * 2, height: rect.h + pad * 2,
      borderRadius: 18, border: '3px solid #2f6bff', opacity: o, boxShadow: '0 0 0 6px rgba(47,107,255,0.12)'}} />
  );
}

function Cursor({t, v}: {t: number; v: View}) {
  // The cursor lives on the screenshot (image coordinates), so it zooms and pans with the screen.
  const p = ramp(t, 2.6, 3.5, inOutCubic);
  const from = {x: 1180, y: 600};
  const to = {x: 322, y: 856};
  const bend = Math.sin(Math.PI * p) * 60;
  const img = {x: from.x + (to.x - from.x) * p, y: from.y + (to.y - from.y) * p - bend};
  const c = cameraOf(v, VP);
  const press = t > CUE.click ? 1 - 0.15 * Math.sin(Math.PI * clamp((t - CUE.click) / 0.2)) : 1;
  const ripple = clamp((t - CUE.click) / 0.5);
  const show = ramp(t, 2.4, 2.7) * (1 - ramp(t, 4.4, 4.7));
  if (show <= 0) return null;
  const x = img.x * c.scale + c.x;
  const y = img.y * c.scale + c.y;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${x}px, ${y}px)`, opacity: show}}>
      {ripple > 0 && ripple < 1 ? (
        <div style={{position: 'absolute', left: -28, top: -28, width: 56, height: 56, borderRadius: 28,
          border: '2px solid #2f6bff', transform: `scale(${0.4 + ripple})`, opacity: 1 - ripple}} />
      ) : null}
      <svg width={30} height={34} viewBox="0 0 30 34" style={{transform: `scale(${press})`, transformOrigin: '0 0', display: 'block'}}>
        <path d="M2 2 L2 27 L9 21 L14 32 L19 30 L14 19 L24 19 Z" fill="#111318" stroke="#fff" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Window({t, debug}: {t: number; debug: boolean}) {
  const v = viewAt(t);
  const cam = cameraOf(v, VP);
  const enter = ramp(t, CUE.windowIn[0], CUE.windowIn[1], outCubic);
  const ringFor = (r: Rect) => toScreen(r, v);
  return (
    <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, borderRadius: WIN.radius,
      overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px rgba(15,20,30,0.18), 0 0 0 1px rgba(15,20,30,0.08)',
      opacity: enter, transform: `translateY(${Math.round((1 - enter) * 40)}px) scale(${0.97 + 0.03 * enter})`}}>
      <div style={{height: WIN.bar, display: 'flex', alignItems: 'center', gap: 8, padding: '0 18px', borderBottom: '1px solid #e8eaee', background: '#fbfbfc'}}>
        {[0, 1, 2].map((i) => <div key={i} style={{width: 12, height: 12, borderRadius: 6, background: '#d5d8de'}} />)}
        <div style={{flex: 1, textAlign: 'center', fontFamily, fontWeight: 500, fontSize: 15, color: '#6b7280', marginRight: 52}}>Overview</div>
      </div>
      {/* The viewport clips the screenshot. Nothing outside the screenshot can ever show: clampView keeps it covered. */}
      <div style={{position: 'relative', width: VP.w, height: VP.h, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: SHOT.w, height: SHOT.h, transformOrigin: '0 0',
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.scale})`, willChange: 'transform'}}>
          <Img src={screenshotUrl()} style={{width: SHOT.w, height: SHOT.h, display: 'block'}} />
        </div>
        <Ring t={t} rect={ringFor(FOCUS.chart)} on={CUE.toChart[1] - 0.2} off={CUE.toRow[0] + 0.1} />
        <Ring t={t} rect={ringFor(FOCUS.row)} on={CUE.toRow[1] - 0.2} off={CUE.toKpi[0] + 0.1} />
        <Ring t={t} rect={ringFor(FOCUS.kpi)} on={CUE.toKpi[1] - 0.2} off={CUE.toWide[0] + 0.2} />
        <Cursor t={t} v={v} />
        {debug ? <Debug t={t} v={v} /> : null}
      </div>
    </div>
  );
}

function Debug({t, v}: {t: number; v: View}) {
  const m = 0.06;
  const scale = VP.w / v.w;
  return (
    <>
      <div style={{position: 'absolute', left: VP.w * m, top: VP.h * m, width: VP.w * (1 - 2 * m), height: VP.h * (1 - 2 * m), border: '2px dashed #e11d48'}} />
      {Object.values(FOCUS).map((r, i) => {
        const s = toScreen(r, v);
        return <div key={i} style={{position: 'absolute', left: s.x, top: s.y, width: s.w, height: s.h, outline: '2px solid #f59e0b'}} />;
      })}
      <div style={{position: 'absolute', left: 16, bottom: 16, fontFamily, fontSize: 22, fontWeight: 600, color: '#fff', background: '#111318', padding: '6px 12px', borderRadius: 8}}>
        t {t.toFixed(2)} s, scale {scale.toFixed(3)} (max {CAPTURE}), fits: chart {String(crops.chart.fits)}, row {String(crops.row.fits)}, kpi {String(crops.kpi.fits)}
      </div>
    </>
  );
}

function Film({debug = false}: {debug?: boolean}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #e8ecf2 0%, #dde3ec 100%)'}}>
      <Window t={t} debug={debug} />
    </AbsoluteFill>
  );
}

export const Root = () => (
  <>
    <Composition id="Film" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} defaultProps={{debug: false}} />
    <Composition id="Debug" component={Film} width={1920} height={1080} fps={FPS} durationInFrames={DURATION * FPS} defaultProps={{debug: true}} />
  </>
);
