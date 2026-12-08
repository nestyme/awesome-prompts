import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

const STATS = [
  { label: "Active Members", target: 2480, suffix: "" },
  { label: "Events Hosted", target: 64, suffix: "" },
  { label: "RSVP Rate", target: 94, suffix: "%" },
];

export const Film: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "#fdfdfd",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div style={{ display: "flex", gap: 36 }}>
        {STATS.map((s, i) => {
          const p = easeRange(frame, 10 + i * 6, 36, EXPO_OUT);
          const val = Math.round(p * s.target).toLocaleString("en-US");
          return (
            <div
              key={s.label}
              style={{
                width: 440,
                background: "#ffffff",
                borderRadius: 26,
                padding: "36px 40px",
                boxShadow: "0 16px 46px rgba(40,20,10,0.08), 0 1px 0 rgba(0,0,0,0.04)",
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 600, color: "#666666", marginBottom: 14 }}>{s.label}</div>
              <div
                style={{
                  fontSize: 78,
                  fontWeight: 700,
                  color: "#111111",
                  letterSpacing: "-0.03em",
                  fontVariantNumeric: "tabular-nums",
                  lineHeight: 1.05,
                }}
              >
                {val}{s.suffix}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
