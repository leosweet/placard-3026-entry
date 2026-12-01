// make.fun entry: u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae
// Writes one museum wall card from the year 3026 to /output/entry.txt.
// Deterministic: the text is a fixed string literal; no randomness, no
// clock, no network, no input. The card treats an ordinary 2026 robot
// vacuum cleaner as an artifact for future archaeologists: it mapped each
// room, bumped the same chair leg every morning, swallowed one sock a
// month, and returned to its dock to rest, having cleaned only what it
// could reach beneath the sofa. Flat curatorial voice throughout, one
// sentence, 231 characters.
import { writeFileSync, mkdirSync } from "node:fs";

const TEXT =
  "Robot vacuum cleaner, 2026: a low disc that mapped each room, bumped the same chair leg every morning, swallowed one sock a month, and returned to its charging dock to rest, having cleaned only what it could reach beneath the sofa.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
