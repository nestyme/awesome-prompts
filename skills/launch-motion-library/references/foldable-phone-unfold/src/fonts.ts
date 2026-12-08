import { loadFont as loadFigtree } from "@remotion/google-fonts/Figtree";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadSerif } from "@remotion/google-fonts/SourceSerif4";

const inter = loadInter("normal", { weights: ["400", "500", "600"], subsets: ["latin"] });
const serif = loadSerif("normal", { weights: ["400"], subsets: ["latin"] });
const figtree = loadFigtree("normal", { weights: ["800"], subsets: ["latin"] });

export const SANS = inter.fontFamily;
export const SERIF = `${serif.fontFamily}, Georgia, serif`;
export const WORDMARK_FONT = figtree.fontFamily;
/**
 * The original's serif is wider than any free serif, so the serif is drawn stretched. Every serif
 * line sets `transformOrigin` so the stretch grows from the side the layout anchors.
 */
export const SERIF_WIDEN = 1.13;
