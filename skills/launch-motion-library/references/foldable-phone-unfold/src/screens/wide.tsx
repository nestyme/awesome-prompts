import type { ReactNode } from "react";

import { SANS, SERIF } from "../fonts";
import {
  AskPill,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  ClipIcon,
  FAINT,
  FolderPlusIcon,
  Initials,
  INK,
  LIME,
  LIST_FADE,
  MUTED,
  type NoteIcon,
  NoteTile,
  PlusButton,
  Rail,
  SCREEN,
  Title,
} from "../ui";

/** The open phone's screen: three panes side by side, two visible at a time. */
export const WIDE_SIZE = { width: 578, height: 408 } as const;
const PANE = 290;

export const NOTE_TITLE = "Coffee catch-up";

const NOTES: { title: string; meta: string; icon: NoteIcon }[] = [
  { title: NOTE_TITLE, meta: "14:00, 2 attendees", icon: { person: "A", tint: "#e6d6c8" } },
  { title: "Daily Sync-Up", meta: "12:00, +99 attendees", icon: { letter: "S", tint: "#e4e6e0" } },
  { title: "Team Huddle", meta: "12:00, +99 attendees", icon: { letter: "D", tint: "#e3dcf3" } },
  { title: "Weekly Team Check-In", meta: "12:00, +99 attendees", icon: { person: "B", tint: "#cfe0e8" } },
  { title: "Stand-up Meeting", meta: "11:30, +99 attendees", icon: { letter: "B", tint: "#efeab0" } },
  { title: "Team Alignment Session", meta: "10:30, +99 attendees", icon: { letter: "B", tint: "#efeab0" } },
  { title: "Sprint Planning Session", meta: "9:00, 2 attendees", icon: { person: "C", tint: "#dfe8c6" } },
  { title: "Feature Review Meeting", meta: "7:45, 1 attendee", icon: { person: "D", tint: "#f0d4dc" } },
  { title: "Search core flows", meta: "7:00, 3 attendees", icon: { person: "E", tint: "#d8d4ee" } },
  { title: "Onboarding review", meta: "6:30, 2 attendees", icon: { person: "A", tint: "#e6d6c8" } },
];

const DAYS = [
  {
    day: "12",
    month: "March •",
    weekday: "Wed",
    rows: [
      { title: "Kickoff Session", time: "11:30–12:30", bar: "#b9b0e6", join: true },
      { title: "Project Sync-Up", time: "12:30–13:30", bar: "#e7cf6a" },
      { title: "Design Review", time: "15:30–16:30", bar: "#b9b0e6" },
      { title: "Innovation Hour", time: "15:30–16:30", bar: "#b9b0e6" },
    ],
  },
  {
    day: "13",
    month: "March",
    weekday: "Thu",
    rows: [
      { title: "Sales Engineering", time: "10:00–11:00", bar: "#b9b0e6", join: true },
      { title: "Release planning", time: "12:00–13:00", bar: "#e7cf6a" },
    ],
  },
];

/** Placeholder meeting notes: bold headings and two levels of bullets. */
export const NOTE_BODY: { text: string; level: 0 | 1 | 2 }[] = [
  { text: "Launch Plan Overview", level: 0 },
  { text: "Staged rollout across four weeks", level: 1 },
  { text: "Week one: core screens, colours, buttons and type", level: 2 },
  { text: "Week two: icons and small illustrations before launch", level: 2 },
  { text: "Launch day: headline type, cover art and page copy only", level: 2 },
  { text: "Two lists for the build", level: 1 },
  { text: "Must ship by the launch date", level: 2 },
  { text: "Can follow later with no fixed date", level: 2 },
  { text: "Start with screens the whole app shares, then polish each screen", level: 1 },
];

function JoinNow() {
  return (
    <div style={{ padding: "5px 11px", borderRadius: 20, background: "#252527", color: "#fff", fontSize: 8.5, fontWeight: 500 }}>
      Join Now
    </div>
  );
}

