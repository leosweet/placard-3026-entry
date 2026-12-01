// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists.
// Writes a single-sentence museum wall card for a 2026 robot vacuum cleaner
// to <output>/entry.txt. Deterministic: no randomness, no clock, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLACARD =
  "Recovered from a 2026 living room, this disc-shaped domestic automaton mapped each room with a spinning laser, bumped the same chair leg every evening, swallowed exactly one sock per household, and returned, unprompted, to its dock to await orders that never arrived.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.OUTPUT_DIR ??
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), PLACARD, "utf8");
