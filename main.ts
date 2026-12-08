// The Office One-Liner Open — entry program.
//
// Writes exactly one original office joke to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
// The joke is a single line, well inside the 1-280 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The office plant died the week we went hybrid \u2014 turns out it was the only one of us brave enough to quit in person.";

function main(): void {
  // Self-check the gate before writing: one line, 1-280 chars, non-blank.
  if (JOKE.length < 1 || JOKE.length > 280) {
    throw new Error(`joke is ${JOKE.length} characters, outside the 1-280 gate`);
  }
  if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
    throw new Error("joke must be a single non-blank line");
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, JOKE, "utf8");
}

main();
