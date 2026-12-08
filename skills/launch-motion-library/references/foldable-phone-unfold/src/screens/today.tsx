import { SANS } from "../fonts";
import {
  AskPill,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
  DocIcon,
  EVENT_BLUE,
  FAINT,
  INK,
  LIST_FADE,
  MUTED,
  PlusButton,
  Rail,
  SCREEN,
  Title,
} from "../ui";

/** The folded phone's outer screen: today's meetings and notes. */
export const TODAY_SIZE = { width: 355, height: 525 } as const;

const EVENTS = [
  { title: "Quarterly planning review", time: "10:30 – 11:00, 5 attendees" },
  { title: "Intro call with partner", time: "11:30 – 12:00, 2 attendees" },
  { title: "Forecasting weekly", time: "13:30 – 14:30, 12 attendees" },
] as const;

const NOTES = [
  { title: "Meeting", time: "15:30", calendar: false },
  { title: "Calendar Meeting", time: "15:30, 8 attendees", calendar: true },
  { title: "Meeting", time: "15:30", calendar: false },
  { title: "Calendar Meeting", time: "15:30, 8 attendees", calendar: true },
  { title: "Calendar Meeting", time: "15:30, 8 attendees", calendar: true },
] as const;

export function TodayScreen() {
  return (
    <div
      style={{
        position: "relative",
        width: TODAY_SIZE.width,
        height: TODAY_SIZE.height,
        background: SCREEN,
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      <Title size={22} style={{ position: "absolute", left: 37, top: 46 }}>
        Today
      </Title>
      <div style={{ position: "absolute", left: 238, top: 58, display: "flex", gap: 8 }}>
        <ChevronLeft size={13} color={FAINT} />
        <ChevronRight size={13} color={MUTED} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 309,
          top: 30,
          width: 28,
          height: 28,
          borderRadius: 28,
          background: "#0d0d0f",
        }}
      />
      <div style={{ position: "absolute", left: 296, top: 69 }}>
        <Rail scale={1.15} withFolder={false} />
      </div>

      {EVENTS.map((event, index) => (
        <div key={event.title} style={{ position: "absolute", left: 37, top: 88 + index * 48, display: "flex", gap: 8 }}>
          <div style={{ width: 2.5, height: 30, borderRadius: 2, background: EVENT_BLUE }} />
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: INK, letterSpacing: "-0.01em" }}>{event.title}</div>
            <div style={{ fontSize: 9.8, color: MUTED, marginTop: 3 }}>{event.time}</div>
          </div>
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: 37,
          top: 230,
          display: "flex",
          alignItems: "center",
          gap: 6,
          fontSize: 11,
          color: MUTED,
        }}
      >
        <span style={{ display: "flex" }}>
          <span style={{ width: 7, height: 7, borderRadius: 7, background: EVENT_BLUE }} />
          <span style={{ width: 7, height: 7, borderRadius: 7, background: "#5f9fd0", marginLeft: -3 }} />
        </span>
        2 more events
      </div>

      <div
        style={{
          position: "absolute",
          left: 37,
          right: 79,
          top: 281,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          color: MUTED,
        }}
      >
        <span>Notes</span>
        <span>View all</span>
      </div>
      <div style={{ position: "absolute", left: 37, top: 302, maskImage: LIST_FADE, height: 230 }}>
        {NOTES.map((note, index) => (
          <div key={index} style={{ display: "flex", alignItems: "center", gap: 10, height: 40 }}>
            <div style={{ width: 18, display: "flex", justifyContent: "center" }}>
              {note.calendar ? <CalendarIcon size={15} color="#777" /> : <DocIcon size={15} color="#777" />}
            </div>
            <div>
              <div style={{ fontSize: 11.5, color: INK }}>{note.title}</div>
              <div style={{ fontSize: 9.5, color: MUTED, marginTop: 2 }}>{note.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", left: 20, top: 461 }}>
        <AskPill width={250} height={46} label="Ask Anything" />
      </div>
      <div style={{ position: "absolute", left: 302, top: 468 }}>
        <PlusButton size={36} />
      </div>
    </div>
  );
}
