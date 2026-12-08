import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";

import { HAND, SERIF, SERIF_WIDEN, UI } from "../fonts";
import { tween } from "../motion";
import { END, TITLES } from "../timeline";
import { Typed, typedTimes } from "../typing";

const LINES = {
  title: "SPEAK FREELY",
  promise: "Your words become the text.",
  available: "Ready on your desktop.",
  soon: "More platforms arriving soon.",
} as const;

const TIMES = {
  title: typedTimes(LINES.title, TITLES.write[0], TITLES.write[1], false),
  promise: typedTimes(LINES.promise, TITLES.promise[0], TITLES.promise[1], false),
  available: typedTimes(LINES.available, TITLES.available[0], TITLES.available[1], false),
  soon: typedTimes(LINES.soon, TITLES.soon[0], TITLES.soon[1], false),
};

const RISE = 74;
const WIDE = {
  fontFamily: SERIF,
  display: "inline-block",
  transform: `scaleX(${SERIF_WIDEN})`,
} as const;

function Line({ top, children }: { top: number; children: ReactNode }) {
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
}

/** The title is lettered one character at a time in a hand font; the lines under it type the same way. */
export function TitlesScene({ t }: { t: number }) {
  if (t < TITLES.write[0] || t >= END.cut) return null;
  const rise = tween(t, TITLES.rise, 0, RISE);
  return (
    <AbsoluteFill style={{ transform: `translateY(${-rise}px)` }}>
      <Line top={418}>
        <Typed
          text={LINES.title}
          t={t}
          times={TIMES.title}
          style={{
            fontFamily: HAND,
            fontSize: 156,
            lineHeight: "150px",
            letterSpacing: "0.025em",
            wordSpacing: "-0.2em",
          }}
        />
      </Line>
      <Line top={556}>
        <Typed
          text={LINES.promise}
          t={t}
          times={TIMES.promise}
          style={{ ...WIDE, fontSize: 98, lineHeight: "100px" }}
        />
      </Line>
      <Line top={752}>
        <Typed
          text={LINES.available}
          t={t}
          times={TIMES.available}
          style={{ ...WIDE, fontSize: 42, lineHeight: "50px" }}
        />
      </Line>
      <Line top={822}>
        <Typed
          text={LINES.soon}
          t={t}
          times={TIMES.soon}
          ink="#6a6a6a"
          style={{ fontFamily: UI, fontSize: 26, lineHeight: "30px" }}
        />
      </Line>
    </AbsoluteFill>
  );
}
