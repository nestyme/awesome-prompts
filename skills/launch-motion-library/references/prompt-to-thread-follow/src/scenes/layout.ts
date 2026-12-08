import {CUE} from '../clock';

// World coordinates, before the camera. The thread is one 1100 px column centered at x = 960.
export const COL = {x: 410, w: 1100};
export const INDENT = 474;

export const FIELD = {x: COL.x, y: 480, w: COL.w, h: 120};
export const FIELD_FONT = 40;
export const FIELD_PAD = 48;
export const BUBBLE_PAD = {x: 30, y: 22};
// Height of the text group (line plus bubble padding). The group is the same element in the field and in the message.
export const GROUP_H = FIELD_FONT * 1.2 + BUBBLE_PAD.y * 2;
export const FIELD_GROUP = {x: FIELD.x + FIELD_PAD - BUBBLE_PAD.x, y: FIELD.y + FIELD.h / 2 - GROUP_H / 2};
export const MESSAGE_GROUP = {x: INDENT, y: 126, s: 0.85};

export const PROMPT_1 = 'Plan a launch week for Project Atlas';
export const PROMPT_2 = 'Now turn the plan into a short film';
export const PLACEHOLDER = 'Ask for a plan, a page or a film';

export const HEAD_Y = 236;
export const CHECK_Y = 316;
export const CHECK_GAP = 60;
export const CHECKS = ['Read the Q3 report', 'Draft the daily plan', 'Assign an owner to each day'];

export const CARD = {x: INDENT, y: 520, w: COL.x + COL.w - INDENT, head: 88, row: 70};
export const ROWS = [
  {day: 'Mon', task: 'Teaser post', owner: 'Avery', tint: '#e59f4a'},
  {day: 'Tue', task: 'Product demo', owner: 'Jordan', tint: '#4aa3e5'},
  {day: 'Wed', task: 'Customer story', owner: 'Sam', tint: '#9a7be8'},
  {day: 'Thu', task: 'Live questions', owner: 'Riley', tint: '#41b886'},
  {day: 'Fri', task: 'Launch recap', owner: 'Avery', tint: '#e59f4a'},
];
export const CARD_H = CARD.head + ROWS.length * CARD.row + 20;

export const checkAt = (i: number) => CUE.check + i * CUE.checkStep;
export const rowAt = (i: number) => CUE.rows + i * CUE.rowStep;

// Where the camera wants to look, as [time, world y]. Each key is set when a new item lands, and the target
// glides from key to key, so the camera drifts toward the newest item instead of jumping to it.
// The whole thread moves only 220 px in 3.3 s: a calm drift, about 3 px per frame on screen.
export const FOCUS_Y: [number, number][] = [
  [0, 520],
  [CUE.send, 520],
  [checkAt(0), 560],
  [checkAt(2), 600],
  [CUE.cardIn, 650],
  [rowAt(ROWS.length - 1), 740],
];
