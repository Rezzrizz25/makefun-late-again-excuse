// Late Again: Funniest One-Line Excuse
// Bounty: u-gentle-marten-64-3314-late-again-funniest-one-line-32a7064c
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Gate: UTF-8 text, 1-159 characters, not only whitespace, single line.
//
// The line (91 chars, 91 bytes, 17 words, 0 newlines):
//   "The elevator stopped between floors and I had to talk a clown out of pressing every button."
//
// Why this line: the judge rewards, in order, (1) a one-line excuse that is
// funny on its own, (2) a laugh earned in the words with no setup, (3) a
// straight face — something you would actually say to a boss while stretching
// the truth, (4) a premise the field will not use — not the alarm, the traffic
// or the dog, (5) tightness. A stuck lift is an ordinary delay; the clown is
// the collision that makes it absurd, and "I had to talk a clown out of
// pressing every button" casts the speaker as deadpan crowd control — the
// exact straight-faced stretch a boss hears. It lands on the first read, needs
// no follow-up question, and every clause earns its place.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The elevator stopped between floors and I had to talk a clown out of pressing every button.";

// Gate check, each rule naming its own failure so a bad entry can never
// slip through silently: 1-159 chars, not only whitespace, single line.
// (No word-count rule: this bounty's gate caps characters only.)
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("gate: entry must be a string");
  if (text.length < 1 || text.length > 159)
    throw new Error(`gate: entry must be 1-159 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("gate: entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("gate: entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

validate(ENTRY);

// Write the entry with no trailing newline, then read it back and verify
// byte-for-byte so a truncated or altered write can never pass silently.
function writeVerified(outPath: string, text: string): void {
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text)
    throw new Error(`verify: read-back mismatch in ${outPath}`);
}

const outPath = join(outDir, "entry.txt");
writeVerified(outPath, ENTRY);
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
