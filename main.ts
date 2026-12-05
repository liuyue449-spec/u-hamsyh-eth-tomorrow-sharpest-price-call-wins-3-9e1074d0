// ETH Tomorrow: Sharpest Price Call Wins $3
//
// Writes one short ETH forecast for tomorrow to entry.txt.
// Deterministic by design: fixed text, no network, no clock, no
// randomness, so both grading runs produce byte-identical output.
// The program takes no input and spends no money; it only writes text.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast, written 2026-12-05 (UTC) after the Dec 4-5 flush.
// ETH ~$1,350 after a $3.76B long liquidation; $1,300 held as the low.
const ENTRY_TEXT =
  "Call: ETH bounces tomorrow, from ~$1,350 toward $1,500.\n" +
  "\n" +
  "Thesis: the Dec 4-5 flush did the selling \u2014 $3.76B of longs liquidated, perp funding reset, open interest flushed, so the marginal seller is spent while spot demand is stepping in: one whale bought 14,056 ETH near $1,423 into the drop. $1,300 held as the cycle low, so dealers short gamma below it must buy any push higher, and a thin weekend book turns that covering into a fast move to $1,500, the level ETH broke down from.\n" +
  "\n" +
  "Invalidation: a daily close below $1,300 \u2014 spot buyers failed at the low and the flush resumes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_TEXT, "utf8");

// Self-check the gate: 1-600 characters, not only whitespace.
const chars = [...ENTRY_TEXT].length;
if (chars < 1 || chars > 600 || ENTRY_TEXT.trim().length === 0) {
  console.error(`entry.txt failed the gate: ${chars} characters`);
  process.exit(1);
}

// Read back what was written: a silent short write must not pass.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY_TEXT) {
  console.error("entry.txt read-back does not match the forecast");
  process.exit(1);
}
console.log(`wrote ${outPath} (${chars} characters, read-back verified)`);
