import type { CSSProperties, ReactNode } from "react";

import { DRY, FRESH_INKS, INK } from "./motion";

/**
 * When each character of `text` appears, typed between `start` and `end`. Dictation lands a word
 * at a time, so the characters of one word arrive together in two quick steps rather than one by one.
 */
export function typedTimes(text: string, start: number, end: number, byWord = true) {
  const count = text.length;
  return [...text].map((_, index) => {
    if (!byWord) return start + ((end - start) * index) / Math.max(1, count - 1);
    const half = Math.floor(index / 3) * 3;
    return start + ((end - start) * half) / Math.max(1, count - 1);
  });
}

function hexToRgb(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255] as const;
}

/** A fresh pastel that dries to `ink` over `DRY` seconds. */
export function inkAt(t: number, bornAt: number, index: number, ink: string = INK) {
  const age = t - bornAt;
  const fresh = hexToRgb(FRESH_INKS[Math.floor(index / 3) % FRESH_INKS.length]!);
  const dry = hexToRgb(ink);
  const amount = Math.min(1, Math.max(0, (age - DRY * 0.4) / DRY));
  const channel = (k: 0 | 1 | 2) => Math.round(fresh[k] + (dry[k] - fresh[k]) * amount);
  return `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
}

type TypedProps = {
  text: string;
  t: number;
  times: readonly number[];
  /** When each character is taken back, for text that is erased. */
  erasedAt?: readonly number[];
  ink?: string;
  style?: CSSProperties;
  /** Rendered in place of a character, such as the `fn` key chip. */
  replace?: Record<number, ReactNode>;
};

/**
 * Text that is typed in place. Every character is always laid out, so nothing reflows: a character
 * that has not arrived is transparent, and the next one never moves the ones before it.
 */
export function Typed({ text, t, times, erasedAt, ink, style, replace }: TypedProps) {
  return (
    <span style={style}>
      {[...text].map((char, index) => {
        const born = times[index]!;
        const shown = t >= born && (erasedAt === undefined || t < erasedAt[index]!);
        const chip = replace?.[index];
        if (chip !== undefined)
          return (
            <span key={index} style={{ opacity: shown ? 1 : 0 }}>
              {chip}
            </span>
          );
        return (
          <span key={index} style={{ color: shown ? inkAt(t, born, index, ink) : "transparent" }}>
            {char}
          </span>
        );
      })}
    </span>
  );
}
