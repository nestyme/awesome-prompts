import React from "react";
import {Composition} from "remotion";
import {Film} from "./Film";

export const Root = () => (
  <Composition id="Film" component={Film} width={1920} height={1080} fps={60} durationInFrames={927} />
);
