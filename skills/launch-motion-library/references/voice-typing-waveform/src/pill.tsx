import { noise } from "./motion";

export const PILL_GREEN = "#77d005";
const PILL_FILL = "#2c2f27";
const MARKS = 11;
/** The envelope the reference's marks follow: dots at the ends, the tallest bars just right of centre. */
const ENVELOPE = [0.08, 0.1, 0.16, 0.42, 0.7, 1, 0.78, 0.5, 0.22, 0.1, 0.08] as const;

/** The height of mark `index` at second `t`, as a share of the pill's height. */
export function markHeight(index: number, t: number, level = 1) {
  const envelope = ENVELOPE[index]!;
  const wobble = 0.55 + 0.45 * noise(t * 9 + index * 1.7, index);
  return Math.max(0.075, envelope * wobble * 0.62 * level);
}

type PillProps = {
  t: number;
  width: number;
  height: number;
  /** The green halo while it listens: 0 to 1. */
  glow?: number;
  level?: number;
};

export function Pill({ t, width, height, glow = 0, level = 1 }: PillProps) {
  const span = width * 0.56;
  const markWidth = height * 0.05;
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: height / 2,
        background: PILL_FILL,
        boxShadow: [
          `0 0 ${height * 0.55}px ${height * 0.12}px rgba(119, 208, 5, ${0.62 * glow})`,
          `0 0 ${height * 0.2}px ${height * 0.02}px rgba(160, 230, 60, ${0.5 * glow})`,
          "inset 0 0 0 2px rgba(255,255,255,0.05)",
        ].join(", "),
      }}
    >
      {Array.from({ length: MARKS }, (_, index) => {
        const markHeightPx = markHeight(index, t, level) * height;
        const x = width / 2 - span / 2 + (span * index) / (MARKS - 1);
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: x - markWidth / 2,
              top: height / 2 - Math.max(markWidth, markHeightPx) / 2,
              width: markWidth,
              height: Math.max(markWidth, markHeightPx),
              borderRadius: markWidth,
              background: PILL_GREEN,
            }}
          />
        );
      })}
    </div>
  );
}
