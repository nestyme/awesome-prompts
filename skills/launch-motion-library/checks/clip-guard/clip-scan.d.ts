export type ClipIssue = {
  kind: 'cut' | 'outside-card' | 'tight' | 'viewport-cut' | 'hidden' | 'offscreen';
  fail: boolean;
  type: 'text' | 'icon' | 'marker';
  text: string;
  container: string;
  edges: string[];
  gaps: {left: number; right: number; top: number; bottom: number} | null;
  rect: {x: number; y: number; w: number; h: number};
  box: {x: number; y: number; w: number; h: number} | null;
};
export type ClipScanOptions = {
  minGap?: number;
  gapX?: number;
  gapY?: number;
  minBox?: [number, number];
  iconMax?: number;
  focus?: string;
  viewport?: {left: number; top: number; right: number; bottom: number};
};
export function scanClippedText(root: Element, options?: ClipScanOptions): {items: number; issues: ClipIssue[]};