function WelcomePane() {
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: PANE, height: WIDE_SIZE.height }}>
      <Title size={16} style={{ position: "absolute", left: 33, top: 31 }}>
        Welcome back
      </Title>
      <div style={{ position: "absolute", left: 236, top: 35, display: "flex", gap: 6 }}>
        <ChevronLeft size={10} color={FAINT} />
        <ChevronRight size={10} color={MUTED} />
      </div>
      {DAYS.map((day, dayIndex) => (
        <div
          key={day.day}
          style={{
            position: "absolute",
            left: 23,
            top: 63 + dayIndex * 222,
            width: 250,
            height: 196,
            borderRadius: 12,
            background: "#fdfdfa",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
          }}
        >
          <div style={{ position: "absolute", left: 12, top: 10, display: "flex", gap: 4, alignItems: "flex-start" }}>
            <span style={{ fontFamily: SERIF, fontSize: 18, color: INK, lineHeight: 1 }}>{day.day}</span>
            <span style={{ fontSize: 6.5, color: "#555", lineHeight: 1.25 }}>
              {day.month}
              <br />
              <span style={{ color: MUTED }}>{day.weekday}</span>
            </span>
          </div>
          {day.rows.map((row, index) => (
            <div
              key={row.title}
              style={{ position: "absolute", left: 14, right: 14, top: 44 + index * 38, display: "flex", alignItems: "center" }}
            >
              <div style={{ width: 1.6, height: 20, background: row.bar, borderRadius: 1, marginRight: 9 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 8, color: INK }}>{row.title}</div>
                <div style={{ fontSize: 6.6, color: MUTED, marginTop: 1.5 }}>{row.time}</div>
              </div>
              {row.join ? <JoinNow /> : null}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function NotesPane({ pressed, active }: { pressed: number; active: boolean }) {
  return (
    <div style={{ position: "absolute", left: PANE, top: 0, width: PANE, height: WIDE_SIZE.height }}>
      <Title size={16} style={{ position: "absolute", left: 23, top: 31 }}>
        Your Notes
      </Title>
      <div style={{ position: "absolute", left: 172, top: 38, fontSize: 7.6, color: FAINT }}>Most Recent</div>
      <div style={{ position: "absolute", left: 0, top: 66, width: PANE, height: 340, maskImage: LIST_FADE }}>
        {/* The press highlight sits under the first row, so the row's text stays on top of the lime. */}
        {pressed > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 7,
              top: -3,
              width: 168,
              height: 32,
              borderRadius: 7,
              background: LIME,
              opacity: pressed,
            }}
          />
        ) : null}
        {NOTES.map((note, index) => (
          <div
            key={note.title + index}
            style={{ position: "absolute", left: 11, top: index * 36, display: "flex", alignItems: "center", gap: 7 }}
          >
            {index === 0 && active ? (
              <div style={{ position: "absolute", left: -8, width: 3.5, height: 3.5, borderRadius: 4, background: INK }} />
            ) : null}
            <NoteTile icon={note.icon} size={26} />
            <div>
              <div style={{ fontSize: 8.8, fontWeight: 600, color: INK, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
                {note.title}
              </div>
              <div style={{ fontSize: 7.2, color: MUTED, marginTop: 1.5, whiteSpace: "nowrap" }}>{note.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A meeting note's body. Shared with the folded phone's single screen. */
export function NoteBody({ items, size, width }: { items: readonly { text: string; level: 0 | 1 | 2 }[]; size: number; width: number }) {
  return (
    <div style={{ width, fontSize: size, color: "#2f2f2d", lineHeight: 1.5 }}>
      {items.map((item, index) => {
        const indent = item.level === 0 ? 0 : item.level === 1 ? size * 1.2 : size * 2.6;
        return (
          <div
            key={index}
            style={{
              display: "flex",
              paddingLeft: indent,
              marginTop: item.level === 0 && index > 0 ? size * 1.1 : size * 0.15,
              fontWeight: item.level === 0 ? 600 : 400,
              color: item.level === 0 ? INK : item.level === 2 ? "#555" : "#3a3a3a",
            }}
          >
            {item.level > 0 ? (
              <span style={{ width: size * 1.1, flex: "none", color: FAINT }}>{item.level === 1 ? "•" : "◦"}</span>
            ) : null}
            <span>{item.text}</span>
          </div>
        );
      })}
    </div>
  );
}

/** The note's header row: date chip, attendee, add to folder, attach. */
export function NoteChips({ scale }: { scale: number }) {
  const s = scale;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 * s, fontSize: 8.5 * s, color: "#444" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4 * s,
          padding: `${3 * s}px ${7 * s}px`,
          borderRadius: 7 * s,
          border: "1px solid #e2e2de",
          background: "#fff",
        }}
      >
        <CalendarIcon size={10 * s} color="#555" />
        Today 11:30
      </div>
      <Initials letter="A" tint="#e6d6c8" size={16 * s} />
      <FolderPlusIcon size={12 * s} color="#666" />
      <ClipIcon size={12 * s} color="#666" />
    </div>
  );
}

function CircleButton({ children, size }: { children: ReactNode; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size,
        background: "#fff",
        boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {children}
    </div>
  );
}

export function SharePill({ scale }: { scale: number }) {
  return (
    <div
      style={{
        padding: `${5 * scale}px ${14 * scale}px`,
        borderRadius: 30,
        background: "#2a2a2b",
        color: "#fff",
        fontSize: 10 * scale,
        fontWeight: 500,
      }}
    >
      Share
    </div>
  );
}

function DetailPane() {
  return (
    <div
      style={{
        position: "absolute",
        left: PANE * 2,
        top: 0,
        width: PANE,
        height: WIDE_SIZE.height,
        borderLeft: "1px solid #ecece8",
      }}
    >
      <div style={{ position: "absolute", left: 20, top: 8 }}>
        <CircleButton size={26}>
          <ChevronLeft size={13} color="#333" />
        </CircleButton>
      </div>
      <div style={{ position: "absolute", left: 122, top: 8 }}>
        <SharePill scale={1.05} />
      </div>
      <div style={{ position: "absolute", left: 197, top: 8 }}>
        <CircleButton size={26}>
          <span style={{ fontSize: 13, color: "#444", letterSpacing: 1, marginTop: -6 }}>⋯</span>
        </CircleButton>
      </div>
      <Title size={15.5} style={{ position: "absolute", left: 20, top: 56 }}>
        {NOTE_TITLE}
      </Title>
      <div style={{ position: "absolute", left: 18, top: 92 }}>
        <NoteChips scale={0.95} />
      </div>
      <div style={{ position: "absolute", left: 22, top: 128, maskImage: LIST_FADE, height: 260 }}>
        <NoteBody items={NOTE_BODY} size={7.6} width={185} />
      </div>
    </div>
  );
}

type WideScreenProps = {
  /** 0 shows Welcome and Notes, 1 shows Notes and the note. */
  pan: number;
  pressed?: number;
  welcomeBlur?: number;
};

/** One screen across both halves; each half crops its side of it, so the push reads as one surface. */
export function WideScreen({ pan, pressed = 0, welcomeBlur = 0 }: WideScreenProps) {
  return (
    <div
      style={{
        position: "relative",
        width: WIDE_SIZE.width,
        height: WIDE_SIZE.height,
        background: SCREEN,
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${-pan * PANE}px)` }}>
        <div style={{ filter: welcomeBlur > 0.05 ? `blur(${welcomeBlur}px)` : undefined, opacity: 1 - pan * 0.6 }}>
          <WelcomePane />
        </div>
        <NotesPane pressed={pressed} active={pan > 0.5} />
        <DetailPane />
      </div>
      <div style={{ position: "absolute", left: 532, top: 20 }}>
        <Rail scale={1} />
      </div>
      <div style={{ position: "absolute", left: 198, top: 341 }}>
        <AskPill width={180} height={38} />
      </div>
      <div style={{ position: "absolute", left: 516, top: 340 }}>
        <PlusButton size={40} />
      </div>
    </div>
  );
}
