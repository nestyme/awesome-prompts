import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, GLIDE } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

const Card: React.FC<{ title: string; subtitle: string; badge: string; accent: string }> = ({
  title, subtitle, badge, accent,
}) => (
  <div
    style={{
      width: 1120,
      background: "#ffffff",
      borderRadius: 28,
      padding: "44px 52px",
      boxShadow: "0 18px 50px rgba(40, 20, 10, 0.08), 0 1px 0 rgba(0,0,0,0.04)",
      display: "flex",
      flexDirection: "column",
      gap: 20,
      textRendering: "geometricPrecision",
    }}
  >
    <div style={{ display: "inline-flex", alignSelf: "flex-start", padding: "8px 18px", borderRadius: 999, background: accent, color: "#ffffff", fontSize: 18, fontWeight: 600 }}>
      {badge}
    </div>
    <div style={{ fontSize: 54, fontWeight: 700, letterSpacing: "-0.03em", color: "#111111", lineHeight: 1.08 }}>
      {title}
    </div>
    <div style={{ fontSize: 26, fontWeight: 400, color: "#555555", lineHeight: 1.4 }}>
      {subtitle}
    </div>
  </div>
);

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const p = easeRange(frame, 24, 24, GLIDE);
  const shift = Math.round(p * 1920);

  return (
    <AbsoluteFill style={{ fontFamily, background: "#f7f6f3", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          background: "radial-gradient(120% 100% at 50% 0%, #ffffff 0%, #fcede5 100%)",
          justifyContent: "center",
          alignItems: "center",
          transform: shift === 0 ? "none" : `translateX(${-shift}px)`,
        }}
      >
        <Card badge="Schedule" title="Events planned in one view" subtitle="Keep hosts, rooms, and guest lists aligned without extra sheets" accent="#f26b1d" />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "radial-gradient(120% 100% at 50% 0%, #ffffff 0%, #e6fbef 100%)",
          justifyContent: "center",
          alignItems: "center",
          transform: shift === 1920 ? "none" : `translateX(${1920 - shift}px)`,
        }}
      >
        <Card badge="Live" title="Updates reach everyone at once" subtitle="One clean horizontal slide carries the viewer cleanly into the next beat" accent="#16a34a" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
