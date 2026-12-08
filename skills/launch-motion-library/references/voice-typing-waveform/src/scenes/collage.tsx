import { AbsoluteFill } from "remotion";

import { EXPO_OUT } from "../easing";
import { SERIF } from "../fonts";
import { mix, progress, tween } from "../motion";
import { CHAT, RIBBON } from "../timeline";
import { pillAt } from "./hud";

export const LAVENDER = "#c3b3e6";
const PINK = "#eba6df";
const RED = "#b5432f";
const YELLOW = "#d8c35f";
const INK = "#2e2e30";

/** Paper grain, multiplied over a fill so a flat colour reads as a printed sheet. */
function PaperFilters() {
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.16" />
          </feComponentTransfer>
          <feBlend in2="SourceGraphic" mode="multiply" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <filter id="torn" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="2" />
          <feDisplacementMap in="SourceGraphic" scale="22" />
        </filter>
        <filter id="pulp" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.4" numOctaves="3" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 1.6 -0.35" />
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in2="SourceGraphic" mode="multiply" />
        </filter>
        <filter id="brush" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.12" numOctaves="3" seed="5" />
          <feDisplacementMap in="SourceGraphic" scale="26" />
        </filter>
      </defs>
    </svg>
  );
}

/** A strip from the apex out to the far right, between two angles, in degrees below the horizontal. */
function strip(apexX: number, apexY: number, from: number, to: number) {
  const far = 2800;
  const y = (angle: number) => apexY + Math.tan((Math.max(-86, Math.min(86, angle)) * Math.PI) / 180) * (far - apexX);
  return `M ${apexX} ${apexY} L ${far} ${y(from)} L ${far} ${y(to)} Z`;
}

/** The pink strip that shoots out of the pill, then the fan of paper strips that opens into the lavender sheet. */
function Ribbon({ t }: { t: number }) {
  if (t < RIBBON.shoot || t > RIBBON.full + 0.1) return null;
  const pill = pillAt(t);
  const pillRight = pill.x + pill.width / 2 - 10;
  const shoot = progress(t, RIBBON.shoot, 0.16, EXPO_OUT);
  const fan = progress(t, RIBBON.fan, RIBBON.full - RIBBON.fan, (p) => p);
  const apexX = mix(pillRight, -900, Math.pow(fan, 2.4));
  const apexY = pill.y + 4;
  const open = mix(0.4, 88, Math.pow(fan, 2.6));
  /** The outer strips only open once the fan has run past the card. */
  const late = Math.pow(fan, 3);
  const length = shoot * (2000 - pillRight);
  const thickness = mix(10, 24, shoot);

  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {fan <= 0.001 ? (
        <g filter="url(#torn)">
          <path
            d={`M ${pillRight - 40} ${apexY} q 30 -10 70 -6 L ${pillRight + 60} ${apexY + 6} Z`}
            fill={INK}
            opacity={shoot}
          />
          <rect x={pillRight + 20} y={apexY - thickness / 2} width={length} height={thickness} fill={PINK} />
          <rect x={pillRight + 20} y={apexY - 2} width={length * 0.9} height={3} fill={RED} opacity={0.5} />
        </g>
      ) : (
        <g filter="url(#torn)">
          <path
            d={strip(apexX, apexY, -open * 0.62 - 14 * late, -open * 0.6 - 26 * late)}
            fill={YELLOW}
            filter="url(#grain)"
          />
          <path d={strip(apexX, apexY, -open * 0.6 - 1, -open * 0.98 - 10 * late)} fill={PINK} filter="url(#grain)" />
          <path d={strip(apexX, apexY, -open * 0.62, open * 0.7)} fill={LAVENDER} filter="url(#grain)" />
          <path d={strip(apexX, apexY, open * 0.62, open * 0.9 + 8 * late)} fill={RED} filter="url(#pulp)" />
          <path d={strip(apexX, apexY, open * 0.9, open * 1.05 + 10 * late)} fill={PINK} filter="url(#grain)" />
          <path
            d={strip(apexX, apexY, -open * 1.02 - 26 * fan, -open * 1.06 - 28 * fan)}
            fill={INK}
            opacity={0.9 * Math.min(1, Math.max(0, fan * 3 - 1.2))}
          />
        </g>
      )}
    </svg>
  );
}

/** The lavender sheet the chat card sits on: ruled lines, a brush stroke, pen marks and a column of type. */
function Sheet({ opacity, wipe }: { opacity: number; wipe: number }) {
  if (opacity <= 0 || wipe >= 1) return null;
  const rules = Array.from({ length: 18 }, (_, index) => 24 + index * 62);
  return (
    <AbsoluteFill style={{ opacity, clipPath: `inset(0 ${wipe * 100}% 0 0)` }}>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <rect width={1920} height={1080} fill={LAVENDER} filter="url(#grain)" />
        {rules.map((y) => (
          <line key={y} x1={0} x2={1560} y1={y} y2={y} stroke="#a897d0" strokeWidth={2} opacity={0.75} />
        ))}
        <g filter="url(#brush)">
          <path
            d="M -120 110 C 120 140 330 220 520 360"
            stroke={INK}
            strokeWidth={128}
            fill="none"
            strokeLinecap="round"
          />
          <path d="M -60 -20 C 30 10 60 20 90 60" stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" />
        </g>
        <g stroke="#6c5c96" strokeWidth={2.4} fill="none" opacity={0.7} strokeLinecap="round">
          <path d="M 1360 1090 L 2000 520" />
          <path d="M 1210 1090 L 1980 380" />
          <path d="M 1520 640 L 1990 930" />
          <path d="M 1470 700 C 1600 760 1760 820 2000 860" />
          <path d="M 1330 330 C 1325 290 1350 240 1360 300 C 1370 350 1520 330 1700 300 L 1990 230" />
          <path d="M 1640 1090 L 1985 760" />
        </g>
        <text
          x={1888}
          y={180}
          fontFamily={SERIF}
          fontSize={24}
          fill="#3b3350"
          transform="rotate(90 1888 180)"
        >
          kept every note in the margin.
        </text>
        <text
          x={1888}
          y={760}
          fontFamily={SERIF}
          fontSize={24}
          fill="#3b3350"
          transform="rotate(90 1888 760)"
        >
          and so on. It's always
        </text>
      </svg>
    </AbsoluteFill>
  );
}

export function Collage({ t }: { t: number }) {
  if (t < RIBBON.shoot || t > CHAT.paperOut[1] + 0.05) return <PaperFilters />;
  const sheet = tween(t, [RIBBON.full - 0.25, RIBBON.full], 0, 1) * tween(t, CHAT.paperOut, 1, 0.22);
  const wipe = tween(t, [CHAT.paperOut[1] - 0.15, CHAT.paperOut[1] + 0.05], 0, 1);
  return (
    <AbsoluteFill>
      <PaperFilters />
      <Sheet opacity={sheet} wipe={wipe} />
      <Ribbon t={t} />
    </AbsoluteFill>
  );
}
