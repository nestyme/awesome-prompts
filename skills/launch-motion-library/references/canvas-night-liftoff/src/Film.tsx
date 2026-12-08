import React, {useEffect, useRef} from "react";
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig} from "remotion";
import {paint} from "./paint";

export const Film: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();

  useEffect(() => {
    const handle = delayRender("paint");
    const ctx = ref.current?.getContext("2d");
    if (ctx) paint(ctx, frame / fps, width, height);
    continueRender(handle);
  }, [frame, fps, width, height]);

  return (
    <AbsoluteFill style={{background: "#000"}}>
      <canvas ref={ref} width={width} height={height} style={{width: "100%", height: "100%", display: "block"}} />
    </AbsoluteFill>
  );
};
