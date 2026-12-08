/**
 * A neutral mark: an open ring of about three quarters of a turn with a dot at its centre, drawn
 * along its length with `strokeDashoffset`. The edge is roughened with turbulence so it reads as a
 * brush rather than a vector stroke.
 */
/** Centre (100, 100), radius 64, from -45 degrees clockwise through 300 degrees. */
const RING = "M 145.25 54.75 A 64 64 0 1 1 83.44 38.18";

type MarkProps = {
  size: number;
  /** How much of the ring is drawn, from its start: 0 to 1. */
  drawn?: number;
  color?: string;
  id: string;
};

export function Mark({ size, drawn = 1, color = "#1c1c1c", id }: MarkProps) {
  const width = 23;
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      <defs>
        <filter id={`rough-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.14" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="1.7" />
        </filter>
      </defs>
      <g filter={`url(#rough-${id})`}>
        {drawn > 0 ? <circle cx={100} cy={100} r={width * 0.75 * Math.min(1, drawn * 3)} fill={color} /> : null}
        <path
          d={RING}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          strokeDashoffset={1 - Math.max(0, Math.min(1, drawn))}
        />
      </g>
    </svg>
  );
}
