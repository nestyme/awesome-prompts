import {loadFont as loadSans} from "@remotion/google-fonts/Inter";
import {loadFont as loadDisplay} from "@remotion/google-fonts/ArchivoBlack";

export const SANS = loadSans("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;
export const DISPLAY = loadDisplay("normal", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

export const INK = "#171615";
export const PAPER = "#F0EEEA";
export const YELLOW = "#E8FF4D";
export const PLATE = "#1A1524";
export const CANVAS = "#141414";
export const LINE = "#2A2A2A";
export const NODE = "#1C1C1C";
export const CARD = "#3A3A3A";
export const LILAC = "#DCCEF0";
export const BLUE = "#3B78E0";
export const MUTED = "#9A9A9A";
