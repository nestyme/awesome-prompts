import {CUE, inOutCubic, mix, ramp} from '../clock';

// Join order. Member 0 is the owner and is there from the start.
export const MEMBERS = [
  {name: 'Avery', role: 'Owner'},
  {name: 'Jordan', role: 'Editor'},
  {name: 'Sam', role: 'Editor'},
  {name: 'Riley', role: 'Viewer'},
  {name: 'Taylor', role: 'Editor'},
  {name: 'Morgan', role: 'Viewer'},
  {name: 'Casey', role: 'Editor'},
  {name: 'Quinn', role: 'Viewer'},
  {name: 'Drew', role: 'Editor'},
  {name: 'Jamie', role: 'Viewer'},
];
export const SEATS = 12;

export const GRID = {cols: 6, w: 200, h: 228, gap: 24};

// Time member k starts to join. The owner is placed, not joined.
export const joinAt = (k: number) => (k === 0 ? CUE.ownerIn : CUE.firstJoin + (k - 1) * CUE.every);

// The owner keeps slot 0. Each new member takes slot 1 and pushes everyone after it one slot on.
export const slotAfter = (k: number, j: number) => (k === 0 ? 0 : 1 + (j - k));

export const slotXY = (s: number) => ({
  x: (s % GRID.cols) * (GRID.w + GRID.gap),
  y: Math.floor(s / GRID.cols) * (GRID.h + GRID.gap),
});

// FLIP as a fold: start at the slot the member joined into, then move toward each later slot.
// A move inside a row slides straight. A move to the next row does not cut across the grid:
// the tile slides half a slot out past the row end and fades, then slides in at the next row start.
export function tileAt(k: number, t: number) {
  let {x, y} = slotXY(slotAfter(k, k));
  let alpha = 1;
  for (let j = Math.max(k + 1, 2); j < MEMBERS.length; j++) {
    const a = joinAt(j);
    const p = ramp(t, a, a + CUE.reflow, 0, 1, inOutCubic);
    if (p <= 0) break;
    const from = slotXY(slotAfter(k, j - 1));
    const to = slotXY(slotAfter(k, j));
    const half = (GRID.w + GRID.gap) / 2;
    if (to.y === from.y) {
      x = mix(from.x, to.x, p);
      y = to.y;
      alpha = 1;
    } else if (p < 0.5) {
      x = from.x + half * (p / 0.5);
      y = from.y;
      alpha = 1 - p / 0.5;
    } else {
      x = to.x - half * (1 - (p - 0.5) / 0.5);
      y = to.y;
      alpha = (p - 0.5) / 0.5;
    }
  }
  return {x, y, alpha};
}

// Member count as a continuous value, for the rolling counter and the seats bar.
export function countAt(t: number) {
  let n = 0;
  for (let k = 0; k < MEMBERS.length; k++) {
    const a = joinAt(k) + CUE.popDelay;
    n += ramp(t, a, a + CUE.count, 0, 1, inOutCubic);
  }
  return n;
}
