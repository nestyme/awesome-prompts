// Cut times in seconds, measured from the original film (29.97 fps) and rebuilt at 60 fps.
// Every hard picture cut is also a sound hit in the original, so a score can reuse these marks.
export const FPS = 60;
export const DURATION_FRAMES = 2708;

export const SHOTS = [
  {at: 0, name: "open: logo lockup, image card flies in, becomes a node"},
  {at: 3.5, name: "prompt card: first request typed"},
  {at: 5.02, name: "agent builds the first node pair, wire draws"},
  {at: 7.77, name: "title card one"},
  {at: 9.63, name: "wide graph: six node pairs fill, agent roams"},
  {at: 13.97, name: "prompt card: short follow-up"},
  {at: 15.1, name: "result strip recolors"},
  {at: 18.5, name: "chosen result loaded as a node"},
  {at: 19.9, name: "prompt card: request with an attached node chip"},
  {at: 21.15, name: "pan along a new chain, agent follows"},
  {at: 23.07, name: "title card two"},
  {at: 25, name: "wrong socket turns red, agent takes over"},
  {at: 27.9, name: "full graph and chat panel, push into the input"},
  {at: 35.12, name: "hero still one with claim words"},
  {at: 36, name: "hero still two"},
  {at: 37.1, name: "hero still three"},
  {at: 38.48, name: "hero still four, stacked chip words"},
  {at: 39.35, name: "hero still five, wide"},
  {at: 40.4, name: "hero still five, closer"},
  {at: 41.08, name: "end card"},
] as const;

export const frameAt = (seconds: number) => Math.round(seconds * FPS);

export const SHOT_FRAMES = [...SHOTS.map((shot) => frameAt(shot.at)), DURATION_FRAMES];
