import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Entry for make.fun bounty "The Funniest Excuse for Skipping a Meeting".
// One single line, at most 200 characters, written to /output/entry.txt.
// The line plays on the classic "bad wifi" excuse, but with a twist: the
// Wi-Fi itself dumps the author for the neighbour. Relatable, sharp, and
// fresh enough to survive head-to-head judging against stock excuses.

const LINE =
  "I can't make it - my Wi-Fi and I have agreed to see other networks, and it left me for the neighbour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Gate validation: 1-200 chars, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`LINE must be 1-200 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line with no newline");
}

// Read the file back and compare byte-for-byte with the intended line.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match LINE byte-for-byte");
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
