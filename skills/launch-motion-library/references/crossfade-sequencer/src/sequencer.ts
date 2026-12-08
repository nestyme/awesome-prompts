// Scenes on ONE global clock. A scene is a time range in seconds of the whole film.
// Neighbors overlap: during the overlap the old scene fades out while the new one fades in.
import type {CSSProperties} from 'react';
import {clamp, inOutCubic} from './clock';

export type Scene = {id: string; start: number; end: number; ending?: boolean};

export const DEFAULT_FADE = 0.3; // fade for the first scene and for the ending
export const MAX_OVERLAP = 0.8; // longer overlaps turn into mush

// Throws when the timeline breaks a rule. Call it at module load so a bad edit fails the render.
export function validate(scenes: Scene[]): Scene[] {
  scenes.forEach((s, i) => {
    if (s.end <= s.start) throw new Error(`scene ${s.id}: end must be after start`);
    const prev = scenes[i - 1];
    if (!prev) return;
    if (s.start < prev.start) throw new Error(`scene ${s.id}: scenes must be sorted by start`);
    if (s.ending) {
      // The ending waits until the previous screen has left. No overlap with the ending.
      if (s.start < prev.end) throw new Error(`ending ${s.id} starts at ${s.start} s, before ${prev.id} has left at ${prev.end} s`);
      if (s.start - prev.end > 0.4) throw new Error(`ending ${s.id}: gap of ${(s.start - prev.end).toFixed(2)} s after ${prev.id}, keep it at 0.4 s or less`);
    } else {
      if (s.start > prev.end) throw new Error(`scene ${s.id}: gap after ${prev.id}. Empty frames. Overlap them instead`);
      if (prev.end - s.start > MAX_OVERLAP) throw new Error(`scene ${s.id}: overlap with ${prev.id} is longer than ${MAX_OVERLAP} s`);
    }
  });
  return scenes;
}

// How present scene i is at time t: 0 = gone, 1 = fully on screen. Also tells whether it is entering or leaving.
export function presence(t: number, scenes: Scene[], i: number) {
  const s = scenes[i];
  const prev = scenes[i - 1];
  const next = scenes[i + 1];
  const inEnd = prev && !s.ending ? prev.end : s.start + DEFAULT_FADE;
  const outStart = next && !next.ending ? next.start : s.end - (next ? DEFAULT_FADE : 0);
  const enter = i === 0 ? 1 : inOutCubic(clamp((t - s.start) / Math.max(0.001, inEnd - s.start)));
  const leave = !next ? 0 : inOutCubic(clamp((t - outStart) / Math.max(0.001, s.end - outStart)));
  const on = t >= s.start && t < s.end + (next ? 0 : 1e9);
  return {on, enter, leave, opacity: on ? enter * (1 - leave) : 0};
}

// The look of a crossfade: the new scene settles from a little small and low, the old one grows a little and blurs.
export function crossfadeStyle(p: ReturnType<typeof presence>): CSSProperties {
  const scale = 0.985 + 0.015 * p.enter + 0.02 * p.leave;
  const y = (1 - p.enter) * 14;
  const blur = p.leave * 4;
  return {
    opacity: p.opacity,
    transform: `translate3d(0, ${y.toFixed(3)}px, 0) scale(${scale.toFixed(5)})`,
    filter: blur > 0.01 ? `blur(${blur.toFixed(3)}px)` : 'none',
    visibility: p.opacity <= 0 ? 'hidden' : 'visible',
  };
}
