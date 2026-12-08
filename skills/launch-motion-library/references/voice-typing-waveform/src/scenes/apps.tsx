import { AbsoluteFill } from "remotion";

import { EXPO_OUT } from "../easing";
import { SERIF, SERIF_WIDEN } from "../fonts";
import { appTile, TILE_COUNT } from "../glyphs";
import { mix, progress, tween } from "../motion";
import { APPS } from "../timeline";
import { Typed, typedTimes } from "../typing";
import { CAMERA, CARD, CARD_SKIN } from "./chat";

const LINE = "Types in any app";
const TIMES = typedTimes(LINE, APPS.typeStart, APPS.typeEnd, false);

/** The line is typed large inside the card, then settles beside the slot. */
const FROM = { x: 282, y: 578, size: 76 };
const TO = { x: 562, y: 545, size: 67 };
/** One character's advance as a share of the type size, for the widened serif. */
const ADVANCE = 0.46 * SERIF_WIDEN;

/** The pushed-in card, as it was on its last frame in the chat scene. */
const CARD_ON_SCREEN = {
  left: CAMERA.x + (CARD.left - CAMERA.x) * CAMERA.push,
  right: CAMERA.x + (CARD.left + CARD.width - CAMERA.x) * CAMERA.push,
  top: CAMERA.y + (CARD.top - CAMERA.y) * CAMERA.push,
  bottom: CAMERA.y + (CARD.top + CARD.height - CAMERA.y) * CAMERA.push,
};

const SLOT = { x: 1200, y: 461, size: 160 } as const;
const TRAVEL = 96;
/** From this tile on, the reel spins too fast to read: each tile is a vertical blur. */
const SPIN_FROM = 7;

/** A slot-machine reel: each tile slides up into the slot, and the gaps between arrivals shrink until it blurs. */
function Slot({ t }: { t: number }) {
  const out = tween(t, APPS.out, 1, 0);
  return (
    <>
      {APPS.icons.map((arrive, index) => {
        const next = APPS.icons[index + 1] ?? APPS.out[1];
        const previous = APPS.icons[index - 1];
        const moveIn = previous === undefined ? 0.2 : Math.min(0.2, (arrive - previous) * 0.6);
        const moveOut = Math.min(0.2, (next - arrive) * 0.6);
        if (t < arrive - moveIn / 2 || t > next + moveOut / 2) return null;
        const enter = progress(t, arrive - moveIn / 2, moveIn, EXPO_OUT);
        const leave = progress(t, next - moveOut / 2, moveOut, EXPO_OUT);
        const y = SLOT.y + (1 - enter) * TRAVEL - leave * TRAVEL;
        const spinning = index >= SPIN_FROM;
        const blur = spinning ? 12 : (1 - enter + leave) * 9;
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: SLOT.x,
              top: y,
              width: SLOT.size,
              height: SLOT.size,
              borderRadius: 30,
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: Math.min(enter, 1 - leave) * out,
              filter: blur > 0.3 ? `blur(${blur}px)` : undefined,
              transform: spinning ? "scaleY(1.5)" : undefined,
            }}
          >
            {appTile(index % TILE_COUNT, 96)}
          </div>
        );
      })}
    </>
  );
}

export function AppsScene({ t }: { t: number }) {
  if (t < APPS.typeStart || t > APPS.out[1]) return null;
  const settle = tween(t, APPS.settle, 0, 1);
  const size = mix(FROM.size, TO.size, settle);
  const x = mix(FROM.x, TO.x, settle);
  const y = mix(FROM.y, TO.y, settle);
  const typed = TIMES.filter((born) => born <= t).length;
  const textRight = x + typed * ADVANCE * size;

  // The card collapses to its left around the typed line, then fades.
  const wrap = tween(t, [APPS.settle[0], APPS.settle[0] + 0.35], 0, 1);
  const cardOut = tween(t, [APPS.settle[0] + 0.33, APPS.settle[0] + 0.48], 1, 0);
  const card = {
    left: mix(CARD_ON_SCREEN.left, -120, wrap),
    right: mix(CARD_ON_SCREEN.right, textRight + 70, wrap),
    top: CARD_ON_SCREEN.top + 30 * wrap,
    bottom: CARD_ON_SCREEN.bottom + 10 * wrap,
  };
  const out = tween(t, APPS.out, 1, 0);

  return (
    <AbsoluteFill>
      {cardOut > 0 ? (
        <div
          style={{
            position: "absolute",
            left: card.left,
            top: card.top,
            width: card.right - card.left,
            height: card.bottom - card.top,
            ...CARD_SKIN,
            opacity: cardOut,
          }}
        />
      ) : null}
      <div
        style={{
          position: "absolute",
          left: x,
          top: y - size * 0.62,
          fontFamily: SERIF,
          fontSize: size,
          lineHeight: `${size * 1.24}px`,
          whiteSpace: "nowrap",
          transform: `scaleX(${SERIF_WIDEN})`,
          transformOrigin: "left center",
          opacity: out,
          filter: out < 1 ? `blur(${(1 - out) * 6}px)` : undefined,
        }}
      >
        <Typed text={LINE} t={t} times={TIMES} />
      </div>
      <Slot t={t} />
    </AbsoluteFill>
  );
}
