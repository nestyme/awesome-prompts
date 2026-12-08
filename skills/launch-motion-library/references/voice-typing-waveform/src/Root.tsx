import { Composition } from "remotion";

import { Film } from "./Film";
import { FPS, frames, HEIGHT, WIDTH } from "./motion";
import { DURATION } from "./timeline";

/** Each animation on its own, cut from the one stage, so a single move can be rendered or lifted. In play order. */
const ANIMATIONS = [
  { id: "Anim-01-Keys-Fly-In", from: 0, to: 2.6 },
  { id: "Anim-02-Pill-Listens", from: 2.4, to: 5.0 },
  { id: "Anim-03-Paper-Fan", from: 4.7, to: 6.3 },
  { id: "Anim-04-Dictation-Types", from: 5.9, to: 9.0 },
  { id: "Anim-05-Erase-To-Line", from: 9.0, to: 10.7 },
  { id: "Anim-06-App-Reel", from: 10.3, to: 14.0 },
  { id: "Anim-07-Hand-Lettered-Title", from: 13.9, to: 17.25 },
  { id: "Anim-08-Mark-Lockup", from: 17.2, to: 21.0 },
] as const;

const LANDSCAPE = { width: WIDTH, height: HEIGHT, fps: FPS } as const;

export function RemotionRoot() {
  return (
    <>
      <Composition id="Film" component={Film} durationInFrames={frames(DURATION)} {...LANDSCAPE} />
      {ANIMATIONS.map((animation) => (
        <Composition
          key={animation.id}
          id={animation.id}
          component={Film}
          defaultProps={{ from: animation.from }}
          durationInFrames={frames(animation.to - animation.from)}
          {...LANDSCAPE}
        />
      ))}
    </>
  );
}
