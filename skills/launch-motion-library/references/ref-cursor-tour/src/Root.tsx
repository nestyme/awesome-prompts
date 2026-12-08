import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, POINTER, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const move = easeRange(frame, 10, 28, POINTER);
  const clicked = frame >= 42;
  const press = frame >= 40 && frame <= 45 ? 0.94 : 1;
  const confirmP = easeRange(frame, 44, 14, EXPO_OUT);

  // Bowed quadratic bezier path from (420, 760) through (860, 420) to (1210, 540)
  const t = move;
  const inv = 1 - t;
  const cx = Math.round(inv * inv * 420 + 2 * inv * t * 860 + t * t * 1210);
  const cy = Math.round(inv * inv * 760 + 2 * inv * t * 420 + t * t * 540);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "#f5f6f2",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div
        style={{
          width: 1180,
          background: "#ffffff",
          borderRadius: 28,
          padding: "44px 52px",
          boxShadow: "0 20px 56px rgba(40,30,20,0.09)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#6a6a6a", marginBottom: 8 }}>Autumn Meetup</div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#1c1c1c" }}>Reserve your seat</div>
        </div>
        <div
          style={{
            background: clicked ? "#16a34a" : "#1c1c1c",
            color: "#ffffff",
            padding: "20px 38px",
            borderRadius: 999,
            fontSize: 26,
            fontWeight: 600,
            transform: press === 1 ? "none" : `scale(${press})`,
          }}
        >
          {clicked ? "Seat Confirmed" : "Join Event"}
        </div>
      </div>

      {clicked && (
        <div
          style={{
            position: "absolute",
            bottom: 180,
            background: "#e3f6ea",
            color: "#166534",
            padding: "14px 28px",
            borderRadius: 999,
            fontSize: 24,
            fontWeight: 600,
            opacity: confirmP,
            transform: confirmP >= 1 ? "none" : `translateY(${Math.round((1 - confirmP) * 16)}px)`,
          }}
        >
          Calendar invite sent to your inbox
        </div>
      )}

      {/* Crisp vector cursor */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 32 32"
        style={{ position: "absolute", left: cx, top: cy, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.22))" }}
      >
        <path d="M5 3 L5 26 L11.5 20.5 L16.2 29 L19.6 27.2 L14.8 18.8 L23 18.2 Z" fill="#111111" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
