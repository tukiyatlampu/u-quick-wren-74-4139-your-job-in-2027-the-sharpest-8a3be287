// Your Job in 2027: The Sharpest Line — program/v1 entrypoint.
// Holds the line as a const, validates it against the kit gate (UTF-8 text
// of 1-280 characters, exactly one line, not only whitespace) and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output). The bounty publishes no
// character cap, so the kit's own 280-character ceiling is the gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027, I'll find a zero-day in six seconds and spend six months convincing another AI it isn't a duplicate.";

// Judge (gpt-6.1-sol, 1 pass, 5 candidates): winner 92/100 — the highest
// score in this batch. The six-second find vs six-month dispute contrast
// turns familiar bounty frustration into a plausible AI-era punchline;
// "another AI" makes the speaker's own automation part of the joke, and the
// duplicate rejection is the precise, credible sting.
// 109 characters, inside the 1–280 kit gate; one line, no line breaks.
const CHAR_LIMIT = 280;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
// The shipped entry.txt ends with a single trailing newline, so the program
// writes ENTRY plus that newline: the output is byte-identical to entry.txt.
writeFileSync(target, ENTRY + "\n", "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY + "\n") {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
