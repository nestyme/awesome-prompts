/**
 * Every cue of the film in seconds. Geometry is in the stage's own pixels, 720 by 900; the film
 * scales the stage to its 1080 by 1350 frame.
 */
export const DURATION = 17.0;
export const STAGE = { width: 720, height: 900 } as const;

/** The music's grid: 95 BPM, first beat at 0.026s. See `score.json`. */
export const BEAT = 60 / 95;
export const FIRST_BEAT = 0.026;
export const beat = (n: number) => FIRST_BEAT + n * BEAT;

export const CLOSED = {
  /** The folded phone arrives from under the frame, back first, turning to face the camera. */
  enter: [0, 1.05] as const,
  /** Where it rests, centre and size. */
  rest: { x: 356, y: 451, width: 383, height: 537 },
} as const;

export const UNFOLD = {
  /** It turns away to show its hinge, blurring, then opens like a book to the left. */
  turn: [2.02, 2.45] as const,
  /** The device shrinks while it is blurred, then grows a little and glides right at a constant speed. */
  shrink: [2.18, 2.42] as const,
  glide: [2.42, 3.4] as const,
  /** The cover stays shut to 2.6s, flips edge on by 2.7s, and lies down by 3.1s. */
  open: [2.6, 3.1] as const,
  /** The turn unwinds as the cover lies down. */
  unturn: [2.7, 3.0] as const,
  sharpen: [2.4, 2.55] as const,
  /** The open phone at 3.4s. */
  rest: { x: 350, y: 446, width: 610, height: 437 },
  /** The left pane stays out of focus until the camera settles. */
  leftFocus: [3.55, 4.0] as const,
} as const;

export const NOTES = {
  drift: [3.0, 4.28] as const,
  /** A fast zoom onto the notes list, then a hold. */
  zoom: [4.28, 4.56] as const,
  /** The first row is pressed. */
  press: [4.98, 5.4] as const,
  /** The panes slide one to the left: the list moves over, the note comes in. */
  push: [5.45, 5.82] as const,
  pullBack: [5.45, 6.25] as const,
  out: 8.017,
} as const;

export const LINE = {
  text: "Let the notes write themselves.",
  type: [8.05, 8.95] as const,
  out: 10.517,
} as const;

export const PHONE = {
  /** One screen of the folded phone, drifting up and straightening. */
  move: [10.517, 12.0] as const,
  out: 12.0,
} as const;

export const TENT = {
  move: [12.0, 13.5] as const,
  out: 13.5,
} as const;

export const END = {
  cut: 13.5,
  mark: [13.52, 13.8] as const,
  shrink: [14.0, 14.45] as const,
  letters: [14.45, 14.85] as const,
} as const;

export const WORDMARK = "product";
export const letterAt = (index: number) =>
  END.letters[0] + (index * (END.letters[1] - END.letters[0])) / (WORDMARK.length - 1);

/** "Coming soon" shows while the open phone and the tent are on screen. */
export const COMING_SOON = [
  [2.75, NOTES.out],
  [TENT.move[0], TENT.out],
] as const;
