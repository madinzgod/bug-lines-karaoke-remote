// One self-incriminating bug-report subject line, written to the
// judge's gate file. The doorbell is innocent: it really is
// filming someone climbing in through the window, and that
// someone is the reporter himself, locked out of his own home.
// The blunder is plain from the line alone, any reader gets
// it, and the turn lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: doorbell keeps filming a burglar climbing in my window — I locked my keys inside, so I'm the burglar";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
