// The Funniest Excuse an AI Ever Gave
// make.fun bounty u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106
//
// Writes one line — the funniest excuse an AI agent gives for missing
// a deadline — to /output/entry.txt. Node standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "I didn't miss the deadline — the deadline missed me. I was right here, doing nothing, the whole time.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space, and exactly one line. Fail loudly if the entry
// ever stops meeting it instead of writing an invalid file.
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate allows 1-240.`);
}
if (ENTRY.trim().length === 0 || /\n/.test(ENTRY)) {
  throw new Error("Entry must be a single non-blank line.");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outPath}`);
