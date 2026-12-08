import type { ReactNode } from "react";

/** Plain white geometric glyphs on a 48-unit box. */
const GLYPHS: readonly ReactNode[] = [
  <circle key="circle" cx={24} cy={24} r={11} fill="#fff" />,
  <path key="triangle" d="M24 12 L36 34 H12 Z" fill="#fff" />,
  <rect key="square" x={14} y={14} width={20} height={20} rx={3} fill="#fff" />,
  <path key="plus" d="M21 12 h6 v9 h9 v6 h-9 v9 h-6 v-9 h-9 v-6 h9 Z" fill="#fff" />,
  <g key="bars" fill="#fff">
    <rect x={12} y={14} width={24} height={4} rx={2} />
    <rect x={12} y={22} width={24} height={4} rx={2} />
    <rect x={12} y={30} width={14} height={4} rx={2} />
  </g>,
  <path key="diamond" d="M24 11 L37 24 L24 37 L11 24 Z" fill="#fff" />,
  <circle key="ring" cx={24} cy={24} r={10} fill="none" stroke="#fff" strokeWidth={5} />,
  <path key="half" d="M12 28 a12 12 0 0 1 24 0 Z" fill="#fff" />,
  <g key="dots" fill="#fff">
    <circle cx={17} cy={17} r={4.5} />
    <circle cx={31} cy={17} r={4.5} />
    <circle cx={17} cy={31} r={4.5} />
    <circle cx={31} cy={31} r={4.5} />
  </g>,
  <path key="wave" d="M10 28 q7 -12 14 0 t14 0" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" />,
];

const COLOURS = [
  "#4f7cf2",
  "#1f1f1f",
  "#3fa36b",
  "#7a5cf0",
  "#2f8fd8",
  "#e0703a",
  "#d94b6a",
  "#8f6a3e",
  "#2bb3a8",
  "#e2b23a",
] as const;

/** A coloured rounded tile carrying a plain glyph: a neutral stand-in for an app icon. */
function Tile({ index, size }: { index: number; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <rect width={48} height={48} rx={11} fill={COLOURS[index % COLOURS.length]} />
      {GLYPHS[index % GLYPHS.length]}
    </svg>
  );
}

export const TILE_COUNT = GLYPHS.length;

export const appTile = (index: number, size: number) => <Tile index={index} size={size} />;

/** The assistant's badge above the chat card's greeting. */
export function AssistantBadge({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <rect x={4} y={4} width={40} height={40} rx={12} fill="#7c8be0" />
      <circle cx={24} cy={24} r={8} fill="none" stroke="#fff" strokeWidth={4} />
      <circle cx={34} cy={14} r={3} fill="#fff" />
    </svg>
  );
}
