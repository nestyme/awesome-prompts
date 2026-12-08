import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, SOFT_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const p = easeRange(frame, 8, 52, SOFT_OUT);

  const bgShift = Math.round((p - 0.5) * -36);
  const midShift = Math.round((p - 0.5) * -90);
  const fgShift = Math.round((p - 0.5) * -170);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "#f4f3ef",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      {/* Background dot layer */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          backgroundImage: "radial-gradient(circle, rgba(28,28,28,0.14) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          transform: `translateX(${bgShift}px)`,
        }}
      />
      {/* Mid-ground card */}
      <div
        style={{
          position: "absolute",
          left: 260,
          top: 210,
          width: 720,
          background: "#ffffff",
          borderRadius: 24,
          padding: "32px 38px",
          boxShadow: "0 20px 52px rgba(40,30,20,0.08)",
          transform: `translateX(${midShift}px)`,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 600, color: "#767676", marginBottom: 10 }}>Upcoming Sessions</div>
        <div style={{ fontSize: 38, fontWeight: 700, color: "#1c1c1c", letterSpacing: "-0.025em" }}>Design Review Workshop</div>
        <div style={{ fontSize: 22, color: "#555555", marginTop: 12 }}>Thursday at 18:00 in Main Hall</div>
      </div>
      {/* Foreground card moving faster for spatial depth */}
      <div
        style={{
          position: "absolute",
          right: 210,
          bottom: 190,
          width: 660,
          background: "#1c1c1c",
          color: "#ffffff",
          borderRadius: 24,
          padding: "32px 38px",
          boxShadow: "0 28px 64px rgba(15,15,15,0.22)",
          transform: `translateX(${fgShift}px)`,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 600, color: "#7ef5b2", marginBottom: 8 }}>Confirmed Attendees</div>
        <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>148 guests ready</div>
        <div style={{ fontSize: 21, color: "#cccccc", marginTop: 10 }}>Foreground layers glide faster than background cards</div>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
