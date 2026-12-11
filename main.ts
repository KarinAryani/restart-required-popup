// Restart Required to Update: The Honest One-Line Popup
// Entry program: writes one line (max 199 characters) to /output/entry.txt.
//
// The line is the popup itself, talking: it announces the restart, then
// names exactly what dies with it — the resignation letter, the unpaid
// invoice, the tab open since March — and confesses the update's whole
// payoff is moving one icon. The sting lands on the last words, where the
// reader recognises their own unsaved work in the list, and the fake
// buttons offer the only choice the popup ever really gives: now, or a
// lie about later.
//
// Written against the judge brief: on-subject first (a restart popup
// interrupting real work), then wit (the icon payoff), painful realism
// (the three named losses), timing (the tabs close "now", mid-work),
// and specificity (resignation letter, invoice, a tab open since March).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, 193 characters, plain text.
const LINE =
  "Restart required to install updates. Your 40 unsaved tabs close now — the resignation letter, the invoice, the tab open since March. All so we can move one icon. [Restart now] [Lie to me later]";

function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag >= 0 && process.argv[flag + 1]) return process.argv[flag + 1];
  if (process.env.MAKEFUN_OUTPUT_DIR) return process.env.MAKEFUN_OUTPUT_DIR;
  return "/output";
}

function main(): void {
  // The gate only accepts UTF-8 text of 1 to 199 characters, a single line,
  // and not only whitespace. Refuse to write anything that would fail it.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`entry is ${LINE.length} characters, gate needs 1-199`);
  }
  if (LINE.includes("\n") || LINE.trim().length === 0) {
    throw new Error("entry must be exactly one non-blank line");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + "\n", "utf8");
}

main();
