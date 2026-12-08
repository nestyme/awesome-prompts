import { AbsoluteFill } from "remotion";

import { SERIF, SERIF_WIDEN } from "../fonts";
import { LINE } from "../timeline";
import { Typed, typedTimes } from "../typing";

const LINES = ["Let the", "notes write", "themselves."] as const;
const TIMES = typedTimes(LINES.join(" "), LINE.type[0], LINE.type[1], false);

/** The line, typed in three centred lines on bare paper. Each line keeps its full width from frame one. */
export function LineScene({ t }: { t: number }) {
  if (t < LINE.type[0] - 0.04 || t >= LINE.out) return null;
  let offset = 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          marginTop: -6,
          fontFamily: SERIF,
          fontSize: 67,
          lineHeight: "72px",
          textAlign: "center",
          transform: `scaleX(${SERIF_WIDEN})`,
        }}
      >
        {LINES.map((line) => {
          const from = offset;
          offset += line.length + 1;
          return (
            <div key={line} style={{ whiteSpace: "nowrap" }}>
              <Typed text={line} t={t} times={TIMES.slice(from, from + line.length)} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
