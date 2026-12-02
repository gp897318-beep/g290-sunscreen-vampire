// Sell Sunscreen to a Vampire — one line that sells SPF 5000 to a vampire.
// Pitch format: product + price + coverage, closed with a bureaucratic kicker.
// The joke is insurance bureaucracy: sunlight as a pre-existing condition,
// and a cancellation form that outlives the subscriber by centuries.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "SPF 5000, cleared for the undead: one $19.99 bottle covers 400 years of dawn commutes. Sunlight is a pre-existing condition now — subscribe today; our cancellation form takes 600 years to process.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
