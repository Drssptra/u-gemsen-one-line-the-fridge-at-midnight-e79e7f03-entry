// One Line: The Fridge at Midnight
//
// Why this line works:
// - It opens on the exact scene: midnight, fridge door open, and the
//   disappointing inventory everyone actually finds there — wilting
//   spinach, half a lemon, and a condiment of unknown vintage.
// - "Mustard older than my last relationship" gives the condiment a
//   biography in six words, which is where the deadpan character lives.
// - The behaviour that follows is the universal midnight ritual: close
//   the fridge, wait a few seconds, and look again, as if the contents
//   might have changed while the door was shut.
// - The twist lands in the final word: dinner "respawned" treats the
//   fridge like a video game, which reframes the whole hopeful re-check
//   as a player waiting for loot to regenerate. One fresh angle, no
//   stock spotlight or diet joke, and every clause earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At midnight my fridge offers wilting spinach, half a lemon, and mustard older than my last relationship, so I close it, wait ten seconds, and open it again in case dinner has respawned.";

// Gate validation: a single line of 1-280 characters, not only whitespace.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${LINE.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// No trailing newline in the file; stdout gets the line plus a newline.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
