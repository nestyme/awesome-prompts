import { AbsoluteFill } from "remotion";

import { mix, tween } from "../motion";
import { LOCK_SIZE, LockScreen } from "../screens/lock";
import { TENT } from "../timeline";

const BEZEL = 8;
const LIME_CASE = "#b3cc52";
const RIM = "#c9cac3";

/**
 * The phone stood up as a tent, its lock screen recording a meeting. Two halves hinged along the top:
 * the front leans back to face the camera, the back, in its lime case, shows down the left side.
 */
export function TentScene({ t }: { t: number }) {
  if (t < TENT.move[0] || t >= TENT.out) return null;
  const p = tween(t, TENT.move, 0, 1, (q) => q);
  const width = LOCK_SIZE.width + BEZEL * 2;
  const height = LOCK_SIZE.height + BEZEL * 2;
  const x = 405;
  const y = 438;
  const lean = 30;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: x - width * 0.62,
          top: y + height * 0.48,
          width: width * 1.15,
          height: 50,
          borderRadius: "50%",
          background: "rgba(30,30,25,0.22)",
          filter: "blur(22px)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, perspective: 1300, perspectiveOrigin: `${x - 140}px ${y + 30}px` }}>
        <div
          style={{
            position: "absolute",
            left: x - width / 2,
            top: y - height / 2,
            width,
            height,
            transformStyle: "preserve-3d",
            transform: `rotateY(${mix(26, 22, p)}deg)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 0",
              transform: `rotateX(${-lean}deg)`,
              borderRadius: 22,
              background: LIME_CASE,
              boxShadow: `inset 0 0 0 3px ${RIM}, inset 0 0 40px rgba(60,80,0,0.25)`,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 0",
              transform: `rotateX(${lean}deg)`,
              borderRadius: 22,
              background: "#0b0b0c",
              boxShadow: `inset 0 0 0 3px ${RIM}, 0 0 0 1px #8f908a`,
              overflow: "hidden",
            }}
          >
            <div style={{ position: "absolute", left: BEZEL, top: BEZEL, borderRadius: 16, overflow: "hidden" }}>
              <LockScreen t={t} />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
