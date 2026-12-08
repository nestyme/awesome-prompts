import { AbsoluteFill } from "remotion";

import { EXPO_IN, SPRING } from "../easing";
import { mix, noise, progress, tween } from "../motion";
import { Pill } from "../pill";
import { CHAT, END, KEYS } from "../timeline";

const LISTEN = { x: 960, y: 538, width: 600, height: 244 } as const;
const DOCK = { x: 960, y: 921, width: 360, height: 145 } as const;

/** Where the pill is, and how big, at second `t`. */
export function pillAt(t: number) {
  const rise = progress(t, KEYS.pillRise, 0.42, SPRING);
  const sink = tween(t, CHAT.pillSink, 0, 1);
  const shrink = tween(t, CHAT.pillShrink, 0, 1);
  const fall = progress(t, END.cut, 0.2, EXPO_IN);
  return {
    x: LISTEN.x,
    y: mix(LISTEN.y + 260, LISTEN.y, rise) + (DOCK.y - LISTEN.y) * sink + fall * 360,
    width: mix(LISTEN.width, DOCK.width, shrink),
    height: mix(LISTEN.height, DOCK.height, shrink),
    opacity: Math.min(1, rise * 1.6),
  };
}

const TRAIL = { every: 0.056, speed: 1050, stop: 9.45 } as const;

/** The words already spoken, leaving the pill to the left as a row of grey marks. */
export function Trail({ t }: { t: number }) {
  if (t < KEYS.trailStart || t > CHAT.paperOut[1]) return null;
  const pill = pillAt(t);
  const scale = pill.height / LISTEN.height;
  const onPaper = tween(t, [5.4, 5.9], 0, 1);
  const fade = tween(t, [TRAIL.stop, CHAT.paperOut[0] + 0.2], 1, 0);
  const marks = [];
  const last = Math.floor((Math.min(t, TRAIL.stop) - KEYS.trailStart) / TRAIL.every);
  for (let index = last; index >= 0; index--) {
    const emitted = KEYS.trailStart + index * TRAIL.every;
    const x = pill.x - pill.width / 2 - 24 * scale - (t - emitted) * TRAIL.speed * scale;
    if (x < -40) break;
    const tall = Math.abs(noise(index * 0.37, 3));
    const height = (index % 9 === 4 ? 0.55 : tall > 0.55 ? 0.3 + tall * 0.25 : 0.06) * LISTEN.height * 0.62 * scale;
    const width = 13 * scale;
    marks.push(
      <div
        key={index}
        style={{
          position: "absolute",
          left: x - width / 2,
          top: pill.y - Math.max(width, height) / 2,
          width,
          height: Math.max(width, height),
          borderRadius: width,
          background: `rgb(${mix(176, 255, onPaper)}, ${mix(177, 255, onPaper)}, ${mix(172, 255, onPaper)})`,
          opacity: fade * Math.min(1, (pill.x - pill.width / 2 - x) / (60 * scale)),
        }}
      />,
    );
  }
  return <AbsoluteFill>{marks}</AbsoluteFill>;
}

export function PillHud({ t }: { t: number }) {
  if (t < KEYS.pillRise || t > END.cut + 0.22) return null;
  const pill = pillAt(t);
  const glow = tween(t, [KEYS.fnPress, KEYS.fnPress + 0.25], 0, 1) * tween(t, [KEYS.glowOut, KEYS.glowOut + 0.3], 1, 0);
  return (
    <div
      style={{
        position: "absolute",
        left: pill.x - pill.width / 2,
        top: pill.y - pill.height / 2,
        opacity: pill.opacity,
      }}
    >
      <Pill t={t} width={pill.width} height={pill.height} glow={glow} />
    </div>
  );
}
