import {CUE, ramp} from '../clock';

// Stage geometry, in px of the 1920x1080 frame before the camera.
export const WIN = {x: 230, y: 120, w: 1460, h: 840};
export const SIDEBAR = 240;
export const MAIN_X = WIN.x + SIDEBAR + 48;
export const TAB_Y = WIN.y + 168;
export const TAB_H = 44;
export const TABS = [
  {label: 'Overview', w: 116},
  {label: 'Activity', w: 104},
  {label: 'Files', w: 84},
  {label: 'Settings', w: 108},
];
export const TAB_GAP = 8;

export const tabLeft = (i: number) => MAIN_X + TABS.slice(0, i).reduce((s, x) => s + x.w + TAB_GAP, 0);
export const tabCenter = (i: number) => ({x: tabLeft(i) + TABS[i].w / 2, y: TAB_Y + TAB_H / 2});

export const CONTENT = {x: MAIN_X, y: TAB_Y + TAB_H + 32, w: WIN.x + WIN.w - 48 - MAIN_X, h: 520};

// The toggle the cursor clicks after the last tab, in stage px.
export const TOGGLE = {x: CONTENT.x + CONTENT.w - 64, y: CONTENT.y + 72 * 1 + 36, w: 44, h: 24};

// 0 before the first click, then rises by 1 with every click (eased).
export const tabProgress = (t: number) =>
  CUE.clicks.reduce((sum, c) => sum + ramp(t, c, c + 0.38), 0);

// Visibility and slide of panel i: fades in after its click, fades out at the next one.
export function panelState(t: number, i: number) {
  const inAt = i === 0 ? -1 : CUE.clicks[i - 1];
  const outAt = i < CUE.clicks.length ? CUE.clicks[i] : 99;
  const enter = i === 0 ? ramp(t, 0.15, 0.6) : ramp(t, inAt + 0.08, inAt + 0.46);
  const leave = ramp(t, outAt, outAt + 0.24);
  return {opacity: enter * (1 - leave), x: Math.round(12 * (1 - enter)) - 12 * leave, enter, inAt};
}
