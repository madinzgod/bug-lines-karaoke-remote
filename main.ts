// One self-incriminating bug-report subject line, written to the
// judge's gate file. The reporter caused the bug and never noticed:
// the hotel app is innocent: he picked the cheapest room on the
// list, got one with no bed, and slept in the bathtub. Every reader
// hotel; the blunder is plain from the line alone and the turn
// lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: hotel app booked me a room with no bed — I picked the cheapest one and slept in the bathtub";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
