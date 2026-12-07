# Gold Source Notes - 2026-12-07

S5 (final report step) for `Reports/2026-12-07/Gold Market Report.md`. Written 2026-12-07 after 04:15 ET. Inputs: the S3 draft (Status: complete) and the S4 audit (Status: complete). Web pages were read through a fetch helper; FRED, Newsquawk, Continuum, Kitco off-the-wire, FXLeaders, Bloomberg body and FXStreet were refused (permission not answered or robots). The number check below compares every figure in the final report with the snapshot or a cited source.

## Failed (could not be read this run)

| Source | What it was needed for | Evidence | Effect |
| --- | --- | --- | --- |
| FRED DFII10 CSV (fred.stlouisfed.org/graph/fredgraph.csv?id=DFII10) | 10Y TIPS 12-04 | Fetch refused: PROVENANCE_REQUIRED (permission not answered) | TIPS stays 没查到; nominal 10Y used with a break-even caveat |
| FRED GVZCLS CSV | GVZ 12-03 / 12-04 | Same refusal | GVZ 29.18 (12-03) kept as S3 read it; not re-checked |
| Kitco off-the-wire, "Fed rate hike seen next week, two on tap 2027" (12-04) | 2027 pricing | Same refusal | Kept as cited by the S4 audit from search result title only |
| Newsquawk Week in Focus (12-04) | CPI y/y consensus, BoC/RBNZ/RBA odds, Reuters poll count | Same refusal | Those figures labelled "经 S3，本次未能复核" |
| Continuum Economics November CPI preview | Core CPI forecast | Same refusal | Only the headline direction ("core rate to remain firm") is cited |
| Bloomberg 2026-12-07 PBOC article | China reserves | robots_disallowed | Title only; numbers from investinglive and fxbrokertrust |
| FXLeaders 12-07 gold article; FXStreet India 12-07 | Monday spot | robots_disallowed / client error | Monday spot taken from profilenews and Matrix News instead |
| Treasury Daily Par Real Yield Curve | 10Y real yield (audit O2 suggestion) | Search returned only truncated TextView links; no dated page reachable | TIPS 没查到 |

## Doubtful (used with a label, or dropped)

| Figure | Source | Why doubtful | Treatment |
| --- | --- | --- | --- |
| "12 月加息概率从 92.6% 升到 96.6%" (draft) | 金十 relaying CME FedWatch | Misread. The 12-04 09:05 ET item says hold 0%, 25bp 92.6%, larger 7.4%; the 12-06 17:03 item gives 25bp 96.6%, 50bp 3.4%. The probability of a hike stayed 100%; the 50bp tail shrank. The draft read it as a hawkish move. Also the 92.6% item is 09:05 ET, not 22:05 (S4 E1, confirmed in `code/data/jin10/2026-12-04.md` line 3094) | Rewritten as "50bp 尾部缩小"; CME's own 12-04 figure (94.6% / 5.4%) used as the English source |
| January cumulative +50bp 65.5% | 金十 only | No English source; Kalshi had 55% for January as of 11-29 (FourWeekMBA), stale and a different measure | Dropped as a figure; report says "1 月大约一半以上" |
| GLD holdings 1,034.433 t (12-04), CFTC net long 92,562 (12-01) | 金十 via W49 | Jin10 is allowed only for consensus/prior and same-day gold/oil prices; no English source found (search returned no SPDR or CFTC gold page for these dates) | Numbers removed; direction mentioned and labelled 金十 only |
| Oracle bond yield 8.55%, SoftBank 5Y CDS 585bp | 金十 article 12-06 22:45 ET | Jin10-only market figures | Numbers removed, source and time kept |
| India gold loan 23.3 trillion rupees | 金十 article | Jin10-only figure, not material | Dropped |
| GVZ 29.18 (12-03) | FRED, read by S3 (page copy 12-06 09:36 UTC) | Not re-checked by S4 or S5; the 12-01 value 29.30 matches W49's FRED read | Kept with label |
| CPI y/y consensus 3.7% / core 2.9%, Barclays −0.1% | Newsquawk via S3 | Page not reachable; m/m consensus confirmed by CME | y/y kept with label; m/m cited to CME |
| BoC 92%, RBNZ 88%, RBA 99.6% | Newsquawk via S3 | Not reachable | BoC odds kept with label; RBNZ/RBA odds dropped from the final |
| Monday spot $3,767 | Matrix News | No clock time; single secondary source quoting ANSA | Shown as a range with profilenews $3,773.13 (WSJ snapshot 03:53 UTC) |
| New York Fed 1-year inflation expectations at ~11:00 ET 12-07 | 金十 calendar | No English check | Kept with label |
| WTI $84.70 / Brent $93.2 (12-07 03:28 ET) | 金十 | Allowed as same-day preliminary oil price | Labelled 初值 |

## Matched (checked against a second source)

