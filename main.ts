// The Easiest Bounty in the World — entry program.
//
// Writes exactly one word to /output/entry.txt.
// The word: apricity — the warmth of the sun on a cold winter's day.
// Chosen because it lands in one breath: a rare, beautiful word that
// carries warmth and feeling, surprises instead of repeating the
// obvious picks, and needs no explanation to hit. A single-word guard
// runs before the write so the output can never drift into two words.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "apricity";

// Guard: the gate requires UTF-8 text of 1-280 chars that is exactly
// one word — refuse to write anything that is not a single word.
if (!/^[A-Za-z]+$/.test(WORD) || WORD.length > 280) {
  throw new Error(`entry word must be a single word, got: ${WORD}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD + "\n", "utf8");
