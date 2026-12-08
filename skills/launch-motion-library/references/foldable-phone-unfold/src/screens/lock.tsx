import { SANS, SERIF, SERIF_WIDEN } from "../fonts";
import { Mark } from "../mark";
import { noise } from "../motion";
import { ClockIcon, LIME } from "../ui";

/** The phone stood as a tent, its lock screen recording a meeting. */
export const LOCK_SIZE = { width: 410, height: 292 } as const;

const MEETING = "Quarterly planning review";

/** Seven bars whose heights follow a smooth noise of time, so the waveform lives without audio. */
function Waveform({ t }: { t: number }) {
  const bars = [0.35, 0.6, 0.9, 0.55, 1, 0.7, 0.4];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4.5, height: 40 }}>
      {bars.map((height, index) => (
        <div
          key={index}
          style={{
            width: 5,
            height: 38 * height * (0.6 + 0.4 * Math.abs(noise(t * 7 + index * 1.3, index))),
            borderRadius: 4,
            background: LIME,
          }}
        />
      ))}
    </div>
  );
}

function RoundControl({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 22,
        height: 22,
        borderRadius: 22,
        background: "#3a3a3a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  );
}

export function LockScreen({ t }: { t: number }) {
  return (
    <div
      style={{
        position: "relative",
        width: LOCK_SIZE.width,
        height: LOCK_SIZE.height,
        background: "#050505",
        fontFamily: SANS,
        color: "#fff",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 22,
          top: 18,
          fontFamily: SERIF,
          fontSize: 54,
          transform: `scaleX(${SERIF_WIDEN})`,
          transformOrigin: "left top",
          letterSpacing: "-0.01em",
        }}
      >
        10:39
      </div>
      <div style={{ position: "absolute", left: 26, top: 140, display: "flex", gap: 7 }}>
        <div style={{ width: 2, height: 28, background: "#6fcf97", borderRadius: 2 }} />
        <div>
          <div style={{ fontSize: 8.8, fontWeight: 600 }}>{MEETING}</div>
          <div style={{ fontSize: 7.2, color: "#9a9a9a", marginTop: 3 }}>10:30, 5 attendees</div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 194,
          display: "flex",
          alignItems: "center",
          gap: 5,
          fontSize: 7.4,
          color: "#8a8a8a",
        }}
      >
        <ClockIcon size={9} color="#8a8a8a" />
        Ends in 9 mins
      </div>
      <div style={{ position: "absolute", left: 186, top: 128, display: "flex", flexDirection: "column", gap: 4 }}>
        {[0, 1, 2, 3].map((index) => (
          <div key={index} style={{ width: 2, height: index === 0 ? 9 : 5, background: index === 0 ? "#fff" : "#666" }} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 24, top: 252, display: "flex", alignItems: "center", gap: 5 }}>
        <Mark size={20} color={LIME} id="lock" />
        <span style={{ fontFamily: SERIF, fontSize: 21 }}>16</span>
        <span style={{ fontSize: 6.2, lineHeight: 1.2 }}>
          March
          <br />
          <span style={{ color: "#9a9a9a" }}>Mon</span>
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 198,
          top: 10,
          width: 202,
          height: 272,
          borderRadius: 24,
          background: "#1b1b1c",
        }}
      >
        <div style={{ position: "absolute", top: 21, left: 0, right: 0, textAlign: "center", fontSize: 6.6, color: "#8d8d8d" }}>
          Taking Notes
        </div>
        <div style={{ position: "absolute", top: 33, left: 0, right: 0, textAlign: "center", fontSize: 7.6 }}>{MEETING}</div>
        <div style={{ position: "absolute", top: 116, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <Waveform t={t} />
        </div>
        <div style={{ position: "absolute", left: 50, top: 236, display: "flex", alignItems: "center", gap: 8 }}>
          <RoundControl>
            <div style={{ width: 7, height: 7, borderRadius: 1.5, background: "#fff" }} />
          </RoundControl>
          <RoundControl>
            <div style={{ display: "flex", gap: 2 }}>
              <div style={{ width: 2, height: 8, background: "#fff" }} />
              <div style={{ width: 2, height: 8, background: "#fff" }} />
            </div>
          </RoundControl>
          <span style={{ fontFamily: SERIF, fontSize: 10.5, marginLeft: 3 }}>0:01:01</span>
          <div style={{ width: 13, height: 13, borderRadius: 13, background: "#2c2c2e", marginLeft: 6 }} />
        </div>
      </div>
    </div>
  );
}
