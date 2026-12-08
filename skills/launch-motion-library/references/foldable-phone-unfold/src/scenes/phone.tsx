import { AbsoluteFill } from "remotion";

import { GLIDE, mix, tween } from "../motion";
import { PHONE_NOTE_SIZE, PhoneNoteScreen } from "../screens/phone-note";
import { PHONE } from "../timeline";

const BEZEL = 15;
const RADIUS = 44;

/** The folded phone, one screen up, drifting into place and straightening as it goes. */
export function PhoneScene({ t }: { t: number }) {
  if (t < PHONE.move[0] || t >= PHONE.out) return null;
  const p = tween(t, PHONE.move, 0, 1, GLIDE);
  const width = PHONE_NOTE_SIZE.width + BEZEL * 2;
  const height = PHONE_NOTE_SIZE.height + BEZEL * 2;
  const x = mix(338, 378, p);
  const y = mix(478, 446, p);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 338 - width / 2 + 30,
          top: 478 + height / 2 - 30,
          transform: `translate3d(${(x - 338).toFixed(3)}px, ${(y - 478).toFixed(3)}px, 0)`,
          width: width * 0.9,
          height: 46,
          borderRadius: "50%",
          background: "rgba(30,30,25,0.2)",
          filter: "blur(20px)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, perspective: 1500, perspectiveOrigin: `${x}px ${y}px` }}>
        <div
          style={{
            position: "absolute",
            left: 338 - width / 2,
            top: 478 - height / 2,
            width,
            height,
            borderRadius: RADIUS,
            background: "#141417",
            boxShadow: "inset 0 0 0 2px #5a5b60, inset 0 0 0 4px #1d1e22, 6px 0 0 -2px #b9bab4",
            transform: `translate3d(${(x - 338).toFixed(3)}px, ${(y - 478).toFixed(3)}px, 0) rotateX(${mix(13, 5, p)}deg) rotateY(${mix(-17, -7, p)}deg) rotateZ(${mix(5, 1.5, p)}deg) scale(${mix(1.02, 0.98, p)})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: BEZEL,
              top: BEZEL,
              borderRadius: RADIUS - BEZEL + 2,
              overflow: "hidden",
            }}
          >
            <PhoneNoteScreen />
          </div>
          {[0.28, 0.4, 0.62].map((at) => (
            <div
              key={at}
              style={{
                position: "absolute",
                right: -4,
                top: height * at,
                width: 3,
                height: 34,
                borderRadius: 2,
                background: "#9d9e99",
              }}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}
