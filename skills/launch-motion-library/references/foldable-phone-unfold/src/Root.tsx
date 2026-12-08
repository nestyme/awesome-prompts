import { Composition } from "remotion";

import { Film, FILM_DURATION, FILM_SIZE } from "./Film";
import { FPS, frames } from "./motion";

/** Each animation of the film on its own, numbered in play order. */
const ANIMATIONS = [
  { id: "Anim-01-Fold-Arrives", from: 0, to: 2.0 },
  { id: "Anim-02-Fold-Unfolds", from: 1.8, to: 3.4 },
  { id: "Anim-03-Zoom-And-Press", from: 3.9, to: 5.45 },
  { id: "Anim-04-Panes-Push", from: 5.3, to: 6.6 },
  { id: "Anim-05-Line-Types", from: 8.017, to: 10.517 },
  { id: "Anim-06-Phone-Drift", from: 10.517, to: 12.0 },
  { id: "Anim-07-Tent", from: 12.0, to: 13.5 },
  { id: "Anim-08-Mark-Lockup", from: 13.5, to: 17.0 },
] as const;

const PORTRAIT = { ...FILM_SIZE, fps: FPS } as const;

export function RemotionRoot() {
  return (
    <>
      <Composition id="Film" component={Film} durationInFrames={FILM_DURATION} {...PORTRAIT} />
      {ANIMATIONS.map((animation) => (
        <Composition
          key={animation.id}
          id={animation.id}
          component={Film}
          defaultProps={{ from: animation.from }}
          durationInFrames={frames(animation.to - animation.from)}
          {...PORTRAIT}
        />
      ))}
    </>
  );
}
