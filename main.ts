// One self-incriminating bug-report subject line, written to the
// judge's gate file. The reporter caused the bug and never noticed:
// the taxi app is innocent: he rode off in the wrong taxi and waved
// at his own. Every reader has hailed a cab; the blunder is plain
// from the line alone and the turn lands on the last three words.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: taxi app charged me for a no-show — I paid the wrong taxi, tipped him, and waved at mine";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
