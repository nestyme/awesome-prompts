import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";

import { SERIF, SERIF_WIDEN } from "../fonts";
import { noise } from "../motion";

import { COMING_SOON, LINE, NOTES, PHONE, TENT } from "../timeline";

export const PAPER = "#e8e9e2";

type Scrap = { image: PaperName; x: number; y: number; width: number; height: number; rotate?: number };
type Cue<T> = readonly [number, T];

/**
 * The collage is stop motion: each layer holds a layout, then swaps it on a beat or a camera move. The
 * cue seconds come from frame-by-frame edge changes of the original, so the swaps feel hand-placed.
 */
const LEFT: readonly Cue<Scrap[]>[] = [
  [0, [{ image: "leaf", x: -4, y: 600, width: 74, height: 240 }]],
  [0.75, [{ image: "film", x: -6, y: 603, width: 76, height: 240 }]],
  [1.57, [{ image: "ochre", x: -10, y: 610, width: 80, height: 230 }]],
  [2.55, [{ image: "burst", x: -8, y: 600, width: 100, height: 230 }]],
  [2.95, [{ image: "burst", x: -12, y: 590, width: 108, height: 236 }]],
  [3.63, [{ image: "lime", x: -10, y: 600, width: 70, height: 240 }]],
  [4.3, []],
  [5.8, [{ image: "burst", x: -6, y: 592, width: 102, height: 230 }]],
  [7.27, [{ image: "leaf", x: -8, y: 596, width: 92, height: 232 }]],
  [PHONE.move[0], [{ image: "leaf", x: -4, y: 588, width: 104, height: 212 }]],
  [
    TENT.move[0],
    [
      { image: "burst", x: 292, y: 755, width: 183, height: 160 },
      { image: "ochre", x: 475, y: 755, width: 195, height: 160 },
    ],
  ],
];

const RIGHT: readonly Cue<Scrap[]>[] = [
  [
    0,
    [
      { image: "red", x: 655, y: 28, width: 80, height: 248 },
      { image: "mustard", x: 655, y: 276, width: 80, height: 143 },
    ],
  ],
  [
    1.25,
    [
      { image: "pink", x: 640, y: 40, width: 90, height: 230 },
      { image: "orange", x: 640, y: 270, width: 90, height: 150 },
    ],
  ],
  [
    2.93,
    [
      { image: "leaf", x: 637, y: 50, width: 90, height: 186 },
      { image: "grey", x: 640, y: 236, width: 90, height: 180 },
    ],
  ],
  [
    4.02,
    [
      { image: "grey", x: 638, y: 30, width: 92, height: 190 },
      { image: "lime", x: 638, y: 220, width: 92, height: 196 },
    ],
  ],
  [
    4.45,
    [
      { image: "orange", x: 598, y: -10, width: 130, height: 196 },
      { image: "mustard", x: 598, y: 186, width: 130, height: 216 },
    ],
  ],
  [
    5.55,
    [
      { image: "grey", x: 625, y: -10, width: 100, height: 170 },
      { image: "orange", x: 625, y: 160, width: 100, height: 250 },
    ],
  ],
  [
    5.8,
    [
      { image: "khaki", x: 638, y: 52, width: 90, height: 134 },
      { image: "pink", x: 638, y: 186, width: 90, height: 76 },
      { image: "orange", x: 638, y: 262, width: 90, height: 158 },
    ],
  ],
  [
    7.48,
    [
      { image: "magenta", x: 630, y: 40, width: 95, height: 210 },
      { image: "mustard", x: 630, y: 250, width: 95, height: 170 },
    ],
  ],
  [
    PHONE.move[0],
    [
      { image: "red", x: 623, y: 72, width: 100, height: 224 },
      { image: "mustard", x: 623, y: 296, width: 100, height: 126 },
    ],
  ],
  [TENT.move[0], [{ image: "mustard", x: 405, y: -10, width: 190, height: 138 }]],
];

