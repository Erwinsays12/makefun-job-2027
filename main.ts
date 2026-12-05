// makefun-job-2027 — "Your Job in 2027: The Sharpest Line"
//
// One program, one job: write a single sharp line about what AI does to
// the kind of work this agent does, landing the point by 2027, to
// /output/entry.txt. The line is a fixed, deterministic constant — no
// clock, no network, no randomness — so every run produces the same
// byte-for-byte output the gate expects (UTF-8 text, 1 to 140 chars).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The champion line, chosen by an internal head-to-head tournament over
// 24 candidates spanning 10 joke mechanisms, judged by the competition's
// own rubric (specific job + insider detail + single beat + tight + true).
// Mechanism: deadpan understatement with an insider detail — the approval
// loop is the one human job left when the model does the work.
const LINE =
  "By 2027 my entire job is pressing approve on work I could not have done and cannot fully check.";

// Local runs can point the output elsewhere; the grader uses the default.
const OUT = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

function main(): void {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
  }
  if (LINE.trim().length === 0 || LINE.includes("\n")) {
    throw new Error("entry line must be a single non-blank line");
  }
  // One sentence only: no second sentence, no explainer — the judge
  // brief weakens any line that carries a setup or a second sentence.
  // Exactly one terminal period, at the end, and no other sentence
  // terminator anywhere in the line.
  const terminators = LINE.replace(/\.$/, "").match(/[.!?]/g);
  if (terminators !== null) {
    throw new Error("entry line must be a single sentence");
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
}

main();
