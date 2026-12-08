import type { ReactNode } from "react";

import { SERIF, UI } from "./fonts";
import { Mark } from "./mark";

export const KEY = { height: 323, width: 282, wide: 463, gap: 15, radius: 54 } as const;

/** Where a key's top face sits inside its base: a thick skirt at the bottom and left reads as depth. */
const FACE = { left: 28, right: 14, top: 6, bottom: 79, radius: 44 } as const;

type Palette = { base: string; face: string; print: string };

const LIME: Palette = { base: "#8f9d4a", face: "#d0eb49", print: "#2d2d2f" };
const GREY: Palette = { base: "#bcbdbb", face: "#d3d4d2", print: "#2d2d2f" };

/** A scrap of a printed page on the key's skirt: oversized serif letters, ruled lines and a column of tiny type. */
function SkirtPrint({
  width,
  height,
  print,
  variant,
}: {
  width: number;
  height: number;
  print: string;
  variant: number;
}) {
  const glyphs = [
    { char: "n", x: -0.08, y: 0.92, size: 0.55, rotate: -90 },
    { char: "e", x: 0.42, y: 1.04, size: 0.42, rotate: -90 },
    { char: "a", x: 0.1, y: 1.18, size: 0.5, rotate: 0 },
    { char: "g", x: 0.7, y: 1.1, size: 0.4, rotate: 0 },
  ];
  const lines = Array.from({ length: 9 }, (_, index) => index);
  return (
    <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
      {lines.map((line) => (
        <line
          key={line}
          x1={0}
          x2={width}
          y1={height * (0.12 + line * 0.11)}
          y2={height * (0.12 + line * 0.11) - (variant % 2 === 0 ? 0 : width * 0.35)}
          stroke={print}
          strokeOpacity={0.16}
          strokeWidth={1.2}
        />
      ))}
      {glyphs
        .filter((_, index) => (index + variant) % 2 === 0 || index === variant % glyphs.length)
        .map((glyph, index) => (
          <text
            key={index}
            x={width * glyph.x}
            y={height * glyph.y}
            fontFamily={SERIF}
            fontSize={height * glyph.size}
            fill={print}
            transform={`rotate(${glyph.rotate} ${width * glyph.x} ${height * glyph.y})`}
          >
            {glyph.char}
          </text>
        ))}
      <text
        x={width * 0.86}
        y={height * 0.55}
        fontFamily={SERIF}
        fontSize={7}
        fill={print}
        fillOpacity={0.7}
        transform={`rotate(90 ${width * 0.86} ${height * 0.55})`}
      >
        your notes keep every word you say
      </text>
    </svg>
  );
}

type KeycapProps = {
  width: number;
  /** How far the cap is held down, in pixels. */
  press?: number;
  lime?: boolean;
  symbol?: string;
  label?: string;
  variant?: number;
};

export function Keycap({ width, press = 0, lime = false, symbol, label, variant = 0 }: KeycapProps) {
  const palette = lime ? LIME : GREY;
  const faceWidth = width - FACE.left - FACE.right;
  const faceHeight = KEY.height - FACE.top - FACE.bottom;
  let content: ReactNode = null;
  if (lime) {
    content = (
      <>
        <div style={{ position: "absolute", left: faceWidth * 0.17, top: faceHeight * 0.14 }}>
          <Mark size={faceWidth * 0.66} id="key" />
        </div>
        <div
          style={{
            position: "absolute",
            right: faceWidth * 0.07,
            bottom: faceHeight * 0.03,
            fontFamily: SERIF,
            fontSize: 38,
            color: palette.print,
          }}
        >
          fn
        </div>
      </>
    );
  } else {
    content = (
      <>
        <div style={{ position: "absolute", left: 32, top: 26, fontSize: 40, color: "#2d2d2f", fontFamily: UI }}>
          {symbol}
        </div>
        <div
          style={{
            position: "absolute",
            left: 32,
            bottom: 34,
            fontSize: 41,
            letterSpacing: "-0.01em",
            color: "#1f1f21",
            fontFamily: UI,
          }}
        >
          {label}
        </div>
      </>
    );
  }
  return (
    <div style={{ position: "relative", width, height: KEY.height }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: KEY.radius,
          background: palette.base,
          overflow: "hidden",
        }}
      >
        <SkirtPrint width={width} height={KEY.height} print={palette.print} variant={variant} />
      </div>
      <div
        style={{
          position: "absolute",
          left: FACE.left,
          top: FACE.top + press,
          width: faceWidth,
          height: faceHeight,
          borderRadius: FACE.radius,
          background: palette.face,
          boxShadow: `0 ${2 + press * 0.1}px 0 rgba(0,0,0,0.06)`,
        }}
      >
        {content}
      </div>
    </div>
  );
}
