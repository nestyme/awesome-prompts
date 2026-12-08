// Approved Default Ending Reference: ending-logo-part-dock (v5)
// Neutral two-line wordmark ("PULSE / CRAFT") with a dockable rounded bar.
// Mechanics:
//  1. Stage pulls back 1.08 -> 1.00 over 1.0 s (inOutSine) while the part arrives.
//  2. Isolated part arrives in the center: scale 0.7 -> 1.0 + opacity over 0.5 s (outCubic), NO overshoot, NO rotation.
//  3. Part slides to its exact docked coordinate in the full logo over 0.5 s (inOutCubic), integer-snapped at rest.
//  4. Rest of logo (wordmark) appears WHOLE around it (opacity + 4 px blur + 6 px rise, 0.5 s outCubic).
//  5. Closing line (+0.5 s) and URL (+0.1 s) enter whole with the same line reveal.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Composition, continueRender, delayRender, useCurrentFrame} from 'remotion';
import {Box, SplitLogo, splitLogo, splitLogoByIndex} from './split';

export const FPS = 30;
export const DURATION = 3.5;

const clamp = (v: number, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const outCubic = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
const inOutCubic = (x: number) => {
  const c = clamp(x);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
};
const inOutSine = (x: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
const ramp = (t: number, a: number, b: number, ease: (x: number) => number) => ease(clamp((t - a) / Math.max(0.001, b - a)));

// Neutral two-line wordmark with a dockable rounded pill bar (zero real brand identity)
export const NEUTRAL_DEMO_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 48">
  <text x="4" y="18" fill="#F0F0FA" font-family="Inter, sans-serif" font-weight="700" font-size="19" letter-spacing="1.8">PULSE</text>
  <rect x="86" y="4" width="38" height="14" rx="7" fill="none" stroke="#F0F0FA" stroke-width="2.6"/>
  <text x="4" y="41" fill="#F0F0FA" font-family="Inter, sans-serif" font-weight="700" font-size="19" letter-spacing="1.8">CRAFT</text>
  <rect x="86" y="27" width="84" height="14" rx="7" fill="none" stroke="#FFFFFF" stroke-width="2.8"/>
</svg>`;

export type LogoDockProps = {
  svgText?: string;
  /** Optional explicit shape indices for the docking part; auto-suggested if omitted */
  markIndices?: number[];
  closingLine?: string;
  urlText?: string;
  scaleFactor?: number;
  accentColor?: string;
};

function PartSvg({markup, box, defs, scale, pad}: {markup: string; box: Box; defs: string; scale: number; pad: number}) {
  const vb = [box.x - pad, box.y - pad, box.w + pad * 2, box.h + pad * 2];
  return (
    <svg
      viewBox={vb.join(' ')}
      width={Math.round(vb[2] * scale)}
      height={Math.round(vb[3] * scale)}
      style={{display: 'block', overflow: 'visible'}}
      dangerouslySetInnerHTML={{__html: defs + markup}}
    />
  );
}

export const LogoPartDockScene: React.FC<LogoDockProps & {t?: number}> = ({
  svgText = NEUTRAL_DEMO_LOGO_SVG,
  markIndices = [3],
  closingLine = 'Build launch films that hold attention',
  urlText = 'studio.example',
  scaleFactor = 5.2,
  accentColor = '#FFFFFF',
  t: tProp,
}) => {
  const frame = useCurrentFrame();
  const t = tProp ?? frame / FPS;
  const [handle] = useState(() => delayRender('split-logo-dock'));
  const [split, setSplit] = useState<SplitLogo | null>(null);

  useEffect(() => {
    try {
      const s = markIndices && markIndices.length > 0 ? splitLogoByIndex(svgText, markIndices) : splitLogo(svgText);
      setSplit(s);
    } finally {
      continueRender(handle);
    }
  }, [handle, svgText, markIndices]);

  // Normalized timing matching approved ending cues (relative to scene start t=0):
  // barPop: 0.0 -> 0.5, barSlide: 0.35 -> 0.85, nameOpen: 0.85 -> 1.35, closing: 1.35, url: 1.45, zoom pull-back: 0.0 -> 1.0
  const zoom = 1.08 - 0.08 * inOutSine(clamp(t / 1.0));
  const closingP = ramp(t, 1.35, 1.85, outCubic);
  const urlP = ramp(t, 1.45, 1.95, outCubic);
  const PAD = 4;
  const CY = 420;

  let lockupNode: React.ReactNode = null;
  if (split) {
    if (!split.canSplit) {
      // Whole-logo fallback when SVG cannot be split
      const open = ramp(t, 0.25, 0.85, outCubic);
      const blur = (1 - open) * 4;
      lockupNode = (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: CY,
            transform: `translate(-50%, -50%) translate3d(0, ${((1 - open) * 8).toFixed(2)}px, 0)`,
            opacity: open,
            filter: blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : 'none',
          }}
        >
          <PartSvg markup={split.mark.markup} box={split.mark.box} defs={split.defs} scale={scaleFactor} pad={PAD} />
        </div>
      );
    } else {
      const {mark, wordmark} = split;
      const all = {
        x: Math.min(mark.box.x, wordmark.box.x),
        y: Math.min(mark.box.y, wordmark.box.y),
        r: Math.max(mark.box.x + mark.box.w, wordmark.box.x + wordmark.box.w),
        b: Math.max(mark.box.y + mark.box.h, wordmark.box.y + wordmark.box.h),
      };
      const left = 960 - ((all.r - all.x) * scaleFactor) / 2;
      const top = CY - ((all.b - all.y) * scaleFactor) / 2;
      const place = (b: Box) => ({
        x: Math.round(left + (b.x - all.x - PAD) * scaleFactor),
        y: Math.round(top + (b.y - all.y - PAD) * scaleFactor),
      });
      const mPos = place(mark.box);
      const wPos = place(wordmark.box);
      const mW = (mark.box.w + PAD * 2) * scaleFactor;
      const mH = (mark.box.h + PAD * 2) * scaleFactor;

      const pop = ramp(t, 0.0, 0.5, outCubic);
      const slide = ramp(t, 0.35, 0.85, inOutCubic);
      const rawMx = mPos.x + (960 - mW / 2 - mPos.x) * (1 - slide);
      const rawMy = mPos.y + (CY - mH / 2 - mPos.y) * (1 - slide);
      const mx = slide >= 1 ? mPos.x : rawMx;
      const my = slide >= 1 ? mPos.y : rawMy;

      const open = ramp(t, 0.85, 1.35, outCubic);
      const wBlur = (1 - open) * 4;

      lockupNode = (
        <>
          <div
            style={{
              position: 'absolute',
              left: wPos.x,
              top: wPos.y,
              opacity: open,
              transform: `translate3d(0, ${((1 - open) * 6).toFixed(3)}px, 0)`,
              filter: wBlur > 0.01 ? `blur(${wBlur.toFixed(3)}px)` : 'none',
            }}
          >
            <PartSvg markup={wordmark.markup} box={wordmark.box} defs={split.defs} scale={scaleFactor} pad={PAD} />
          </div>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              transformOrigin: `${(mW / 2).toFixed(2)}px ${(mH / 2).toFixed(2)}px`,
              transform: `translate(${mx.toFixed(3)}px, ${my.toFixed(3)}px) scale(${(0.7 + 0.3 * pop).toFixed(5)})`,
              opacity: clamp(pop * 3),
            }}
          >
            <PartSvg markup={mark.markup} box={mark.box} defs={split.defs} scale={scaleFactor} pad={PAD} />
          </div>
        </>
      );
    }
  }

  return (
    <AbsoluteFill style={{background: '#000000', fontFamily: 'Inter, system-ui, sans-serif'}}>
      <AbsoluteFill style={{transform: `scale(${zoom.toFixed(5)})`, transformOrigin: '960px 540px'}}>
        {lockupNode}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 635, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: '#F0F0FA',
            opacity: closingP,
            transform: `translate3d(0, ${((1 - closingP) * 6).toFixed(2)}px, 0)`,
            filter: closingP < 0.995 ? `blur(${((1 - closingP) * 4).toFixed(2)}px)` : 'none',
            padding: '8px 24px',
          }}
        >
          {closingLine}
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 750, display: 'flex', justifyContent: 'center'}}>
        <div
          style={{
            fontSize: 48,
            fontWeight: 600,
            color: accentColor,
            opacity: urlP,
            transform: `translate3d(0, ${((1 - urlP) * 6).toFixed(2)}px, 0)`,
            filter: urlP < 0.995 ? `blur(${((1 - urlP) * 4).toFixed(2)}px)` : 'none',
            padding: '8px 24px',
          }}
        >
          {urlText}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="LogoLockupSplit" component={LogoPartDockScene} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
);
