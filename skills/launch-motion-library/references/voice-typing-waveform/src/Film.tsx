import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

import { UI } from "./fonts";
import { INK } from "./motion";
import { AppsScene } from "./scenes/apps";
import { ChatScene } from "./scenes/chat";
import { Collage } from "./scenes/collage";
import { EndScene } from "./scenes/end";
import { PillHud, Trail } from "./scenes/hud";
import { KeysScene } from "./scenes/keys";
import { TitlesScene } from "./scenes/titles";

const PAPER = "#f5f6f2";

/**
 * One continuous stage with one clock. Every layer reads the same second `t`, so the pill, which
 * never cuts, sits on top of every scene until the end card. `from` lets a composition start mid-film.
 */
export function Film({ from = 0 }: { from?: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = from + frame / fps;

  return (
    <AbsoluteFill style={{ backgroundColor: PAPER, fontFamily: UI, color: INK }}>
      <Collage t={t} />
      <ChatScene t={t} />
      <AppsScene t={t} />
      <TitlesScene t={t} />
      <Trail t={t} />
      <KeysScene t={t} />
      <EndScene t={t} />
      <PillHud t={t} />
    </AbsoluteFill>
  );
}
