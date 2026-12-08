import { SANS } from "../fonts";
import { AskPill, ChevronDown, LIST_FADE, ListenButton, Title } from "../ui";
import { NOTE_BODY, NOTE_TITLE, NoteBody, NoteChips, SharePill } from "./wide";

/** The folded phone's one screen: the same meeting note, straightened. */
export const PHONE_NOTE_SIZE = { width: 392, height: 530 } as const;

export function PhoneNoteScreen() {
  return (
    <div
      style={{
        position: "relative",
        width: PHONE_NOTE_SIZE.width,
        height: PHONE_NOTE_SIZE.height,
        background: "#fbfbf9",
        fontFamily: SANS,
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", left: 30, top: 22 }}>
        <ChevronDown size={15} color="#444" />
      </div>
      <div style={{ position: "absolute", left: 210, top: 17 }}>
        <SharePill scale={1.15} />
      </div>
      <div style={{ position: "absolute", left: 282, top: 15, fontSize: 15, color: "#555", letterSpacing: 1 }}>⋯</div>
      <div style={{ position: "absolute", left: 322, top: 22, fontSize: 9, fontWeight: 600 }}>9:41</div>
      <div style={{ position: "absolute", left: 346, top: 16 }}>
        <ListenButton size={22} />
      </div>
      <Title size={20.5} style={{ position: "absolute", left: 40, top: 67 }}>
        {NOTE_TITLE}
      </Title>
      <div style={{ position: "absolute", left: 40, top: 110 }}>
        <NoteChips scale={1} />
      </div>
      <div style={{ position: "absolute", left: 36, top: 143, height: 360, maskImage: LIST_FADE }}>
        <NoteBody items={[...NOTE_BODY, ...NOTE_BODY]} size={8.6} width={318} />
      </div>
      <div style={{ position: "absolute", left: 136, top: 494 }}>
        <AskPill width={120} height={26} />
      </div>
    </div>
  );
}
