import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";

import { GLIDE, mix, tween } from "../motion";
import { TODAY_SIZE, TodayScreen } from "../screens/today";
import { WIDE_SIZE, WideScreen } from "../screens/wide";
import { CLOSED, NOTES, UNFOLD } from "../timeline";

/** One half of the phone, in its own pixels: the folded device at rest. */
export const PANEL = { width: 383, height: 537 } as const;
const BODY = "#17181c";
const SPINE = "#46455c";
const OUTER_RADIUS = 46;
/** How thick one half is: edge on, the folded phone reads as a dark pen. */
const DEPTH = 14;

/** The open screen spans both halves; each half shows its side of one `WideScreen`. */
const WIDE_SCALE = 1.29;
const WIDE_LEFT = (PANEL.width * 2 - WIDE_SIZE.width * WIDE_SCALE) / 2;
const WIDE_TOP = (PANEL.height - WIDE_SIZE.height * WIDE_SCALE) / 2;

const easeOut = (power: number) => (p: number) => 1 - Math.pow(1 - p, power);

/**
 * The cover's angle from flat, keyed every 0.05s: shut to 2.6s, a flip to
 * edge on by 2.7s, then a steady lie-down. Linear between keys, so the dense keys give one smooth sweep.
 */
function HINGE(t: number) {
  const keys = [
    [UNFOLD.open[0], 180],
    [2.65, 168],
    [2.7, 124],
    [2.75, 108],
    [2.8, 97],
    [2.85, 82],
    [2.9, 70],
    [2.95, 58],
    [3.0, 36],
    [3.05, 14],
    [UNFOLD.open[1], 0],
  ] as const;
  if (t <= keys[0][0]) return 180;
  for (let index = 1; index < keys.length; index++) {
    const [t1, h1] = keys[index]!;
    const [t0, h0] = keys[index - 1]!;
    if (t <= t1) return h0 + ((h1 - h0) * (t - t0)) / (t1 - t0);
  }
  return 0;
}

function Face({ style, children }: { style: CSSProperties; children?: ReactNode }) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backfaceVisibility: "hidden",
        transform: `translateZ(${DEPTH / 2}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** The two long sides of a half, so it has a body when it turns edge on. */
function Edges({ roundLeft }: { roundLeft: boolean }) {
  const edge = (left: number, rotate: number, inset: number): CSSProperties => ({
    position: "absolute",
    left: left - DEPTH / 2,
    top: inset,
    bottom: inset,
    width: DEPTH,
    background: "linear-gradient(90deg, #101114, #3a3b44 50%, #101114)",
    transform: `rotateY(${rotate}deg)`,
  });
  return (
    <>
      <div style={edge(0, -90, roundLeft ? OUTER_RADIUS * 0.7 : 4)} />
      <div style={edge(PANEL.width, 90, roundLeft ? 4 : OUTER_RADIUS * 0.7)} />
    </>
  );
}

/** The folded phone's outer screen, with the spine showing down its left side. */
function OuterFace() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: BODY,
        borderRadius: `8px ${OUTER_RADIUS}px ${OUTER_RADIUS}px 8px`,
        boxShadow: "inset 0 0 0 1.5px #2c2d33",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 3,
          top: 4,
          bottom: 4,
          width: 9,
          borderRadius: 4,
          background: `linear-gradient(90deg, #2a2a38, ${SPINE} 45%, #23232c)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 7,
          width: TODAY_SIZE.width,
          height: TODAY_SIZE.height,
          borderRadius: `4px ${OUTER_RADIUS - 6}px ${OUTER_RADIUS - 6}px 4px`,
          overflow: "hidden",
        }}
      >
        <TodayScreen />
      </div>
    </div>
  );
}

