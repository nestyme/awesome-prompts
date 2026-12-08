import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {
  BuildScene,
  ChainScene,
  CloudScene,
  EndScene,
  EndToEndScene,
  FixScene,
  GraphScene,
  LocalScene,
  OpenScene,
  PickedScene,
  PromptScene,
  StairsScene,
  StripScene,
  TitleScene,
  WireScene,
  WorkScene,
} from "./scenes";
import {PLATE} from "./theme";
import {SHOT_FRAMES} from "./timeline";

const shots = [
  <OpenScene />,
  <PromptScene line="build" />,
  <BuildScene />,
  <TitleScene first="IT KNOWS YOUR TOOLS" second="AND YOUR STEPS" secondAt={40} />,
  <GraphScene />,
  <PromptScene line="color" />,
  <StripScene />,
  <PickedScene />,
  <PromptScene line="cine" />,
  <ChainScene />,
  <TitleScene first="IT WIRES" second="WHILE YOU THINK" secondAt={42} />,
  <FixScene />,
  <WorkScene />,
  <StairsScene />,
  <WireScene />,
  <EndToEndScene />,
  <LocalScene />,
  <CloudScene />,
  <CloudScene close />,
  <EndScene />,
];

export function Film() {
  return (
    <AbsoluteFill style={{background: PLATE}}>
      {shots.map((shot, index) => (
        <Sequence
          key={index}
          from={SHOT_FRAMES[index]}
          durationInFrames={SHOT_FRAMES[index + 1] - SHOT_FRAMES[index]}
        >
          {shot}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
