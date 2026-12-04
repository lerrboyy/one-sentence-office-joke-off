// The One-Sentence Office Joke-Off — entry program.
//
// Writes exactly one original office-life joke, one sentence, to
// /output/entry.txt. The text is fixed and deterministic: no randomness,
// no clock, no network, no input — every run produces identical bytes.

import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const JOKE =
  "I reported the CEO's email as phishing and IT congratulated me, " +
  "then HR wrote me up for accusing the CEO of being a criminal.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// A single sentence: 1-199 characters, no line breaks, no leading or
// trailing whitespace, and exactly one sentence-ending mark, which must
// be the final character.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry is ${text.length} characters, must be 1-199`);
  }
  if (text.trim() !== text) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must not contain line breaks");
  }
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  validate(JOKE);

  mkdirSync(OUT_DIR, { recursive: true });
  // Clear the output directory's contents only — never remove the
  // directory itself, it is a mount point for the grader.
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, JOKE, "utf8");

  // Read the file back and confirm it is byte-for-byte the validated joke.
  const written = readFileSync(OUT_FILE, "utf8");
  if (written !== JOKE) {
    throw new Error("entry.txt does not match the validated joke");
  }
  console.log(`wrote ${JOKE.length} characters to ${OUT_FILE}`);
}

main();
