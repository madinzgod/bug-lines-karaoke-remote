// One self-incriminating bug-report subject line, written to the
// judge's gate file. The voice assistant is innocent: the reporter
// named his cat with a phrase that is also a phone command, so
// calling the cat by name phones his boss instead — he has lost
// the use of his own cat's name. The blunder is plain from the
// line alone, any reader gets it, and the turn lands on the
// last word.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: voice assistant keeps phoning my boss — I named my cat 'call my boss', so I can't call my cat";

// Gate guard: the sealed scorer only judges 1–200 characters.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line out of gate: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