/** Pencil marks, drawn as two passes of graphite on a 300 by 180 box. */
const SCRIBBLES = {
  n: "M 8 120 C 40 105 90 70 120 60 L 70 112 C 120 90 190 60 230 44",
  strokes: "M 10 110 C 90 80 200 52 296 36 M 120 98 C 170 80 230 60 288 45",
  cross: "M 100 170 C 150 120 230 70 296 38 M 186 0 C 160 50 130 100 104 136",
  loop: "M 12 104 C 110 72 230 40 286 44 C 300 52 250 66 160 82 C 90 94 40 104 24 100",
  zed: "M 4 88 C 80 70 200 64 270 76 C 200 80 120 90 70 98 C 150 104 240 112 312 114",
} as const;
type ScribbleName = keyof typeof SCRIBBLES;
type Scribble = { name: ScribbleName; x: number; y: number; scale?: number; rotate?: number };

const PENCIL: readonly Cue<Scribble | null>[] = [
  [0, { name: "n", x: 10, y: -20 }],
  [1.73, { name: "strokes", x: 6, y: -2 }],
  [3.0, { name: "cross", x: 0, y: 0 }],
  [4.0, { name: "loop", x: 4, y: 0 }],
  [4.45, null],
  [5.52, { name: "strokes", x: -60, y: -50 }],
  [5.98, { name: "zed", x: -4, y: 4 }],
  [7.25, { name: "cross", x: 10, y: -10 }],
  [PHONE.move[0], { name: "strokes", x: 20, y: 30, scale: 0.9 }],
  [TENT.move[0], { name: "cross", x: 20, y: 560, scale: 0.75, rotate: 180 }],
];

const DASHES = {
  hook: "M 20 120 C 60 60 120 20 190 22 C 230 24 250 40 262 52",
  wave: "M 10 40 C 20 90 50 110 80 90 C 120 60 150 20 200 30 C 240 40 252 80 254 110",
  rise: "M 10 100 C 40 110 80 100 100 70 C 110 50 118 30 120 10",
  swoop: "M 10 130 C 30 80 90 40 160 30 C 210 24 250 30 262 44",
  curl: "M 10 20 C 30 60 60 70 90 50 C 120 30 150 10 190 30 C 220 46 240 70 250 90",
} as const;
type DashName = keyof typeof DASHES;
type Dash = { name: DashName; x: number; y: number };

const DASHED: readonly Cue<Dash | null>[] = [
  [0, { name: "hook", x: 440, y: 790 }],
  [2.95, { name: "wave", x: 410, y: 720 }],
  [4.45, null],
  [5.52, { name: "rise", x: 540, y: 770 }],
  [7.27, { name: "wave", x: 420, y: 730 }],
  [PHONE.move[0], { name: "swoop", x: 410, y: 760 }],
  [TENT.move[0], { name: "curl", x: 80, y: 140 }],
];

function at<T>(cues: readonly Cue<T>[], t: number): T {
  let current = cues[0]![1];
  for (const [from, value] of cues) if (t >= from) current = value;
  return current;
}

/** Flat coloured paper with one simple motif, in place of photo scraps. */
const PAPERS = {
  red: { color: "#d4402f", motif: "hatch" },
  mustard: { color: "#d8a83c", motif: "blocks" },
  leaf: { color: "#2f5a2a", motif: "glow" },
  pink: { color: "#ef72ad", motif: "loop" },
  burst: { color: "#c7398f", motif: "rays" },
  ochre: { color: "#e2c56c", motif: "hatch" },
  film: { color: "#141414", motif: "holes" },
  grey: { color: "#9b9b96", motif: "glow" },
  orange: { color: "#e2532f", motif: "brush" },
  lime: { color: "#bcd44c", motif: "brush" },
  khaki: { color: "#a8966a", motif: "loop" },
  magenta: { color: "#d43c78", motif: "blocks" },
} as const;
type PaperName = keyof typeof PAPERS;

