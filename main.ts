// The Dinner Table Argument Line — entry for
// make.fun competition u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.
//
// Writes one original, single-sentence unpopular food opinion to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The gate requires
// UTF-8 text of 1 to 180 characters, not only white space.

import fs from "node:fs";
import path from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// One sharp, funny line, written to start an argument over dinner:
// everyone at the table has eaten cereal, and everyone at the table
// has an opinion about what counts as soup.
const LINE =
  "Cereal is soup that gave up, and we only call it breakfast so nobody has to admit they eat soup at 7 a.m.";

// Normalise the line before writing: collapse stray whitespace, drop any
// trailing newline, and refuse to emit anything the gate would reject
// (empty, over 180 characters, or more than one line). Failing loudly here
// is better than shipping an entry the sealed scorer scores 0.
const text = LINE.replace(/\s+/g, " ").trim();
if (text.length < 1 || text.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = path.join(OUTPUT_DIR, "entry.txt");
fs.writeFileSync(outPath, text, "utf8");

// Verify what actually landed on disk, so a silent write failure can
// never masquerade as a valid entry.
const written = fs.readFileSync(outPath, "utf8");
if (written !== text) {
  throw new Error("entry.txt on disk does not match the intended line");
}
