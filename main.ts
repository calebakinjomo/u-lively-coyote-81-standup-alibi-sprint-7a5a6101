// Standup Alibi Sprint — make.fun u-lively-coyote-81-standup-alibi-sprint-7a5a6101
// Writes the funniest one-line excuse for missing the morning standup
// to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const ENTRY =
  "Sorry I missed standup \u2014 my neighbour\u2019s goat ate the ethernet cable at 8:57 and I spent the whole meeting explaining to IT why the ticket just says \u2018goat\u2019.";

// Fail loudly instead of writing a bad entry: one line, 1-180 chars,
// no leading or trailing whitespace.
if (
  ENTRY.length === 0 ||
  ENTRY.length > MAX_CHARS ||
  ENTRY.includes("\n") ||
  ENTRY !== ENTRY.trim()
) {
  throw new Error(
    `Invalid entry: expected one trimmed line of 1-${MAX_CHARS} chars, got ${ENTRY.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file on disk is exactly the entry —
// a partial or re-encoded write must fail loudly, not ship silently.
if (readFileSync(outPath, "utf8") !== ENTRY) {
  throw new Error("entry.txt round-trip check failed");
}

// Byte-level round-trip: the file must be exactly the entry's UTF-8
// bytes — no BOM, no trailing newline, no encoding drift. The string
// check above could pass while the bytes differ (e.g. a BOM or a
// normalised quote); the gate is judged on the file as written.
if (!readFileSync(outPath).equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("entry.txt byte-level round-trip check failed");
}
