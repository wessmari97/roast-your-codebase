// One Line, No Mercy: Roast Your Codebase — make.fun bounty
// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2.
//
// The entry is a single line, at most 140 characters: a no-mercy roast
// of your own codebase. Roasts fail when they are generic ("our code
// is spaghetti"); this one brings receipts — 4,000 TODO comments, a
// number any engineer can picture in a grep result — and then the
// kill shot: a FIXME from 2019 that quietly became load-bearing, so
// the debt can never be repaid without bringing the building down.
// The closer ("the tech debt has its own onboarding doc") escalates
// from code smell to institutional permanence: the mess is no longer
// a problem the team has, it is a colleague the team trains.
//
// This program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read
// it, and refuses loudly if the text ever stops being one single line
// within 140 chars — a stray newline would break the "one line"
// contract even inside the character cap, so the gate checks for that
// explicitly.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Our codebase has 4,000 TODO comments and one FIXME from 2019 that's now load-bearing — the tech debt has its own onboarding doc.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry refusal: line is ${LINE.length} characters, outside the gate's 1..140 cap`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE)) {
  console.error('entry refusal: the line must be a single line, no line breaks allowed');
  process.exit(1);
}
if (LINE !== LINE.trim()) {
  console.error('entry refusal: the line must not carry leading or trailing padding');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (${LINE.length} characters)`);
