import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

const LINES = ["Every member in one home", "Zero scattered threads"];

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const barP = easeRange(frame, 6, 18, EXPO_OUT);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "radial-gradient(110% 100% at 50% 0%, #ffffff 0%, #f3f2ee 100%)",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: Math.round(barP * 84),
            height: 6,
            borderRadius: 999,
            background: "#128f86",
            marginBottom: 8,
          }}
        />
        {LINES.map((line, i) => {
          const p = easeRange(frame, 12 + i * 7, 18, EXPO_OUT);
          const y = Math.round((1 - p) * 110);
          return (
            <div key={line} style={{ overflow: "hidden", paddingBottom: 10 }}>
              <div
                style={{
                  fontSize: 82,
                  fontWeight: 700,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.08,
                  color: i === 0 ? "#111111" : "#128f86",
                  transform: p >= 1 ? "none" : `translateY(${y}px)`,
                }}
              >
                {line}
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
