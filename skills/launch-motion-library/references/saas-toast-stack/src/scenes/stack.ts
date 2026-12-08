import {C, CUE, outCubic, ramp} from '../clock';

export type Glyph = 'check' | 'plus' | 'up' | 'bell' | 'chat' | 'sync';

export type ToastData = {title: string; body: string; glyph: Glyph; color: string};

// Newest last. Toast i starts to enter at CUE.firstToast + i * CUE.every.
export const TOASTS: ToastData[] = [
  {title: 'Q3 report exported', body: 'Saved to Workspace files', glyph: 'check', color: C.green},
  {title: 'Jordan joined Project Atlas', body: 'Editor access, invited by Avery', glyph: 'plus', color: C.blue},
  {title: 'Uploading 12 files', body: 'Design assets, 48 MB', glyph: 'up', color: C.amber},
  {title: 'Riley left a comment', body: 'On "Launch plan", 2 replies', glyph: 'chat', color: C.teal},
  {title: 'Reminder for 3:00 PM', body: 'Product review with Sam', glyph: 'bell', color: C.rose},
  {title: 'Workspace synced', body: 'All 248 items are up to date', glyph: 'sync', color: C.green},
];

export const TOAST = {w: 540, h: 104, gap: 14, right: 64, top: 56};

// Step-back rules: each step scales by SCALE_STEP, and only MAX_VISIBLE toasts stay readable.
export const SCALE_STEP = 0.95;
export const MAX_VISIBLE = 3;

export const startOf = (i: number) => CUE.firstToast + i * CUE.every;

// Continuous depth of toast i: 0 at the front, +1 for every newer toast that has entered.
export function depthOf(i: number, t: number) {
  let d = 0;
  for (let j = i + 1; j < TOASTS.length; j++) {
    const a = startOf(j);
    d += ramp(t, a, a + CUE.push, 0, 1, outCubic);
  }
  return d;
}

// Top edge of a toast at depth d. Each slot below the front is SCALE_STEP times smaller,
// so the offset is the geometric sum of the shrinking heights plus the gaps.
export const offsetAt = (d: number) =>
  d * TOAST.gap + (TOAST.h * (1 - Math.pow(SCALE_STEP, d))) / (1 - SCALE_STEP);

// Content dims a little per step back. The toast body stays opaque, so the app never shows through.
export const dimAt = (d: number) => 1 - 0.24 * Math.min(d, MAX_VISIBLE - 1);

// The whole toast fades out only while it steps from the last visible slot to the next one.
export const fadeAt = (d: number) => Math.max(0, Math.min(1, MAX_VISIBLE - d));
