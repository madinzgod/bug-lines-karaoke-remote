// One self-incriminating bug-report subject line, written to the
// judge's gate file. The reporter caused the bug and never noticed:
// the karaoke app is innocent, the microphone was the TV remote, and
// the audience he bowed to was the sofa. Visual, ordinary, one breath,
// turn on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: karaoke app scored me zero — I sang into the TV remote, then bowed to the sofa";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
