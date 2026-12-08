import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, SOFT_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const p = easeRange(frame, 8, 28, SOFT_OUT);

  const rx = ((1 - p) * 8).toFixed(2);
  const ry = ((1 - p) * -6).toFixed(2);
  const ty = Math.round((1 - p) * 42);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "radial-gradient(100% 100% at 50% 0%, #ffffff 0%, #f1f2ed 100%)",
        justifyContent: "center",
        alignItems: "center",
        perspective: 1400,
        textRendering: "geometricPrecision",
      }}
    >
      <div
        style={{
          width: 1120,
          background: "#ffffff",
          borderRadius: 28,
          padding: "46px 56px",
          boxShadow: "0 26px 68px rgba(40,30,20,0.12), 0 2px 6px rgba(40,30,20,0.05)",
          transform: p >= 1 ? "none" : `rotateX(${rx}deg) rotateY(${ry}deg) translateY(${ty}px)`,
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 600, color: "#128f86", marginBottom: 12 }}>Member Directory</div>
        <div style={{ fontSize: 50, fontWeight: 700, color: "#1c1c1c", letterSpacing: "-0.03em", lineHeight: 1.1 }}>
          Settles completely flat before the viewer reads
        </div>
        <div style={{ fontSize: 25, color: "#555555", marginTop: 18, lineHeight: 1.45 }}>
          Brief perspective tilt gives physical weight on entry and drops to identity transform during the hold
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