function InnerHalf({ side, screen }: { side: "left" | "right"; screen: ReactNode }) {
  const radius =
    side === "left" ? `${OUTER_RADIUS}px 2px 2px ${OUTER_RADIUS}px` : `2px ${OUTER_RADIUS}px ${OUTER_RADIUS}px 2px`;
  return (
    <Face style={{ background: BODY, borderRadius: radius, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: (side === "left" ? 0 : -PANEL.width) + WIDE_LEFT,
          top: WIDE_TOP,
          width: WIDE_SIZE.width,
          height: WIDE_SIZE.height,
          transform: `scale(${WIDE_SCALE})`,
          transformOrigin: "left top",
          borderRadius: (OUTER_RADIUS - 8) / WIDE_SCALE,
          overflow: "hidden",
        }}
      >
        {screen}
      </div>
      {side === "right" ? (
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 1, background: "rgba(0,0,0,0.05)" }} />
      ) : null}
    </Face>
  );
}

function BackFace({ side }: { side: "left" | "right" }) {
  const radius =
    side === "left" ? `${OUTER_RADIUS}px 8px 8px ${OUTER_RADIUS}px` : `8px ${OUTER_RADIUS}px ${OUTER_RADIUS}px 8px`;
  return (
    <Face
      style={{
        transform: `rotateY(180deg) translateZ(${DEPTH / 2}px)`,
        borderRadius: radius,
        background: "linear-gradient(135deg, #2b2d36, #121318 60%, #23252c)",
        boxShadow: "inset 0 0 0 2px #3a3b44",
      }}
    />
  );
}

type Camera = { scale: number; focusX: number; focusY: number };

/** One zoom per event: a drift on the open phone, the fast zoom onto the list, the pull back after the push. */
function cameraAt(t: number): Camera {
  const rest = { scale: 1, focusX: 360, focusY: 450 };
  const drift = { scale: 1.04, focusX: 352, focusY: 447 };
  const list = { scale: 1.59, focusX: 479, focusY: 451 };
  const held = { scale: 1.62, focusX: 481, focusY: 451 };
  const settled = { scale: 1.0, focusX: 352, focusY: 446 };
  const late = { scale: 0.93, focusX: 352, focusY: 466 };
  const blend = (a: Camera, b: Camera, p: number): Camera => ({
    scale: a.scale * Math.pow(b.scale / a.scale, p),
    focusX: mix(a.focusX, b.focusX, p),
    focusY: mix(a.focusY, b.focusY, p),
  });
  if (t < NOTES.drift[0]) return rest;
  if (t < NOTES.zoom[0])
    return blend(
      rest,
      drift,
      tween(t, NOTES.drift, 0, 1, (p) => p),
    );
  if (t < NOTES.zoom[1]) return blend(drift, list, tween(t, NOTES.zoom, 0, 1, GLIDE));
  if (t < NOTES.pullBack[0])
    return blend(
      list,
      held,
      tween(t, [NOTES.zoom[1], NOTES.pullBack[0]], 0, 1, (p) => p),
    );
  if (t < NOTES.pullBack[1]) return blend(held, settled, tween(t, NOTES.pullBack, 0, 1, GLIDE));
  return blend(
    settled,
    late,
    tween(t, [NOTES.pullBack[1], NOTES.out], 0, 1, (p) => p),
  );
}

