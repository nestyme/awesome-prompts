/**
 * A neutral mark: a dot at the centre, then a rounded square drawn around it with
 * `strokeDashoffset`, so the mark grows from its centre outwards. The ink edge is roughened with
 * turbulence so it reads as a brush rather than a vector stroke.
 */
const STROKE = 23;
const SQUARE = { inset: 34, radius: 46 } as const;
/** The share of `drawn` the centre dot takes before the outline starts. */
const DOT_SHARE = 0.18;

/** A rounded square on the 200-unit box, starting at top centre and running clockwise. */
function outlinePath() {
  const a = SQUARE.inset;
  const b = 200 - SQUARE.inset;
  const r = SQUARE.radius;
  return [
    `M 100 ${a}`,
    `L ${b - r} ${a}`,
    `A ${r} ${r} 0 0 1 ${b} ${a + r}`,
    `L ${b} ${b - r}`,
    `A ${r} ${r} 0 0 1 ${b - r} ${b}`,
    `L ${a + r} ${b}`,
    `A ${r} ${r} 0 0 1 ${a} ${b - r}`,
    `L ${a} ${a + r}`,
    `A ${r} ${r} 0 0 1 ${a + r} ${a}`,
    "Z",
  ].join(" ");
}

const OUTLINE = outlinePath();

type MarkProps = {
  size: number;
  /** How much of the mark is drawn, from the centre out: 0 to 1. */
  drawn?: number;
  color?: string;
  /** Unique per instance, so two marks on one frame do not share a filter. */
  id: string;
};

export function Mark({ size, drawn = 1, color = "#1c1c1c", id }: MarkProps) {
  const clamped = Math.max(0, Math.min(1, drawn));
  const dot = Math.min(1, clamped / DOT_SHARE);
  const outline = Math.max(0, (clamped - DOT_SHARE) / (1 - DOT_SHARE));
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <defs>
        <filter id={`rough-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.7" />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`}>
        {dot > 0 ? <circle cx={100} cy={100} r={STROKE * 0.9 * dot} fill={color} /> : null}
        <path
          d={OUTLINE}
          fill="none"
          stroke={color}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - outline}
          opacity={outline > 0 ? 1 : 0}
        />
      </g>
    </svg>
  );
}
