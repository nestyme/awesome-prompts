// One cue sheet for picture and sound. Every time is in seconds on the global clock, on a 120 BPM grid.
import {clamp, inOutSine} from './clock';

export const BPM = 120;
export const BEAT = 60 / BPM; // 0.5 s
export const beat = (n: number) => n * BEAT;

// Picture cuts. Each cut gets exactly one whoosh. The whoosh starts WHOOSH_LEAD early so its peak lands on the cut.
export const CUTS = [beat(4), beat(8), beat(12)];
export const WHOOSH_LEAD = 0.15;
// Pops: an element appears. Each pop gets exactly one pop sound, on the frame the element first shows.
export const POPS = [beat(1), beat(2), beat(3), beat(5), beat(6), beat(9), beat(10), beat(11), beat(13)];
// Voice lines. The music ducks under each one.
export const VOICE = [
  {file: 'audio/voice-1.wav', start: beat(2), end: beat(6.5), text: 'Plan the week in one place.'},
  {file: 'audio/voice-2.wav', start: beat(9), end: beat(12.5), text: 'Share it with the whole team.'},
];

export const MIX = {
  music: 0.5, // bed level as linear gain
  duckDb: -9, // how far the bed drops under the voice
  attack: 0.15, // seconds to duck, starting 0.12 s before the voice
  release: 0.4, // seconds to come back after the voice
  fadeIn: 0.4,
  fadeOut: 1.0,
  whoosh: 0.55,
  pop: 0.6,
  voice: 1.0,
};

const dbToGain = (db: number) => Math.pow(10, db / 20);

// 0 = no duck, 1 = full duck. Smooth on both sides, so the bed never clicks.
export function duck(t: number): number {
  let d = 0;
  for (const v of VOICE) {
    const a = v.start - 0.12;
    const up = inOutSine(clamp((t - a) / MIX.attack));
    const down = 1 - inOutSine(clamp((t - v.end) / MIX.release));
    d = Math.max(d, Math.min(up, down));
  }
  return d;
}

// Music bed gain at time t: fades, then the duck in dB.
export function musicGain(t: number, duration: number): number {
  const fade = clamp(t / MIX.fadeIn) * clamp((duration - t) / MIX.fadeOut);
  return MIX.music * fade * dbToGain(MIX.duckDb * duck(t));
}
