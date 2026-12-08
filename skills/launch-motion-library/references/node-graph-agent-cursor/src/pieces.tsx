import React from "react";
import {AbsoluteFill, Easing, interpolate} from "remotion";
import {CANVAS, DISPLAY, INK, LILAC, LINE, NODE, SANS, YELLOW} from "./theme";

export const ease = Easing.bezier(0.16, 1, 0.3, 1);

export function clampFade(frame: number, a: number, b: number) {
  return interpolate(frame, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function Grid({children}: {children?: React.ReactNode}) {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: CANVAS,
        backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`,
        backgroundSize: "92px 92px",
        overflow: "hidden",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

export function Mark({
  size = 28,
  color = INK,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="10" />
      <circle cx="32" cy="32" r="7" fill={color} />
    </svg>
  );
}

export function Wordmark({
  color,
  height = 120,
}: {
  color: string;
  height?: number;
}) {
  return (
    <div
      style={{
        height,
        fontFamily: DISPLAY,
        fontSize: height * 0.82,
        lineHeight: `${height}px`,
        letterSpacing: "-0.07em",
        color,
        transform: "skewX(-12deg)",
        whiteSpace: "nowrap",
      }}
    >
      Product
    </div>
  );
}

export function Chip({
  kind,
  scale = 1,
  style,
}: {
  kind: "agent" | "you";
  scale?: number;
  style?: React.CSSProperties;
}) {
  const agent = kind === "agent";
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: agent ? YELLOW : LILAC,
        color: INK,
        transform: `skewX(-16deg) scale(${scale})`,
        transformOrigin: "center",
        borderRadius: 16,
        padding: agent ? "10px 16px 10px 12px" : "10px 18px",
        fontFamily: SANS,
        fontWeight: 800,
        letterSpacing: "0.08em",
        fontSize: 26,
        boxShadow: "0 12px 28px rgba(0,0,0,0.28)",
        ...style,
      }}
    >
      <div
        style={{
          transform: "skewX(16deg)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        {agent ? <Mark size={30} /> : null}
        <span>{agent ? "AGENT" : "YOU"}</span>
      </div>
    </div>
  );
}

export function Tail({
  color,
  rotate = -30,
}: {
  color: string;
  rotate?: number;
}) {
  return (
    <div
      style={{
        width: 0,
        height: 0,
        borderLeft: "14px solid transparent",
        borderRight: "14px solid transparent",
        borderBottom: `22px solid ${color}`,
        transform: `rotate(${rotate}deg)`,
      }}
    />
  );
}

export function Shoe({
  variant = "white",
  width = 280,
}: {
  variant?: "white" | "color";
  width?: number;
}) {
  const upper = variant === "white" ? "#F7F7F7" : "#E4DCC4";
  const panel = variant === "white" ? "#E4E4E4" : "#7F8A62";
  const dark = variant === "white" ? "#C8C8C8" : "#24262A";
  const sole = variant === "white" ? "#FBFBFB" : "#D9D0EE";
  const lug = variant === "white" ? "#D0D0D0" : "#AA98CC";
  const lace = variant === "white" ? "#BDBDBD" : "#1C1E22";
  return (
    <svg width={width} viewBox="0 0 400 210" aria-hidden>
      <ellipse cx="210" cy="192" rx="140" ry="12" fill="rgba(0,0,0,0.22)" />
      <path
        d="M58 158h292c16 0 26 8 24 18-2 12-16 18-34 18H78c-22 0-36-8-36-20 0-10 6-16 16-16z"
        fill={sole}
      />
      {Array.from({length: 9}, (_, i) => (
        <rect key={i} x={72 + i * 30} y={178} width="16" height="10" rx="2" fill={lug} />
      ))}
      <path
        d="M86 160V108Q86 74 132 72H190Q220 36 268 50Q330 34 364 78Q398 112 388 152L86 160Z"
        fill={upper}
      />
      <path d="M236 68Q332 46 364 88Q396 120 386 154H258Q252 108 236 68Z" fill={panel} />
      <path d="M86 160V108Q64 114 66 142Q68 160 86 160Z" fill={dark} />
      <path d="M118 92Q142 74 176 82Q164 112 122 116Q108 108 118 92Z" fill="#17191C" />
      <path d="M156 100h78M152 118h86M150 136h88" stroke={lace} strokeWidth="5" strokeLinecap="round" />
      <path d="M190 74Q216 44 246 60L220 96Q198 100 190 74Z" fill={panel} />
    </svg>
  );
}

export function Sole({width = 260}: {width?: number}) {
  return (
    <svg width={width} viewBox="0 0 220 340" aria-hidden>
      <path d="M70 18h80c28 0 48 18 48 48v170c0 46-28 86-88 86S22 282 22 236V66C22 36 42 18 70 18z" fill="#D5CCEA" />
      <path d="M78 36h64c18 0 32 12 32 34v150c0 36-22 66-64 66s-64-30-64-66V70c0-22 14-34 32-34z" fill="#E7E0C8" />
      {Array.from({length: 8}, (_, row) =>
        Array.from({length: 3}, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={46 + col * 44}
            y={52 + row * 34}
            width="26"
            height="16"
            rx="4"
            fill="#B7A6D6"
          />
        )),
      )}
    </svg>
  );
}

export function SendButton() {
  return (
    <div
      style={{
        width: 84,
        height: 84,
        borderRadius: 22,
        background: YELLOW,
        color: INK,
        display: "grid",
        placeItems: "center",
        fontSize: 42,
        fontWeight: 700,
      }}
    >
      ↑
    </div>
  );
}

export function NodeCard({
  title,
  x,
  y,
  w,
  h,
  children,
  border = "#3A3A3A",
  dashed = false,
  opacity = 1,
}: {
  title?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  children?: React.ReactNode;
  border?: string;
  dashed?: boolean;
  opacity?: number;
}) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        opacity,
        background: dashed ? "rgba(28,32,16,0.45)" : NODE,
        border: `${dashed ? 1.5 : 1}px ${dashed ? "dashed" : "solid"} ${border}`,
        borderRadius: 16,
        color: "#F2F2F2",
        boxShadow: dashed ? "none" : "0 16px 36px rgba(0,0,0,0.35)",
        overflow: "hidden",
        fontFamily: SANS,
      }}
    >
      {title ? (
        <div
          style={{
            padding: "10px 12px 0",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          {title}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function Port({
  label,
  color,
  side = "left",
}: {
  label: string;
  color: string;
  side?: "left" | "right";
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: side === "right" ? "row-reverse" : "row",
        alignItems: "center",
        gap: 8,
        fontSize: 13,
        color: "#C8C8C8",
        fontFamily: SANS,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 10,
          background: color,
          display: "inline-block",
        }}
      />
      <span>{label}</span>
    </div>
  );
}

export function Rain({
  frame,
  count = 36,
}: {
  frame: number;
  count?: number;
}) {
  return (
    <AbsoluteFill style={{pointerEvents: "none"}}>
      {Array.from({length: count}, (_, i) => {
        const x = (i * 137) % 1920;
        const y = ((i * 89 + frame * (10 + (i % 5))) % 1300) - 160;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: 1.5,
              height: 22 + (i % 4) * 8,
              background: "rgba(255,255,255,0.38)",
              transform: "rotate(12deg)",
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

export function typed(text: string, frame: number, start: number, charsPerFrame: number) {
  const count = Math.max(0, Math.floor((frame - start) * charsPerFrame));
  return text.slice(0, Math.min(text.length, count));
}
