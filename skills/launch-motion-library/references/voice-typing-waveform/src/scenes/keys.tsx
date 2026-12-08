import { AbsoluteFill } from "remotion";

import { EXPO_IN, SOFT_OUT, SPRING } from "../easing";
import { KEY, Keycap } from "../keycap";
import { mix, progress, tween } from "../motion";
import { KEYS } from "../timeline";

const ROW_TOP = 375;
const WIDTHS = [KEY.width, KEY.width, KEY.width, KEY.wide] as const;
const GREY_KEYS = [
  { symbol: "^", label: "Product" },
  { symbol: "⌥", label: "voice" },
  { symbol: "⌘", label: "typing" },
] as const;

/** The left edge of key `index` in a row of the first `count` keys, centred on the frame. */
function slotX(index: number, count: number) {
  const widths = WIDTHS.slice(0, count);
  const total = widths.reduce((sum, width) => sum + width, 0) + KEY.gap * (count - 1);
  let x = 960 - total / 2;
  for (let k = 0; k < index; k++) x += WIDTHS[k]! + KEY.gap;
  return x;
}

/** The row re-centres on each landing, on a spring, so it is always centred on what has arrived. */
function rowX(index: number, t: number) {
  let x = slotX(index, index + 1);
  KEYS.land.forEach((landAt, k) => {
    const count = k + 2;
    if (count <= index + 1) return;
    x += (slotX(index, count) - slotX(index, count - 1)) * progress(t, landAt - 0.02, 0.5, SPRING);
  });
  return x;
}

const FLIGHT = 0.3;

export function KeysScene({ t }: { t: number }) {
  const fnY = mix(1180, ROW_TOP, progress(t, KEYS.fnRise, 0.48, SPRING));
  const fnDrop = progress(t, KEYS.fnDrop, 0.45, (p) => p * p);
  const fnPress = tween(t, [KEYS.fnPress, KEYS.fnPress + 0.12], 0, 34, SOFT_OUT);

  return (
    <AbsoluteFill>
      {GREY_KEYS.map((key, k) => {
        const index = k + 1;
        const landAt = KEYS.land[k]!;
        if (t < landAt - FLIGHT) return null;
        const flight = progress(t, landAt - FLIGHT, FLIGHT, SOFT_OUT);
        const scatter = progress(t, KEYS.scatter + k * 0.04, 0.36, EXPO_IN);
        if (scatter >= 1) return null;
        const x = rowX(index, t) + (1 - flight) * 820 + scatter * (1100 - k * 120);
        const y = ROW_TOP - (1 - flight) * 640 - scatter * (820 + k * 60);
        const rotate = (1 - flight) * (32 + k * 9) + scatter * (38 + k * 12);
        const speed = 1 - flight + scatter;
        return (
          <div
            key={key.label}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `rotate(${rotate}deg) scale(${1 + (1 - flight) * 0.12})`,
              filter: speed > 0.02 ? `blur(${Math.min(14, speed * 16)}px)` : undefined,
            }}
          >
            <Keycap width={WIDTHS[index]!} symbol={key.symbol} label={key.label} variant={index} />
          </div>
        );
      })}

      {fnDrop < 1 ? (
        <div
          style={{
            position: "absolute",
            left: rowX(0, t),
            top: fnY + fnDrop * 900,
            transform: `rotate(${-fnDrop * 10}deg)`,
            filter: fnDrop > 0.02 ? `blur(${Math.min(8, fnDrop * 14)}px)` : undefined,
          }}
        >
          <Keycap width={KEY.width} lime press={t < KEYS.fnDrop ? fnPress : 34} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
}
