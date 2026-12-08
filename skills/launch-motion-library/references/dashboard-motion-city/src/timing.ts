export const FPS = 60;
export const DURATION = 4895;

export const sec = (seconds: number) => Math.round(seconds * FPS);

// Shot starts in seconds, measured from the original film's picture cuts.
export const cuts = {
  player: 4.125,
  emptyA: 5.708,
  pink: 10.292,
  emptyB: 14.542,
  icons: 23.5,
  chat: 27.2,
  dash: 30.6,
  scatter: 38.4,
  project: 42.15,
  motion: 44.7,
  night: 47.5,
  morning: 50.7,
  dock: 56.0,
  note: 59.29,
  comments: 61.75,
  zoom: 64.92,
  exportAt: 67.71,
  burst: 70.15,
  type: 73.5,
  logo: 77.85,
  end: DURATION / FPS,
} as const;

// Sound accent plan in seconds. No audio ships; use these to place hits on the picture.
export const accents = {
  major: [0.4, 4.125, 10.292, 23.5, 30.6, 39.9, 47.5, 56.0, 67.71, 73.6, 76.2],
  minor: [5.708, 14.542, 27.2, 38.4, 42.15, 44.7, 50.7, 59.29, 61.75, 64.92, 70.15, 77.85],
} as const;
