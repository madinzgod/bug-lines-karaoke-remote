// One self-incriminating bug-report subject line, written to the
// judge's gate file. The reporter caused the bug and never noticed:
// the smart kettle is innocent, the toaster got the water, twice.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: smart kettle keeps boiling dry — I filled the toaster instead, twice";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
