/**
 * Every cue of the film in seconds, measured on the original 21.0s launch film (30fps, rebuilt at 60).
 * Every layer reads the same second, so a cue moves in one place and everything that hangs off it follows.
 */
export const DURATION = 21.0;

export const KEYS = {
  /** The fn key springs up from under the frame and lands centred. */
  fnRise: 0.0,
  fnLand: 0.32,
  /** Each grey key flies in from the upper right and the row re-centres on its landing. */
  land: [1.0, 1.245, 1.47] as const,
  /** The grey keys fly off to the upper right, and the voice pill rises into the row. */
  scatter: 2.58,
  pillRise: 2.6,
  /** The fn key is held: its cap goes down as the pill starts to listen. */
  fnPress: 2.72,
  /** The spoken words leave the pill to the left as a grey trail. */
  trailStart: 3.55,
  fnDrop: 4.38,
  glowOut: 4.55,
} as const;

export const RIBBON = {
  /** A thin pink paper strip shoots out of the pill's right side. */
  shoot: 4.88,
  /** The strips fan open from an apex that runs left, until lavender paper fills the frame. */
  fan: 5.05,
  full: 5.85,
} as const;

export const CHAT = {
  appear: 5.12,
  /** The camera pushes in on the card, 1 to 1.3. */
  pushIn: [5.25, 6.05] as const,
  /** The pill sinks to the bottom of the frame, then shrinks, and stays there until the end card. */
  pillSink: [5.15, 5.9] as const,
  pillShrink: [5.45, 6.0] as const,
  typeStart: 6.1,
  typeEnd: 7.3,
  erase: [9.12, 9.72] as const,
  chromeOut: 9.3,
  paperOut: [9.45, 9.95] as const,
} as const;

export const APPS = {
  typeStart: 9.74,
  typeEnd: 10.3,
  /** The line glides from the card's text position to its own, and the card collapses behind it. */
  settle: [9.85, 10.5] as const,
  /** Each tile's arrival, in order. The slot speeds up like a reel and blurs out. */
  icons: [10.45, 11.14, 11.64, 12.28, 12.74, 13.12, 13.24, 13.34, 13.43, 13.51, 13.58, 13.65, 13.72, 13.79] as const,
  out: [13.55, 13.95] as const,
} as const;

export const TITLES = {
  write: [14.05, 14.68] as const,
  promise: [14.36, 15.12] as const,
  /** The block rises a little as the availability lines type under it. */
  rise: [15.18, 15.5] as const,
  available: [15.26, 15.56] as const,
  soon: [15.52, 15.86] as const,
} as const;

export const END = {
  /** The one hard cut of the film: paper to lime. */
  cut: 17.25,
  mark: [17.33, 17.62] as const,
  shrink: [17.9, 18.16] as const,
  letters: [18.2, 18.72] as const,
} as const;

export const WORDMARK = "product";

/** When the `index`th letter of the wordmark lands. */
export const letterAt = (index: number) =>
  END.letters[0] + (index * (END.letters[1] - END.letters[0])) / (WORDMARK.length - 1);

/** The music's 134 BPM grid, which the cuts sit on: the drop on bar 3, the restart on bar 7. */
export const BAR = (4 * 60) / 134;
export const DROP = 3.755;
