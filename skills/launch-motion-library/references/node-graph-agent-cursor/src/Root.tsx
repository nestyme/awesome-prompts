import React from "react";
import {Composition} from "remotion";
import {Film} from "./Film";
import {DURATION_FRAMES, FPS} from "./timeline";

export const Root = () => (
  <Composition
    id="Film"
    component={Film}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={DURATION_FRAMES}
  />
);
