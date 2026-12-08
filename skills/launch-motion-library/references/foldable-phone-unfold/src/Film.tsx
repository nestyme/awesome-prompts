import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

import { SANS } from "./fonts";
import { frames } from "./motion";
import { Collage, ComingSoon, PAPER } from "./scenes/collage";
import { EndScene } from "./scenes/end";
import { FoldScene } from "./scenes/fold";
import { LineScene } from "./scenes/line";
import { PhoneScene } from "./scenes/phone";
import { TentScene } from "./scenes/tent";
import { DURATION, STAGE } from "./timeline";

export const FILM_DURATION = frames(DURATION);
/** The stage is 720 by 900 and is drawn at 1.5 times, 1080 by 1350. */
export const FILM_SIZE = { width: 1080, height: 1350 } as const;
const STAGE_SCALE = FILM_SIZE.width / STAGE.width;

/**
 * One stage, one clock. The film cuts hard four times (8.017s, 10.517s, 12.0s, 13.5s), and each
 * scene owns its stretch of `timeline.ts` and returns null outside it.
 */
export function Film({ from = 0 }: { from?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = from + frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, fontFamily: SANS, color: "#1c1c1c" }}>
      <div
        style={{
          position: "absolute",
          width: STAGE.width,
          height: STAGE.height,
          transform: `scale(${STAGE_SCALE})`,
          transformOrigin: "0 0",
          overflow: "hidden",
        }}
      >
        <Collage t={t} />
        <FoldScene t={t} />
        <LineScene t={t} />
        <PhoneScene t={t} />
        <TentScene t={t} />
        <ComingSoon t={t} />
        <EndScene t={t} />
      </div>
      <Grain />
    </AbsoluteFill>
  );
}

/** A faint paper grain from SVG turbulence, in place of a grain texture image. */
function Grain() {
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply", opacity: 0.08 }}>
      <svg width="100%" height="100%">
        <filter id="film-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#film-grain)" />
      </svg>
    </AbsoluteFill>
  );
}
