import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["400", "600", "700"], subsets: ["latin"] });

const ROWS = [
  { title: "Product Founders Dinner", meta: "Thursday 19:00", tag: "32 going", bg: "#e3f6ea", fg: "#166534" },
  { title: "Design Systems Clinic", meta: "Monday 17:30", tag: "19 going", bg: "#f3ecfd", fg: "#5b21b6" },
  { title: "New Member Coffee", meta: "Wednesday 09:00", tag: "45 going", bg: "#fcede5", fg: "#9a3412" },
];

export const Film: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "#fafafa",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div style={{ width: 1080, display: "flex", flexDirection: "column", gap: 22 }}>
        {ROWS.map((row, i) => {
          const p = easeRange(frame, 10 + i * 6, 16, EXPO_OUT);
          const y = Math.round((1 - p) * 44);
          return (
            <div
              key={row.title}
              style={{
                background: "#ffffff",
                borderRadius: 22,
                padding: "26px 34px",
                boxShadow: "0 14px 40px rgba(40,20,10,0.07), 0 1px 0 rgba(0,0,0,0.04)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: p,
                transform: p >= 1 ? "none" : `translateY(${y}px)`,
              }}
            >
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, color: "#111111" }}>{row.title}</div>
                <div style={{ fontSize: 21, color: "#666666", marginTop: 6 }}>{row.meta}</div>
              </div>
              <div style={{ background: row.bg, color: row.fg, padding: "10px 22px", borderRadius: 999, fontSize: 20, fontWeight: 600 }}>
                {row.tag}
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
