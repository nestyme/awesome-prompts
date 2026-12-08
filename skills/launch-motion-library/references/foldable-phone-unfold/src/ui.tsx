import type { CSSProperties, ReactNode } from "react";

import { SANS, SERIF, SERIF_WIDEN } from "./fonts";

/**
 * The app's interface atoms: serif titles, the right rail, the "Ask anything" pill and the lime plus.
 * Sizes are in the screen's own pixels.
 */
export const INK = "#232323";
export const MUTED = "#8d8f8a";
export const FAINT = "#b9bab5";
export const SCREEN = "#f6f7f3";
export const LIME = "#b7ca5d";
export const EVENT_BLUE = "#97bdd4";

type IconProps = { size: number; color?: string; stroke?: number };

function Svg({ size, children, color = INK, stroke = 1.6 }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export const PhoneIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 7.2 7.2L16 14.5l4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Svg>
);
export const SearchIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx={11} cy={11} r={6.5} />
    <path d="m16 16 4.5 4.5" />
  </Svg>
);
export const FolderIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17.5Z" />
    <path d="M3.5 10h17" />
  </Svg>
);
export const FolderPlusIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M3.5 6.5a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 17.5Z" />
    <path d="M12 11v5M9.5 13.5h5" />
  </Svg>
);
export const ClipIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M20 11.5 12.5 19a4.5 4.5 0 0 1-6.4-6.4l8-8a3 3 0 0 1 4.2 4.2l-8 8a1.5 1.5 0 0 1-2.1-2.1l7.3-7.3" />
  </Svg>
);
export const CalendarIcon = (props: IconProps) => (
  <Svg {...props}>
    <rect x={4} y={5} width={16} height={15} rx={2} />
    <path d="M4 10h16M8.5 3v4M15.5 3v4" />
  </Svg>
);
export const DocIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z" />
    <path d="M14 3.5V8h4" />
  </Svg>
);
export const ChatIcon = (props: IconProps) => (
  <Svg {...props}>
    <path d="M12 4c4.7 0 8.5 3.3 8.5 7.4 0 4.1-3.8 7.4-8.5 7.4-1 0-2-.1-2.9-.4L4.5 20l1.2-3.6c-1.4-1.3-2.2-3-2.2-5C3.5 7.3 7.3 4 12 4Z" />
  </Svg>
);
export const ChevronLeft = (props: IconProps) => (
  <Svg {...props}>
    <path d="m14.5 6-6 6 6 6" />
  </Svg>
);
export const ChevronRight = (props: IconProps) => (
  <Svg {...props}>
    <path d="m9.5 6 6 6-6 6" />
  </Svg>
);
export const ChevronDown = (props: IconProps) => (
  <Svg {...props}>
    <path d="m6 9.5 6 6 6-6" />
  </Svg>
);
export const ClockIcon = (props: IconProps) => (
  <Svg {...props}>
    <circle cx={12} cy={12} r={8} />
    <path d="M12 8v4.5l3 1.5" />
  </Svg>
);

/** The record button: three short level bars in a ring. */
export function ListenButton({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        border: `${size * 0.06}px solid ${INK}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff",
      }}
    >
      <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 24 24" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
        <path d="M7 9v6M12 5v14M17 9v6" />
      </svg>
    </div>
  );
}

/** A person, as a neutral initial in a tinted circle. */
export function Initials({
  letter,
  size,
  tint = "#d9dccb",
  radius,
}: {
  letter: string;
  size: number;
  tint?: string;
  radius?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? size / 2,
        background: tint,
        color: "#3b3b38",
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: size * 0.46,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flex: "none",
      }}
    >
      {letter}
    </div>
  );
}

/** A note's icon: a person's initial in a circle, or a serif letter on a pastel tile. */
export type NoteIcon = { person: string; tint: string } | { letter: string; tint: string };

export function NoteTile({ icon, size }: { icon: NoteIcon; size: number }) {
  if ("person" in icon) return <Initials letter={icon.person} tint={icon.tint} size={size} />;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.24,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: icon.tint,
        fontFamily: SERIF,
        fontSize: size * 0.56,
        color: "#3b3b38",
      }}
    >
      {icon.letter}
    </div>
  );
}

/** The column at the screen's right edge: time, the record ring, files, and a pill of three. */
export function Rail({ scale = 1, withFolder = true }: { scale?: number; withFolder?: boolean }) {
  const s = scale;
  const pill: CSSProperties = {
    width: 27 * s,
    borderRadius: 14 * s,
    background: "#fff",
    boxShadow: `0 ${1.5 * s}px ${6 * s}px rgba(0,0,0,0.07)`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: `${6 * s}px 0`,
    gap: 9 * s,
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7 * s }}>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 9 * s, color: "#111" }}>9:41</div>
      <ListenButton size={22 * s} />
      {withFolder ? (
        <div style={{ ...pill, padding: `${4 * s}px 0`, marginTop: 3 * s }}>
          <FolderIcon size={14 * s} color="#555" />
        </div>
      ) : null}
      <div style={{ ...pill, marginTop: 3 * s }}>
        <PhoneIcon size={13 * s} color="#555" />
        <SearchIcon size={13 * s} color="#555" />
        <Initials letter="A" size={17 * s} />
      </div>
    </div>
  );
}

export function AskPill({ width, height, label = "Ask anything" }: { width: number; height: number; label?: string }) {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: height / 2,
        background: "rgba(255,255,255,0.96)",
        boxShadow: `0 ${height * 0.12}px ${height * 0.5}px rgba(0,0,0,0.08)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: height * 0.16,
        fontFamily: SANS,
        fontSize: height * 0.27,
        color: "#3a3a3a",
      }}
    >
      <ChatIcon size={height * 0.38} color="#444" stroke={1.8} />
      {label}
    </div>
  );
}

export function PlusButton({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: LIME,
        boxShadow: `0 ${size * 0.08}px ${size * 0.3}px rgba(120,140,40,0.35)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width={size * 0.36} height={size * 0.36} viewBox="0 0 24 24" stroke="#1d2410" strokeWidth={2.4} strokeLinecap="round">
        <path d="M12 4v16M4 12h16" />
      </svg>
    </div>
  );
}

/** A serif title, widened, growing from its left edge. */
export function Title({
  children,
  size,
  color = INK,
  style,
}: {
  children: ReactNode;
  size: number;
  color?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: SERIF,
        fontSize: size,
        color,
        whiteSpace: "nowrap",
        transform: `scaleX(${SERIF_WIDEN})`,
        transformOrigin: "left center",
        lineHeight: 1.1,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Fades a list out under the "Ask anything" pill. */
export const LIST_FADE = "linear-gradient(to bottom, #000 0%, #000 78%, transparent 96%)";
