import { AbsoluteFill } from "remotion";

import { WORDMARK_FONT } from "../fonts";
import { Mark } from "../mark";
import { mix, progress, SPRING, tween } from "../motion";
import { END, letterAt, WORDMARK } from "../timeline";

export const END_LIME = "#acc841";

/** The mark draws big, shrinks to its lockup size, then the wordmark types in beside it. */
const BIG = 200;
const SMALL = 92;
const WORD = { size: 82, gap: 14, width: 330 } as const;
/** Each letter's share of the word's width, so the lockup recentres smoothly as letters arrive. */
const ADVANCE = [1.04, 0.72, 1.02, 1.04, 1.02, 0.9, 0.66] as const;
const ADVANCE_TOTAL = ADVANCE.reduce((sum, value) => sum + value, 0);
const CENTRE = { x: 362, y: 451 } as const;

export function EndScene({ t }: { t: number }) {
  if (t < END.cut) return null;
  const drawn = tween(t, END.mark, 0, 1, (p) => p);
  const grow = tween(t, [END.mark[1], END.shrink[0]], 1, 1.02);
  const size = mix(BIG * grow, SMALL, progress(t, END.shrink[0], END.shrink[1] - END.shrink[0]));

  let shown = 0;
  ADVANCE.forEach((advance, index) => {
    shown += advance * progress(t, letterAt(index) - 0.02, 0.22, SPRING);
  });
  const textWidth = (WORD.width * shown) / ADVANCE_TOTAL;
  const mark = SMALL * 0.84;
  const lockup = mark + (shown > 0 ? WORD.gap : 0) + textWidth;
  const markCentre = mix(CENTRE.x, CENTRE.x - lockup / 2 + mark / 2, Math.min(1, shown * 4));

  return (
    <AbsoluteFill style={{ background: END_LIME }}>
      <div style={{ position: "absolute", left: markCentre - size / 2, top: CENTRE.y - size / 2 }}>
        <Mark size={size} drawn={drawn} id="end" />
      </div>
      <div
        style={{
          position: "absolute",
          left: markCentre + mark / 2 + WORD.gap,
          top: CENTRE.y - WORD.size * 0.62,
          fontFamily: WORDMARK_FONT,
          fontWeight: 800,
          fontSize: WORD.size,
          lineHeight: `${WORD.size}px`,
          letterSpacing: "-0.03em",
          color: "#1c1c1c",
          transform: "scaleX(1.14)",
          transformOrigin: "left center",
          whiteSpace: "nowrap",
        }}
      >
        {[...WORDMARK].map((char, index) => (
          <span key={index} style={{ opacity: t >= letterAt(index) ? 1 : 0 }}>
            {char}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
}
