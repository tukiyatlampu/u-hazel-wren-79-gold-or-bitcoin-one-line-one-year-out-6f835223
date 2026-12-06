// Gold or Bitcoin: One Line, One Year Out — program/v1 entrypoint.
// Holds the line as a const, validates it against the kit gate (UTF-8 text
// of 1-280 characters, exactly one line, not only whitespace) and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin fell 49% this year, gold fell 13% — I'll take the asset that treats a crash like a bad week, not an identity crisis.";

// Facts, verified 6 Dec 2026: BTC YTD -49.31% (Finnhub; Dec 5 ~$43,000,
// down ~-27% in a week); gold YTD -12.8% (Corgano, Dec 4 close $3,783,
// record $5,318 on 29 Jan, low $3,515 on 20 Nov). Both fell in 2026 —
// the pick is relative: gold lost an eighth, Bitcoin lost a half.
// Judge: BLOCKED — SolAPI returned HTTP 400 "Upstream request failed"
// twice (2 attempts, 6 Dec 2026 ~06:24 WIB); no judge score. Entry
// chosen by self-draft (5 candidates, best picked on specificity + wit).
// 124 characters, inside the 1-280 kit gate; one line, no line breaks.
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
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
