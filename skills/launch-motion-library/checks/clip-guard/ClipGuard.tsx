// Warns in the console when text or a small icon is cut by a clipping box, sits closer than the gap
// to the edge of a card or zoom window, or crosses the frame edge. Copy this file, clip-scan.js and
// clip-scan.d.ts into the film's src/ and wrap the film (or one zoom shot) in <ClipGuard>.
// It runs in the Remotion Studio and in development builds, re-checks on every frame, and says each
// problem once with the first frame where it happens. All problems found so far are kept on
// window.__clipGuard for a script to read. It changes nothing in the picture.
import React, {useEffect, useRef} from 'react';
import {AbsoluteFill, getRemotionEnvironment, useCurrentFrame} from 'remotion';
import {scanClippedText, type ClipIssue} from './clip-scan.js';

type Props = {
  children: React.ReactNode;
  // Minimum distance between text and the edge of a card or window, in that box's CSS px.
  gap?: number;
  gapX?: number;
  gapY?: number;
  // Only check text inside this selector, for example the card that the camera zooms into.
  focus?: string;
  enabled?: boolean;
};

const seen = new Set<string>();

export const ClipGuard: React.FC<Props> = ({children, gap = 16, gapX, gapY, focus, enabled}) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useCurrentFrame();
  const env = getRemotionEnvironment();
  const on = enabled ?? (env.isStudio || process.env.NODE_ENV !== 'production');

  useEffect(() => {
    if (!on || !ref.current) return;
    const {issues} = scanClippedText(ref.current, {minGap: gap, gapX, gapY, focus});
    // Record every scanned frame so a frame-stepping script can prove its coverage.
    const wf = window as unknown as {__clipGuardFrames?: number[]};
    (wf.__clipGuardFrames = wf.__clipGuardFrames ?? []).push(frame);
    const found: ClipIssue[] = issues.filter((i) => i.fail);
    const w = window as unknown as {__clipGuard?: Array<ClipIssue & {frame: number}>};
    w.__clipGuard = w.__clipGuard ?? [];
    for (const i of found) {
      const key = `${i.kind}|${i.text}|${i.container}`;
      if (seen.has(key)) continue;
      seen.add(key);
      w.__clipGuard.push({...i, frame});
      const gaps = i.gaps ? Object.entries(i.gaps).map(([k, v]) => `${k} ${v}`).join(', ') : '';
      console.warn(`[ClipGuard] frame ${frame}: ${i.kind} "${i.text}" at ${i.edges.join('+')} of ${i.container}${gaps ? ` (gaps px: ${gaps})` : ''}`);
    }
  }, [frame, on, gap, gapX, gapY, focus]);

  return <AbsoluteFill ref={ref}>{children}</AbsoluteFill>;
};