/** The folded phone from its arrival to the open phone's last frame before the cut to the line. */
export function FoldScene({ t }: { t: number }) {
  if (t >= NOTES.out) return null;

  const arrive = tween(t, [CLOSED.enter[0], 0.6], 0, 1, easeOut(3));
  const spin = tween(t, CLOSED.enter, 0, 1, easeOut(2.6));
  const settle = tween(t, [CLOSED.enter[1], UNFOLD.turn[0]], 0, 1, (p) => p);
  const turn = tween(t, UNFOLD.turn, 0, 1, GLIDE);
  const open = tween(t, UNFOLD.open, 0, 1, easeOut(1.6));
  const unturn = tween(t, UNFOLD.unturn, 0, 1, GLIDE);
  const shrink = tween(t, UNFOLD.shrink, 0, 1, GLIDE);
  const glide = tween(t, UNFOLD.glide, 0, 1, (p) => p);

  const closedScale = mix(1.12, 1, arrive) * mix(1, 1.03, settle);
  const scale = mix(closedScale, mix(0.76, 0.815, glide), shrink);
  /** The right edge holds while the device shrinks, so its centre moves right, then it glides on. */
  const shrunkX = CLOSED.rest.x + 11 + 52;
  const closedX = mix(mix(372, CLOSED.rest.x, arrive), CLOSED.rest.x + 11, settle);
  const centreX = mix(mix(closedX, shrunkX, shrink), UNFOLD.rest.x + (0.81 * PANEL.width) / 2, glide);
  const centreY = mix(mix(950, CLOSED.rest.y, arrive), UNFOLD.rest.y, shrink);
  const rotateY = mix(125, 0, spin) - 18 * turn * (1 - unturn);
  const rotateZ = mix(24, 0, tween(t, [0, 0.62], 0, 1, easeOut(2.4)));
  const hinge = HINGE(t);
  const blur = tween(t, [UNFOLD.turn[0], UNFOLD.shrink[0]], 0, 7) * (1 - tween(t, UNFOLD.sharpen, 0, 1));

  const camera = cameraAt(t);
  const pan = tween(t, NOTES.push, 0, 1, GLIDE);
  const pressed =
    tween(t, [NOTES.press[0], NOTES.press[0] + 0.08], 0, 1) * tween(t, [NOTES.push[0], NOTES.push[0] + 0.15], 1, 0);
  const welcomeBlur = mix(9, 3.2, tween(t, [2.9, 3.15], 0, 1)) * (1 - tween(t, UNFOLD.leftFocus, 0, 1));
  const screen = <WideScreen pan={pan} pressed={pressed} welcomeBlur={welcomeBlur} />;
  const shadow = mix(0.14, 0.22, open) * arrive;
  const halves = open;
  const shadowCentre = centreX - (PANEL.width * scale * halves) / 2;
  const shadowWidth = PANEL.width * scale * (1 + halves) * 0.92;

  return (
    <AbsoluteFill
      style={{
        transform: `translate(360px, 450px) scale(${camera.scale}) translate(${-camera.focusX}px, ${-camera.focusY}px)`,
        transformOrigin: "0 0",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          transform: `translate3d(${(shadowCentre - shadowWidth / 2).toFixed(3)}px, ${(centreY + (PANEL.height * scale) / 2 - 14).toFixed(3)}px, 0)`,
          width: shadowWidth,
          height: 36 * scale,
          borderRadius: "50%",
          background: `rgba(30, 30, 25, ${shadow})`,
          filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          perspective: 1600,
          perspectiveOrigin: `${centreX}px ${centreY}px`,
          filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: CLOSED.rest.x - PANEL.width / 2,
            top: CLOSED.rest.y - PANEL.height / 2,
            width: PANEL.width,
            height: PANEL.height,
            transformStyle: "preserve-3d",
            transform: `translate3d(${(centreX - CLOSED.rest.x).toFixed(3)}px, ${(centreY - CLOSED.rest.y).toFixed(3)}px, 0) scale(${scale}) rotateZ(${rotateZ}deg) rotateY(${rotateY}deg)`,
          }}
        >
          <InnerHalf side="right" screen={screen} />
          <BackFace side="right" />
          <Edges roundLeft={false} />
          <div
            style={{
              position: "absolute",
              left: -PANEL.width,
              top: 0,
              width: PANEL.width,
              height: PANEL.height,
              transformStyle: "preserve-3d",
              transformOrigin: "right center",
              transform: `translateZ(${DEPTH / 2}px) rotateY(${hinge}deg) translateZ(${-DEPTH / 2}px)`,
            }}
          >
            <InnerHalf side="left" screen={screen} />
            <Face style={{ transform: `rotateY(180deg) translateZ(${DEPTH / 2}px)` }}>
              <OuterFace />
            </Face>
            <Edges roundLeft />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