| Figure (date) | Draft source | Check | Result |
| --- | --- | --- | --- |
| Spot ~$3,793.40, +1.63% (12-04 late US trade) | Kitco via W49 | Kitco PM 12-04 read: "trading near $3,793.40 an ounce, up $60.70, or 1.63%" (CAD quote stamped 5:08 p.m. ET) | Match |
| Nonfarm −6,000 vs ~+90,000; unemployment 4.0% (12-04) | FXStreet / W49 | Kitco PM 12-04; 金十 12-04 09:05 | Match |
| F-16 friendly fire (incident 12-04, announced 12-06) | 金十 | CBS News 12-06 15:45 ET: CENTCOM preliminary investigation, "incorrect targeting by another U.S. aircraft" | Match (preliminary) |
| China PBOC end-Nov gold 78.94M oz, +0.64M oz (~19.9 t), 25th month (12-07) | 金十 (published after S3/S4) | investinglive 12-07 and fxbrokertrust 12-07 both give 78.94M oz, Oct 78.30M, ~640,000 oz, 25 months; Bloomberg headline agrees | Match; tonnage 0.64M × 31.1035 g = 19.9 t (my calculation) |
| China October +25.8 t | Audit (GKToday title) | equedia title "PBOC Adds 830,000 Ounces to October" (830k oz ≈ 25.8 t) | Match by title |
| WGC October: +$2.7B, 4,275 t record, North America −$512M, Europe +$1.8B, Asia +$1.3B, YTD $41B | WGC via S3 | Money Metals 11-06 (WGC data): all match | Match; but "连续第四个月" is Asia's streak, not global. Draft corrected |
| 12 月 25bp ~95% | 金十 | CME Group 12-04 video: 94.6% / 5.4% | Match in substance |
| CPI consensus headline 0.0% m/m, core +0.2%; October +0.4% / +0.3% | Newsquawk via S3 | CME Group 12-04 video | Match |
| BoC 12-09 9:45 ET; FOMC 14:00 ET | W49 / Newsquawk | profilenews 12-07 calendar table | Match |
| Fed funds range 3.75%–4.00% now | Audit (watchlist) | FourWeekMBA: "target range 3.75%-4%" | Match |
| 10Y ~5.0% on 12-04 | Sheet TNX 5.022% (13:59) | Kitco PM 12-04: "moving toward 5.00%" | Match in substance |

## New sources (first used this run)

- CME Group video page (cmegroup.com/videos/2026/12/04/...): official CME commentary, dated; good for FedWatch and consensus. Reuse.
- CBS News (cbsnews.com): dated, names CENTCOM; good for US military events.
- investinglive.com and fxbrokertrust.com: both restate PBOC data with the same numbers; use only with a second source.
- profilenews.com: aggregates a WSJ early-Asia price table with a UTC stamp, plus an event calendar; a secondary source, label it.
- web.matrixnews.in: secondary, no clock time; weak.
- Money Metals (moneymetals.com): republishes WGC monthly ETF commentary with figures when gold.org cannot be opened.

## Number check (final report)

Every figure in the final report was compared with the snapshot or a cited source.

- Snapshot 2026-12-07: GLD 346.91 / +1.19 / 12-04 20:00 ✓; S&P 500 7,297.07 / −1.47 ✓; Nasdaq 24,186.78 / −2.37 ✓; VIX 21.67 / +17.39 ✓; TNX 50.22 → 5.022% (12-04 13:59) ✓; NVDA −7.81 ✓; ORCL −9.42 ✓; dxy 105.04 (12-06 21:51) ✓. Snapshot 2026-12-05: dxy 104.95 (12-04 16:59) ✓.
- Calculations (re-run): 346.91 / 334.40 − 1 = +3.74% ✓; 346.91 × 1.02 = 353.85, × 0.98 = 339.97 ✓; 3,793.40 × 1.02 = 3,869, × 0.98 = 3,718 ✓; DXY 104.95 × 0.99 = 103.90, × 1.01 = 106.00 ✓; Nasdaq 24,186.78 × 0.95 = 22,977 ✓ (bear signal "周跌超 5%"); TNX ±10bp = 4.92% / 5.12% ✓; 29.18 / √52 = 4.05% ✓; normal P(|x| < 2%) = 37.9% (σ 4.05%), 46.3% (σ 3.24%) ✓; with a −0.6% start: bear 36.5% / bull 26.0% (σ 4.05%), bear 33.3% / bull 21.1% (σ 3.24%) ✓; Monday spot vs Friday: 3,767 → −0.70%, 3,773.13 → −0.53% ✓; probabilities 27 + 42 + 31 = 100 and 28 + 43 + 29 = 100 ✓.
- Dot plot levels: 4.00–4.25% after a December hike, midpoint 4.125%; +25bp steps give 4.375 / 4.625 / 4.875% ✓.
- No figure in the final report rests on Jin10 alone except same-day gold, oil and Shanghai prices (labelled 初值), the Fed odds relayed from CME (with CME's own English figure alongside), and the New York Fed calendar time (labelled).

Status: complete
