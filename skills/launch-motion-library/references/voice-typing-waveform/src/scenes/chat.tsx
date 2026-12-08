import { AbsoluteFill } from "remotion";

import { EXPO_OUT } from "../easing";
import { SERIF, SERIF_WIDEN, UI } from "../fonts";
import { AssistantBadge } from "../glyphs";
import { mix, progress, tween } from "../motion";
import { APPS, CHAT } from "../timeline";
import { Typed, typedTimes } from "../typing";

export const CAMERA = { x: 961, y: 547, push: 1.3 } as const;
export const CARD = { left: 362, top: 411, width: 1198, height: 274 } as const;
/** Where the card's first line of text starts, in the card's own frame. */
export const CARD_TEXT = { x: 56, y: 34, size: 41 } as const;

const PROMPT = "Press and hold f, speak naturally and Product turns what you say into text";
/** The `f` is a stand-in: it renders as the `fn` key chip inside the sentence. */
const FN_INDEX = PROMPT.indexOf(" f,") + 1;

export const cameraScale = (t: number) => tween(t, CHAT.pushIn, 1, CAMERA.push);

/** The card's surface, shared with the box that wraps the next line as the card collapses. */
export const CARD_SKIN = {
  borderRadius: 26,
  background: "rgba(252, 251, 254, 0.86)",
  border: "1.5px solid rgba(220, 216, 228, 0.9)",
  boxShadow: "0 10px 40px rgba(60, 40, 90, 0.06)",
} as const;

function FnChip() {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "0 9px",
        margin: "0 2px",
        borderRadius: 7,
        background: "#d9d8dc",
        border: "1px solid #c9c7cd",
        fontFamily: "Menlo, monospace",
        fontSize: 30,
        lineHeight: "40px",
        verticalAlign: 2,
        color: "#2a2a2a",
      }}
    >
      fn
    </span>
  );
}

const TIMES = typedTimes(PROMPT, CHAT.typeStart, CHAT.typeEnd);
/** Erased from the end: the last character goes first. */
const ERASED = [...PROMPT].map(
  (_, index) => CHAT.erase[1] - ((CHAT.erase[1] - CHAT.erase[0]) * index) / (PROMPT.length - 1),
);

/** A generic chat window: a greeting, a prompt card and a toolbar, faded in from a blur over the paper fan. */
export function ChatScene({ t }: { t: number }) {
  if (t < CHAT.appear || t >= APPS.typeStart) return null;
  const appear = progress(t, CHAT.appear, 0.32, EXPO_OUT);
  const chrome = appear * tween(t, [CHAT.chromeOut, CHAT.chromeOut + 0.25], 1, 0);
  const badgeIn = progress(t, CHAT.appear + 0.04, 0.4, EXPO_OUT);
  const placeholder = t < CHAT.typeStart;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${cameraScale(t)})`,
        transformOrigin: `${CAMERA.x}px ${CAMERA.y}px`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: mix(-120, 540, badgeIn),
          top: 211,
          width: 110,
          height: 110,
          opacity: chrome,
          transform: `rotate(${(1 - badgeIn) * -140}deg)`,
          filter: `blur(${(1 - appear) * 8}px)`,
        }}
      >
        <AssistantBadge size={110} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 669,
          top: 206,
          fontFamily: SERIF,
          fontSize: 88,
          lineHeight: "120px",
          color: "#3d3d3a",
          opacity: chrome,
          transform: `scaleX(${SERIF_WIDEN})`,
          transformOrigin: "left center",
          whiteSpace: "nowrap",
          filter: `blur(${(1 - appear) * 10}px)`,
        }}
      >
        Good afternoon
      </div>

      <div
        style={{
          position: "absolute",
          left: CARD.left,
          top: CARD.top,
          width: CARD.width,
          height: CARD.height,
          ...CARD_SKIN,
          opacity: appear,
          filter: `blur(${(1 - appear) * 10}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: CARD_TEXT.x,
            top: CARD_TEXT.y,
            right: 56,
            fontFamily: UI,
            fontSize: CARD_TEXT.size,
            lineHeight: "52px",
            letterSpacing: "-0.025em",
            color: "#1f1f1f",
          }}
        >
          {placeholder ? (
            <span style={{ color: "#a3a1a6" }}>How can I help you today?</span>
          ) : (
            <Typed text={PROMPT} t={t} times={TIMES} erasedAt={ERASED} replace={{ [FN_INDEX]: <FnChip /> }} />
          )}
        </div>
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 52,
            bottom: 34,
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontFamily: UI,
            fontSize: 31,
            opacity: chrome,
          }}
        >
          <span style={{ color: "#a3a1a6", fontSize: 40, fontWeight: 300, marginRight: 4 }}>+</span>
          <span
            style={{
              padding: "4px 16px",
              borderRadius: 10,
              border: "1.5px solid #dad8de",
              background: "#fff",
              color: "#3a3a3a",
            }}
          >
            Chat
          </span>
          <span style={{ color: "#8d8b91" }}>Notes</span>
          <span style={{ flex: 1 }} />
          <span style={{ color: "#6d6b70" }}>Model A</span>
          <span style={{ color: "#b0aeb4" }}>Medium</span>
          <span style={{ color: "#b0aeb4", fontSize: 24 }}>⌄</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}
