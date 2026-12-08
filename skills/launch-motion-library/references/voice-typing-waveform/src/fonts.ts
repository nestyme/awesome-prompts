import { loadFont as loadHand } from "@remotion/google-fonts/CoveredByYourGrace";
import { loadFont as loadWordmark } from "@remotion/google-fonts/Figtree";
import { loadFont as loadInterface } from "@remotion/google-fonts/Inter";
import { loadFont as loadSerif } from "@remotion/google-fonts/SourceSerif4";

/** The hand-lettered title. */
export const HAND = loadHand("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
/** The end card's wordmark, drawn at 800 and widened. */
export const WORDMARK_FONT = loadWordmark("normal", { weights: ["800"], subsets: ["latin"] }).fontFamily;
/** Interface type on the keys and in the chat card. The key symbols fall back to the system face. */
export const UI = `${loadInterface("normal", { weights: ["300", "400"], subsets: ["latin"] }).fontFamily}, system-ui, sans-serif`;
/** The serif lines. */
export const SERIF = `${loadSerif("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily}, Georgia, serif`;

/**
 * The original's serif is wide: about 12% wider than common free serifs at the same cap height,
 * measured on its short lines, so the serif is drawn widened instead of set larger.
 */
export const SERIF_WIDEN = 1.13;
