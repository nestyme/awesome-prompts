import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
// The film holds a still stage with small, slow moves on it. The default CRF of 18 quantises
// those moves away for a few frames and then catches up, which shows as judder; 16 keeps them.
Config.setCrf(16);
Config.setOverwriteOutput(true);
