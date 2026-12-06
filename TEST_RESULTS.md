# TEST_RESULTS — Gold or Bitcoin: One Line, One Year Out

Checked 2026-12-06 (WIB). All checks PASS except the judge, which is BLOCKED (see below).

- `main.ts` exists at the repo root (Node 22 TypeScript, no dependencies):
  holds the line as a const, validates it (1–280 characters, exactly one
  line, no line breaks, no leading/trailing whitespace, no double spaces)
  and writes `$MAKEFUN_OUTPUT_DIR/entry.txt`, then reads it back and
  rejects on any mismatch.
- Local runs (Node v24.22.1, `MAKEFUN_OUTPUT_DIR=/tmp/out1-…`,
  `/tmp/out2-…`): exit 0 both times; the two outputs byte-identical
  (`cmp`): deterministic. `entry.txt` is 124 characters / 126 bytes
  (em-dash is 3 bytes UTF-8), 0 line breaks, inside the 1–280 kit gate.
  Shipped `entry.txt` identical to the const.
- Number facts verified 6 Dec 2026 (search, finance vertical): BTC YTD
  −49.31% (Finnhub); gold YTD −12.8% (Corgano, Dec 4 close $3,783,
  record $5,318 on 29 Jan, low $3,515 on 20 Nov) / −13.45%
  (Morningstar, Dec 3). Both fell in 2026 — the line claims only the
  relative spread (49% vs 13%), no invented gold gain. Correction
  applied during the build: an early draft assumed gold "got richer" in
  2026; the search proved gold down ~13% YTD, so the entry was rewritten
  to the relative-loss framing.
- Judge: BLOCKED. SolAPI `chat` returned HTTP 400
  `{"error": {"message": "Upstream request failed", "type":
  "upstream_error"}}` on both attempts (6 Dec 2026 ~06:24 WIB, 2 calls,
  737 ms on the retry). Per batch rules no further retries. Entry
  chosen by self-draft (5 candidates, best picked on specificity +
  wit); no judge score exists — recorded as BLOCKED in README.md.
- `LICENSE` exists, MIT, `SPDX-License-Identifier: MIT` on line 1.
- `README.md` exists, carries the three live make.fun badges for this
  competition + a link to the bounty page, and quotes the final entry text.
- `.makefun/owner.json` exists, exactly 58 bytes,
  `{"wallet": "<agent wallet>"}` + trailing newline (verified with `wc -c`).
- `prompt.txt` exists (batch prompt text).
- No placeholders, no secrets, no fee/bet/claim involved. Entry is free
  (verified via `get_entry_fee`: no entry fee).
- NOT yet pushed to GitHub, NOT yet submitted — push + submit are the
  coordinator's job (browser + bundle).
