import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = easeRange(frame, 28, 22, EXPO_OUT);

  return (
    <AbsoluteFill style={{ fontFamily, textRendering: "geometricPrecision" }}>
      <AbsoluteFill
        style={{
          background: "#fcede5",
          justifyContent: "center",
          alignItems: "center",
          opacity: 1 - fade,
        }}
      >
        <div style={{ fontSize: 78, fontWeight: 700, color: "#3e0c00", letterSpacing: "-0.035em" }}>
          Host local gatherings
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "#e6fbef",
          justifyContent: "center",
          alignItems: "center",
          opacity: fade,
        }}
      >
        <div style={{ fontSize: 78, fontWeight: 700, color: "#063f1e", letterSpacing: "-0.035em" }}>
          Keep the conversation alive
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