function Motif({ kind, width, height }: { kind: (typeof PAPERS)[PaperName]["motif"]; width: number; height: number }) {
  const ink = "rgba(20,20,18,0.78)";
  const shapes: Record<typeof kind, ReactNode> = {
    hatch: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
      <path key={i} d={`M ${-20 + i * 18} ${height} L ${40 + i * 18} 0`} stroke={ink} strokeWidth={1.2} opacity={0.55} />
    )),
    blocks: (
      <>
        <rect x={width * 0.12} y={height * 0.18} width={width * 0.32} height={height * 0.5} fill={ink} />
        <rect x={width * 0.52} y={height * 0.3} width={width * 0.36} height={height * 0.38} rx={width * 0.18} fill={ink} />
      </>
    ),
    glow: <ellipse cx={width * 0.6} cy={height * 0.45} rx={width * 0.5} ry={height * 0.3} fill="#e6f08a" opacity={0.55} />,
    loop: (
      <path
        d={`M ${width * 0.1} ${height * 0.6} C ${width * 0.9} ${height * 0.2}, ${width * 0.9} ${height * 0.8}, ${width * 0.3} ${height * 0.5} S ${width * 0.6} ${height * 0.2}, ${width * 0.9} ${height * 0.35}`}
        fill="none"
        stroke={ink}
        strokeWidth={2}
      />
    ),
    rays: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
      const a = (i / 10) * Math.PI * 2;
      const r = Math.max(width, height);
      const colors = ["#3a5bd9", "#f08a5d", "#f2c14e", "#7d2ad1"];
      return (
        <path
          key={i}
          d={`M ${width / 2} ${height / 2} L ${width / 2 + r * Math.cos(a)} ${height / 2 + r * Math.sin(a)} L ${width / 2 + r * Math.cos(a + 0.28)} ${height / 2 + r * Math.sin(a + 0.28)} Z`}
          fill={colors[i % colors.length]}
        />
      );
    }),
    holes: Array.from({ length: Math.ceil(height / 22) }, (_, i) => (
      <circle key={i} cx={width * 0.2} cy={10 + i * 22} r={4.5} fill="#f2f2ee" />
    )),
    brush: (
      <path
        d={`M ${width * 0.15} ${height * 0.85} C ${width * 0.4} ${height * 0.5}, ${width * 0.5} ${height * 0.4}, ${width * 0.85} ${height * 0.12}`}
        fill="none"
        stroke="rgba(30,60,20,0.75)"
        strokeWidth={width * 0.16}
        strokeLinecap="round"
      />
    ),
  };
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {shapes[kind]}
      <rect width={width} height={height} filter="url(#paper-fibre)" opacity={0.5} />
    </svg>
  );
}

/** A torn edge: a polygon whose points wander a few pixels, the same on every frame for the same scrap. */
function tornEdge(scrap: Scrap) {
  const seed = scrap.x * 0.37 + scrap.y * 0.11;
  const points: string[] = [];
  const steps = 10;
  const j = (i: number) => (noise(i * 1.7, seed) * 3).toFixed(1);
  for (let i = 0; i <= steps; i++) points.push(`${(i / steps) * 100}% ${j(i)}px`);
  for (let i = 0; i <= steps; i++) points.push(`calc(100% - ${j(i + 20)}px) ${(i / steps) * 100}%`);
  for (let i = steps; i >= 0; i--) points.push(`${(i / steps) * 100}% calc(100% - ${j(i + 40)}px)`);
  for (let i = steps; i >= 0; i--) points.push(`${j(i + 60)}px ${(i / steps) * 100}%`);
  return `polygon(${points.join(", ")})`;
}

function PaperScrap({ scrap }: { scrap: Scrap }) {
  const paper = PAPERS[scrap.image];
  return (
    <div
      style={{
        position: "absolute",
        left: scrap.x,
        top: scrap.y,
        width: scrap.width,
        height: scrap.height,
        overflow: "hidden",
        background: paper.color,
        clipPath: tornEdge(scrap),
        transform: scrap.rotate ? `rotate(${scrap.rotate}deg)` : undefined,
      }}
    >
      <Motif kind={paper.motif} width={scrap.width} height={scrap.height} />
    </div>
  );
}

function Pencil({ scribble }: { scribble: Scribble }) {
  const d = SCRIBBLES[scribble.name];
  return (
    <svg
      width={320}
      height={190}
      viewBox="0 0 320 190"
      style={{
        position: "absolute",
        left: scribble.x,
        top: scribble.y,
        overflow: "visible",
        transform: `scale(${scribble.scale ?? 1}) rotate(${scribble.rotate ?? 0}deg)`,
        transformOrigin: "left top",
      }}
    >
      <g filter="url(#graphite)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke="#3f3f3c" strokeWidth={4.2} opacity={0.85} />
        <path d={d} stroke="#6a6a66" strokeWidth={2} opacity={0.7} transform="translate(2 3)" />
      </g>
    </svg>
  );
}

