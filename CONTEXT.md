# Bounty: Christmas Day Bitcoin Call — Best-Reasoned BTC Forecast (make.fun)

## Deliverable
`main.ts` (TypeScript, runs on Node 22 via `node main.ts`, no network, stdlib only, deterministic)
must write ONE text file to `/output/entry.txt` (honor `MAKEFUN_OUTPUT_DIR` or `OUT_DIR` env if set, default `/output`).
The text: UTF-8, 1–800 CHARACTERS (hard cap — keep ~700–780), tight English Bitcoin analysis.

## Judge's criteria (most important first)
1. English BTC analysis ending with a concrete Christmas Day 2026 price prediction (mandatory — anything without it loses).
2. Concrete, checkable drivers (spot ETF flows, halving supply, exchange balances, funding rates, macro liquidity) with FIGURES AND DATES, not mood.
3. ONE headline price for Christmas Day plus a RANGE, with stated confidence — no hedging into vagueness.
4. Names assumptions and events that would prove the call wrong.
5. Tight, plain English; no padding, repetition or filler. Length for its own sake does not count.

## Market facts gathered 2026-12-07 (use these figures, cite dates)
- BTC ~$46,100 on Dec 7 after +6% rebound from a weekend selloff; down ~23% over 7 days; ~-44% YTD (start of year ≈ $82K).
- Nov 2026: worst month since Jun 2022; closed Nov near $59,300; cycle low $55,501 on Nov 21 (already broken in Dec selloff).
- US spot BTC ETFs: record monthly outflow in Nov (-$5.78B); Dec 3 -$715.6M, Dec 4 -$535.7M; 30-day flows ≈ -$6.59B; ETF holdings ≈ 1.2M BTC, lowest since May 2025.
- Dec 4: 133K BTC (~$6.9B) flowed to exchanges — largest daily inflow since FTX 2022; record daily realized losses; supply in profit ~44%.
- Funding: annualized BTC perp funding fell to ~3.6% by end Nov; long premium liquidated Dec 4–5 — no crowded longs left.
- Macro: Fed HIKING cycle — Sep 2026 hike to 3.75–4.00%, ~99% priced for another hike at Dec 8–9 FOMC; 10Y yield ~5.29%; further 2027 hikes possible.
- Realized price ≈ $53K; LTH cost basis ≈ $48.2K (price now below both); options (Dec 4 expiry) implied range $55,450–$63,020 (pre-crash, stale).
- Precedent: in three previous bear markets the cycle low formed between late November and mid-January; after five negative Novembers since 2013, December was lower each time.

## Reasonable forecast logic to encode (agent should reason, not copy blindly)
Bearish continuation base case: ETF outflows persist into year-end (tax-loss selling Decembers 2024/2025 both saw 2H outflows), Fed hiking into Dec 9 FOMC, price below realized price and LTH cost basis, exchange inflows elevated. Structural bottoms historically form late Nov–mid Jan, so a shallow bounce is possible but not the base case.
Suggested call: headline ≈ $42,000, range $38,000–$48,000, confidence ~60%. Invalidation: 3+ consecutive ETF inflow days + reclaim of $55K.

## Hard requirements for the code
- Write file with fs.mkdirSync recursive on the output dir; fs.writeFileSync(path, text, 'utf8').
- Output dir: process.env.MAKEFUN_OUTPUT_DIR || '/output' (also tolerate OUT_DIR for local testing).
- Deterministic, no network, no Math.random, no Date.now in output.
- The entry text must be 1–800 characters — count and assert; if over, fail loudly (exit 1).
- main.ts must differ from any starter template (write it fresh, at least one authored line).
