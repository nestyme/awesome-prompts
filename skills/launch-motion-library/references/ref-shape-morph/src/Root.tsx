import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const m = easeRange(frame, 18, 22, EXPO_OUT);
  const contentP = easeRange(frame, 32, 14, EXPO_OUT);

  const w = Math.round(320 + m * 760);
  const h = Math.round(88 + m * 312);
  const r = Math.round(44 - m * 16);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "radial-gradient(100% 100% at 50% 20%, #ffffff 0%, #f3ecfd 100%)",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div
        style={{
          width: w,
          height: h,
          borderRadius: r,
          background: "#ffffff",
          boxShadow: "0 22px 58px rgba(42,20,80,0.12)",
          padding: "28px 36px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: m > 0.5 ? "space-between" : "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 34, height: 34, borderRadius: 999, background: "#7c3aed", flexShrink: 0 }} />
          <div style={{ fontSize: 28, fontWeight: 700, color: "#2a1450", whiteSpace: "nowrap" }}>New Member Welcome</div>
        </div>
        {m > 0.35 && (
          <div style={{ opacity: contentP, display: "flex", flexDirection: "column", gap: 14, marginTop: 18 }}>
            <div style={{ fontSize: 38, fontWeight: 700, color: "#111111", letterSpacing: "-0.025em" }}>
              Introduce yourself to the chapter
            </div>
            <div style={{ fontSize: 24, color: "#555555", lineHeight: 1.4 }}>
              Compact trigger pills morph smoothly into full interactive cards without a jarring page reload
            </div>
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
