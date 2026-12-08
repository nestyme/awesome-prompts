import React from "react";
import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { easeRange, EXPO_OUT } from "./clock";

const { fontFamily } = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["latin"] });

export const Film: React.FC = () => {
  const frame = useCurrentFrame();
  const isMacro = frame >= 34;
  const lift = easeRange(frame, 34, 18, EXPO_OUT);

  return (
    <AbsoluteFill
      style={{
        fontFamily,
        background: isMacro ? "#fdfdfd" : "#f3ecfd",
        justifyContent: "center",
        alignItems: "center",
        textRendering: "geometricPrecision",
      }}
    >
      {!isMacro ? (
        <div
          style={{
            width: 1180,
            background: "#ffffff",
            borderRadius: 26,
            padding: "40px 48px",
            boxShadow: "0 18px 48px rgba(42,20,80,0.10)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#7a6896", marginBottom: 8 }}>Workspace Overview</div>
            <div style={{ fontSize: 42, fontWeight: 700, color: "#111111" }}>Publish community invite</div>
          </div>
          <div style={{ background: "#111111", color: "#ffffff", padding: "18px 34px", borderRadius: 999, fontSize: 24, fontWeight: 600 }}>
            Send Invite
          </div>
        </div>
      ) : (
        <div
          style={{
            background: "#111111",
            color: "#ffffff",
            padding: "46px 86px",
            borderRadius: 999,
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            boxShadow: "0 30px 70px rgba(0,0,0,0.20)",
            transform: lift >= 1 ? "none" : `translateY(${Math.round((1 - lift) * 44)}px)`,
          }}
        >
          Send Invite
        </div>
      )}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={30} durationInFrames={90} />
);