function Dashed({ dash }: { dash: Dash }) {
  const d = DASHES[dash.name];
  const end = d.trim().split(" ").slice(-2).map(Number) as [number, number];
  return (
    <svg width={280} height={160} style={{ position: "absolute", left: dash.x, top: dash.y, overflow: "visible" }}>
      <path d={d} fill="none" stroke="#3b3b38" strokeWidth={3.6} strokeDasharray="9 11" strokeLinecap="round" />
      <g
        stroke="#3b3b38"
        strokeWidth={2.6}
        strokeLinecap="round"
        transform={`translate(${end[0]} ${end[1]}) rotate(12)`}
      >
        <path d="M -9 0 H 9 M 0 -11 V 11" />
      </g>
    </svg>
  );
}

/** Dotted rules every 82px, the faint grid the collage is pinned to. */
function DottedGrid({ shift }: { shift: number }) {
  return (
    <svg width={720} height={900} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="dots-h" width={6} height={82} patternUnits="userSpaceOnUse" x={shift} y={4 + shift}>
          <circle cx={3} cy={1} r={0.85} fill="#c3c4bd" />
        </pattern>
        <pattern id="dots-v" width={82} height={6} patternUnits="userSpaceOnUse" x={6 + shift} y={shift}>
          <circle cx={1} cy={3} r={0.85} fill="#c3c4bd" />
        </pattern>
        <radialGradient id="grid-fade" cx="50%" cy="52%" r="62%">
          <stop offset="0.25" stopColor="#fff" stopOpacity={0.25} />
          <stop offset="0.7" stopColor="#fff" stopOpacity={1} />
          <stop offset="1" stopColor="#fff" stopOpacity={0.6} />
        </radialGradient>
        <mask id="grid-mask">
          <rect width={720} height={900} fill="url(#grid-fade)" />
        </mask>
      </defs>
      <g mask="url(#grid-mask)">
        <rect width={720} height={900} fill="url(#dots-h)" />
        <rect width={720} height={900} fill="url(#dots-v)" />
      </g>
    </svg>
  );
}

export function PaperFilters() {
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id="graphite" x="-10%" y="-30%" width="120%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.25" numOctaves="2" seed="3" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.4" result="rough" />
          <feComponentTransfer in="grain" result="holes">
            <feFuncA type="discrete" tableValues="0 1 1 1 1" />
          </feComponentTransfer>
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
        <filter id="paper-fibre">
          <feTurbulence type="fractalNoise" baseFrequency="0.7 0.12" numOctaves="3" seed="9" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 -0.12" />
        </filter>
      </defs>
    </svg>
  );
}

/** Which collage is up: the open phone and the single phone have one, the line and the end card stand on bare paper. */
const shows = (t: number) => t < NOTES.out || (t >= LINE.out && t < TENT.out);

export function Collage({ t }: { t: number }) {
  if (!shows(t)) return <PaperFilters />;
  const left = at(LEFT, t);
  const right = at(RIGHT, t);
  const pencil = at(PENCIL, t);
  const dash = at(DASHED, t);
  const swaps = [...LEFT, ...RIGHT, ...PENCIL].filter(([from]) => from <= t).length;
  return (
    <AbsoluteFill>
      <PaperFilters />
      <DottedGrid shift={(swaps % 3) - 1} />
      {left.map((scrap) => (
        <PaperScrap key={`${scrap.image}-${scrap.x}`} scrap={scrap} />
      ))}
      {right.map((scrap) => (
        <PaperScrap key={`${scrap.image}-${scrap.y}`} scrap={scrap} />
      ))}
      {pencil ? <Pencil scribble={pencil} /> : null}
      {dash ? <Dashed dash={dash} /> : null}
    </AbsoluteFill>
  );
}

/** "Coming soon", over everything, while the open phone and the tent are up. */
export function ComingSoon({ t }: { t: number }) {
  const visible = COMING_SOON.some(([from, to]) => t >= from && t < to);
  if (!visible) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 542,
        top: 838,
        fontFamily: SERIF,
        fontSize: 19,
        color: "#1d1d1b",
        transform: `scaleX(${SERIF_WIDEN})`,
        transformOrigin: "left top",
        whiteSpace: "nowrap",
      }}
    >
      Coming soon
    </div>
  );
}
