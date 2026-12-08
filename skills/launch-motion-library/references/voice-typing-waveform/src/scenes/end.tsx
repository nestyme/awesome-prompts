import { AbsoluteFill } from "remotion";

import { SPRING } from "../easing";
import { WORDMARK_FONT } from "../fonts";
import { Mark } from "../mark";
import { mix, progress, tween } from "../motion";
import { END, letterAt, WORDMARK } from "../timeline";

export const LIME = "#b0cb4b";

const BIG = 560;
const SMALL = 252;
const WORD = { size: 226, gap: 56 } as const;
/**
 * Each letter's advance as a share of the word, estimated for the wordmark font, so the lockup
 * stays centred while the letters arrive. Re-estimate them when the word changes.
 */
const ADVANCE = [1.06, 0.72, 1.04, 1.06, 1.04, 0.92, 0.66] as const;
const WORD_WIDTH = 890;
const ADVANCE_TOTAL = ADVANCE.reduce((sum, value) => sum + value, 0);
/** The mark's visible width inside its box, which the lockup spaces from. */
const MARK_INK = 0.78;

/** The mark draws from its centre big, holds, shrinks, and the wordmark types in beside it while the pair stays centred. */
export function EndScene({ t }: { t: number }) {
  if (t < END.cut) return null;
  const drawn = tween(t, END.mark, 0, 1, (p) => p);
  const grow = tween(t, [END.mark[1], END.shrink[0]], 1, 1.035);
  const size = mix(BIG * grow, SMALL, progress(t, END.shrink[0], END.shrink[1] - END.shrink[0]));

  let shown = 0;
  ADVANCE.forEach((advance, index) => {
    shown += advance * progress(t, letterAt(index) - 0.02, 0.22, SPRING);
  });
  const textWidth = (WORD_WIDTH * shown) / ADVANCE_TOTAL;
  const lockup = SMALL * MARK_INK + (shown > 0 ? WORD.gap : 0) + textWidth;
  const markCentre = 960 - lockup / 2 + (SMALL * MARK_INK) / 2;
  const centreX = mix(960, markCentre, Math.min(1, shown * 4));

  return (
    <AbsoluteFill style={{ background: LIME }}>
      <div style={{ position: "absolute", left: centreX - size / 2, top: 537 - size / 2 }}>
        <Mark size={size} drawn={drawn} id="end" />
      </div>
      <div
        style={{
          position: "absolute",
          left: centreX + (SMALL * MARK_INK) / 2 + WORD.gap,
          top: 537 - WORD.size * 0.66,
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
