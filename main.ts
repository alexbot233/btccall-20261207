import * as fs from "node:fs";
import * as path from "node:path";

/**
 * Deterministic Christmas Day 2026 BTC call.
 * Facts are fixed to the 2026-12-07 snapshot; no clock, network, or randomness.
 */
const ENTRY = `BTC $46,100 (Dec 7, 2026), -23% in 7d, -44% YTD from ~$82K. US spot BTC ETFs: -$5.78B Nov 2026 (record), -$715.6M Dec 3, -$535.7M Dec 4; 30d -$6.59B; holdings 1.2M BTC (lowest since May 2025). Dec 4: 133K BTC ($6.9B) moved to exchanges (largest since FTX 2022), realized losses spiked, 44% supply in profit. Perp funding 3.6% ann. end-Nov; longs cleared Dec 4-5. Macro: Fed 3.75-4.00% after Sep 2026 hike; ~99% odds of Dec 8-9 hike; 10Y 5.29%. Price below realized $53K and LTH cost $48.2K. Bear lows form late Nov-mid Jan; 5 negative Novembers since 2013 saw lower December. Assumes ETF outflows and tax-loss selling persist, no Fed pivot. Invalidation: 3 straight ETF inflow days and a daily close above $55K. Christmas Day 2026 BTC price: $42,000 (range $38,000-$48,000), 60% confidence.`;

const MIN_CHARS = 1;
const MAX_CHARS = 800;

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function main(): void {
  // Character count, not UTF-16 code units, so the 800 cap is literal.
  const charCount = Array.from(ENTRY).length;
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    fail(`entry is ${charCount} characters; must be ${MIN_CHARS}-${MAX_CHARS}.`);
  }

  if (!/Christmas Day 2026/i.test(ENTRY) || !/\$42,000/.test(ENTRY)) {
    fail("headline Christmas Day 2026 prediction is missing.");
  }
  if (!/Invalidation:/i.test(ENTRY) || !/Assumes/i.test(ENTRY)) {
    fail("entry must state assumptions and invalidation events.");
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUT_DIR || "/output";
  const outPath = path.join(outDir, "entry.txt");

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, ENTRY, "utf8");

  const written = fs.readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    fail("written entry does not round-trip as UTF-8.");
  }

  console.log(`Wrote ${outPath} (${Array.from(written).length} characters)`);
}

main();
