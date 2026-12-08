import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = easeRange(frame, 10, 38, EXPO_OUT);
  const pathLen = 1120;
  const dashOffset = Math.round(pathLen * (1 - draw));
  const badgePop = easeRange(frame, 44, 14, EXPO_OUT);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: "#f7f6f2",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      <div
        style={{
          width: 1320,
          background: "#ffffff",
          borderRadius: 28,
          padding: "44px 52px",
          boxShadow: "0 20px 54px rgba(40,30,20,0.09)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#767676" }}>Weekly Active Members</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#1c1c1c", letterSpacing: "-0.025em" }}>Steady retention across chapters</div>
          </div>
          <div
            style={{
              background: "#e3f6ea",
              color: "#166534",
              padding: "12px 24px",
              borderRadius: 999,
              fontSize: 24,
              fontWeight: 700,
              opacity: badgePop,
              transform: badgePop >= 1 ? "none" : `translateY(${Math.round((1 - badgePop) * 14)}px)`,
            }}
          >
            +38% this month
          </div>
        </div>
        <svg width="1216" height="340" viewBox="0 0 1216 340">
          <line x1="0" y1="290" x2="1216" y2="290" stroke="#e5e2da" strokeWidth="2" />
          <line x1="0" y1="190" x2="1216" y2="190" stroke="#f0ede6" strokeWidth="2" />
          <line x1="0" y1="90" x2="1216" y2="90" stroke="#f0ede6" strokeWidth="2" />
          <path
            d="M 24 265 C 210 250, 320 210, 470 185 C 640 155, 790 140, 960 95 C 1060 70, 1130 58, 1190 42"
            fill="none"
            stroke="#128f86"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={pathLen}
            strokeDashoffset={dashOffset}
          />
          {draw > 0.96 && <circle cx="1190" cy="42" r="11" fill="#128f86" stroke="#ffffff" strokeWidth="4" />}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
