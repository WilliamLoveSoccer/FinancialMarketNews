# Bearish Research Analyst Report - 2026-12-20

- Date D: 2026-12-20
- Written at: 2026-12-20 16:05 ET
- Missing inputs: None. Rerun requested at 2026-12-20 15:52 ET; replaces the 2026-12-20 15:45 ET version (Chinese, older template). Google Sheet read at 2026-12-20 15:54 ET; the US market was closed 2026-12-19 and 2026-12-20, so every sheet price is the 2026-12-18 close. Equity index and oil futures reopen 2026-12-20 18:00 ET, after this run, so this report has no futures prices.
- Previous report: Drafts/2026-12-19/Bearish Research Analyst Report.md

## Core Thesis
- Narrative: From 2026-12-15 to 2026-12-18 the S&P 500 rose +5.9% on multiple expansion while the 10-year yield did not fall and a January hike stayed above 80% priced, so the earnings yield over the 10-year yield shrank to 0.85 percentage points. Fed officials now tie inflation to demand and AI investment, and the rally itself loosens financial conditions, so the case for a third hike grows while the multiple leaves no room for one. Higher rates also reach the 2027 earnings plan, where about 42% of consensus growth sits in Nvidia and Micron at record forecast margins, and lenders are already tightening terms for the largest AI buyer. Oil is the swing input for headline inflation, and the Houthis have moved from the Saudi pipeline to the Red Sea ports. The valuation, the earnings plan and the oil relief all assume rates stop rising; the market is not pricing the case where they do not.
- Short term (1 month, to 2027-01-21): Stance Leaning bearish | Confidence Not very sure | Rests on: fed-hikes, oil-hormuz
- Long term (6 months, to 2027-06-18): Stance Leaning bearish | Confidence Not very sure | Rests on: ai-earnings-concentration, fed-hikes
- Confidence rationale: dated, asymmetric releases (2026-12-23 core PCE, 2027-01-13 CPI) support the short term, but it now rests mostly on fed-hikes; the long term rests on one chain (hikes → tighter AI funding → earnings cuts) with no link yet confirmed by hard data.

## Bearish Case

### fed-hikes Fed keeps hiking while the equity cushion over Treasuries is 0.85 percentage points
- Driver: Rates and the Fed
- Window: Both (mainly: Short term)
- Evidence strength: Strong
- Key facts:
  - Probability of a 25bp hike at the 2027-01 FOMC: 82.7% | 2026-12-18 18:39 | Futures | CME FedWatch via Jin10 "加息25个基点的概率为82.7%" (code/data/jin10/2026-12-18.md; reading: hike priced)
  - 10-year yield: 4.979% | 2026-12-18 13:59 tradetime | Close | Google Sheet TNX 49.79 ÷ 10
  - Earnings yield minus 10-year yield: 0.85 percentage points (2026-12-15: 1.32) | 2026-12-18 | Own calculation | 100 ÷ 17.15 − 4.979; 17.15x = FactSet 16.9x × 7,301.33 ÷ 7,196.60
- Priced in: one hike in 2027-01 and about two in 2027 (LSEG via Reuters).
- Not priced in: a third hike; Williams says the outlook implies "somewhat higher interest rates". The multiple rose from about 16.2x to 17.15x in three days while the 10-year real yield rose to 2.86% (FRED, 2026-12-17).
- Impact: Moderate on the S&P 500 if this argument alone holds, downside, Short term, condition: 10-year yield closes above 5.00% and 2026-12-23 core PCE m/m ≥ +0.3% or 2027-01-13 core CPI m/m ≥ +0.3%
- Links: oil-hormuz: higher oil removes a reason for the Fed to stop | ai-earnings-concentration: higher rates raise the bar for record margins
- Strongest objection: forward P/E 16.9x is below the 5-year average 19.7x; November headline PCE consensus is about 0.0% m/m and gasoline is falling.
- Response: those averages formed with the 10-year yield mostly below 4%; gasoline lags the October–November oil drop, Brent rose +6.19% last week, and core PCE consensus is 3.3% y/y.
- Versus previous: Unchanged

### ai-earnings-concentration About 42% of 2027 index earnings growth rests on Nvidia and Micron, at record forecast margins
- Driver: Earnings and AI spending
- Window: Long term
- Evidence strength: Moderate
- Key facts:
  - CY2027 earnings growth: 16.4%; excluding Nvidia and Micron: 9.5% | 2026-12-18 | Consensus | FactSet
  - Nvidia and Micron share of CY2027 growth: about 42% | 2026-12-18 | Own calculation | (16.4 − 9.5) ÷ 16.4
  - CY2027 net profit margin: 16.4%, a record since 2008 if achieved | 2026-12-18 | Consensus | FactSet
- Priced in: SOXQ 80.34 (2026-12-18 close) and the SOX sit about 30% below the 2026-06 high; memory margin risk is in Micron (−6.22% on 2026-12-18).
- Not priced in: index-level forecasts have not moved, though analysts overestimate full-year EPS by 5.9% on average (FactSet, 2001–2025). Big AI buyers are cutting cost: lenders tighten OpenAI chip-backed loans, "OpenAI在寻求以芯片作为抵押获得融资时，尤其面临贷款机构提出的更高要求" (Jin10 2026-12-20 06:08 citing FT, code/data/jin10/2026-12-20.md; reading: financing harder), and 56% of fund managers expect a cloud capex cut within 6 months (BofA, 2026-12).
- Impact: Large on the S&P 500 if this argument alone holds, downside, Long term, condition: CY2027 growth consensus below 12% before the 2027-04 earnings season, or a hyperscaler cuts 2027 capex guidance
- Links: fed-hikes: higher rates raise funding costs at the end of the AI order chain (OpenAI, CoreWeave)
- Strongest objection: the other 493 companies are forecast at 17.3% growth versus 14.0% for the Magnificent 7; Q4 2026 EPS estimates rose 1.1% since 2026-09-30.
- Response: the 493 include the AI supply chain (Micron is not in the Magnificent 7). Revisions are up; the weak point is that no index-level cut has appeared yet.
- Versus previous: Unchanged

### oil-hormuz Houthis now target Saudi Red Sea ports; Brent at $90.02 has not traded the weekend strikes
- Driver: Policy and geopolitics
- Window: Short term
- Evidence strength: Moderate
- Key facts:
  - Brent February contract: $90.02, +6.19% on the week | 2026-12-18 | Close (settlement) | The Circuitry
  - Coalition confirms a Jeddah gas company hit: "吉达的一家天然气公司当天遭也门胡塞武装无人机袭击" | 2026-12-20 03:05 | Official remark | Jin10 (code/data/jin10/2026-12-20.md; reading: Saudi side confirms)
  - Houthis declare all Saudi Red Sea ports targets: "吉达港及沙特在红海沿岸的所有港口都将成为打击目标" | 2026-12-19 13:52 | Official remark | Jin10 (code/data/jin10/2026-12-19.md)
- Priced in: pipeline attacks: the East-West pipeline was shut for several days in 2026-09 and a 2026-11-09 attack left operations unaffected (Al Jazeera); the 2026-12-20 pumping-station claim is unconfirmed.
- Not priced in: a port campaign on the Hormuz bypass, with Hormuz transits about 80% below pre-war (UKMTO, to 2026-12-16); all of it came after the 2026-12-18 close, first trade 2026-12-20 18:00.
- Impact: Small on the S&P 500 if this argument alone holds, downside, Short term, condition: Brent settles ≥ $95, or the East-West pipeline, Yanbu or Jeddah port is confirmed out of service
- Links: fed-hikes: higher oil lifts headline inflation and feeds the hike case
- Strongest objection: bypass strikes have recurred for three months without lasting outages, and on 2026-12-18 Energy led while the index still rose broadly.
- Response: agreed for the pipeline; the argument now rests on the confirmed Jeddah strike and the declared port campaign, which is why Impact is only Small.
- Versus previous: Weaker

## Changes Since Previous Report
- What really changed: coalition confirms a Houthi hit in Jeddah and the Houthis declare Saudi Red Sea ports targets ; lenders tighten OpenAI chip-backed financing (FT via Jin10, 2026-12-20) ; no price change (market closed, base still 7,301.33 on 2026-12-18)
- New arguments: None
- Dropped or weakened: positioning-unwind Moderate → Weak (no independent trigger; year-end flows work against it) ; oil-hormuz weaker (bypass attacks recur since 2026-09) ; credit-ai-funding, fed-independence, ai-policy-regulation, other-tails stay Weak, moved to Appendix ; Short-term Confidence lowered to Not very sure
- Earlier errors: fed-hikes cushion used FactSet 16.6x (0.83 percentage points), corrected to 16.9x (0.85) ; oil-hormuz treated IRGC mine claims and bypass attacks as new; both recur since 2026-09
- Threshold changes: oil-hormuz: "Hormuz traffic confirmed fully stopped, or Saudi refinery or Red Sea port confirmed out of service" → "East-West pipeline, Yanbu or Jeddah port confirmed out of service", reason: risk moved from Hormuz to the bypass; Brent ≥ $95 unchanged

## Upcoming Risk Events
| Date Time ET | Event | Bad-result threshold | Bad-result likelihood | Window | After 9:30? | Argument id |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-20 18:00 | Equity index and oil futures reopen; first trade of the weekend Jeddah, pipeline and Basra attacks | Brent futures more than 3% above $90.02 | Possible | Short term | Yes | oil-hormuz |
| 2026-12-21 | First full bond session after Trump said he wants to fire Fed Governor Cook | 30-year yield up more than 10bp in one day | Unlikely | Both | Yes | fed-independence |
| 2026-12-22 10:00 | December Conference Board consumer confidence (consensus 102.0) | Below 98 | Unlikely | Short term | Yes | fed-hikes |
| 2026-12-22 | Israeli PM Eisenkot meets Trump; agenda includes joint Middle East strategy (Axios via Jin10) | New military action on Iran announced and Brent settles ≥ $95 | Unlikely | Short term | Yes | oil-hormuz |
| 2026-12-23 08:30 | November PCE (core consensus +0.2% m/m, 3.3% y/y); Q3 GDP third estimate | Core PCE m/m ≥ +0.3% or y/y > 3.4% | Possible | Both | Yes | fed-hikes |
| 2026-12-24 13:00 | Early equity close; year-end rebalancing buying (about $140B) ends around here | S&P 500 closes below 7,196.60 on 2026-12-28 | Possible | Short term | Yes | positioning-unwind |
| 2026-12-30 | FOMC minutes | Most officials favour 2 or more hikes in 2027 | Possible | Both | Yes | fed-hikes |
| 2027-01-01 | Deadline for 50% US tariff on Canadian cars and trucks | Tariff takes effect | Unlikely | Short term | Yes | other-tails |
| 2027-01-08 08:30 | December payrolls | Payrolls positive and 2027-01-13 core CPI m/m ≥ +0.3% | Possible | Short term | Yes | fed-hikes |
| 2027-01-13 08:30 | December CPI | Core CPI m/m ≥ +0.3% | Possible | Both | Yes | fed-hikes, oil-hormuz |
| 2027-01-14 onward | Large-bank earnings | Any large bank raises loan-loss provisions citing AI or commercial loans | Possible | Long term | Yes | credit-ai-funding |
| 2027-01-19 | Entity List in-transit grace period ends | Nvidia or another S&P 500 company discloses a revenue hit | Unlikely | Long term | Yes | ai-policy-regulation |
| 2027-01-26 to 2027-01-27 | FOMC | 25bp hike with a signal for March | Possible | Both | Yes | fed-hikes |
| 2027-01 late onward | Hyperscaler earnings and 2027 capex guidance | Any hyperscaler cuts 2027 capex | Unlikely | Long term | Yes | ai-earnings-concentration |
| 2027-04 mid onward | Q1 earnings season | CY2027 growth consensus below 12% | Unlikely | Long term | Yes | ai-earnings-concentration |

## What Would Prove Me Wrong
| id | Metric | Threshold | Current value (as-of ET) | Status | Distance | Next check YYYY-MM-DD | Argument id |
| --- | --- | --- | --- | --- | --- | --- | --- |
| core-pce | November core PCE m/m | ≤ +0.2% | Not released; consensus +0.2% (2026-12-18, Reuters poll) | Not triggered | Consensus sits on the threshold | 2026-12-23 | fed-hikes |
| fedwatch-mar | CME FedWatch probability of 50bp cumulative hikes by 2027-03 | < 40% | 59.4% (2026-12-18 18:39) | Not triggered | 19.4 percentage points | 2026-12-23 | fed-hikes |
| ust10y-low | 10-year yield closes below threshold three sessions in a row | < 4.70% | 4.979% (2026-12-18 13:59 tradetime) | Not triggered | 27.9bp, 0/3 sessions | 2026-12-21 | fed-hikes |
| fed-cum-hikes | Cumulative hikes after the 2026-12-09 decision to 2027-06-18 | ≤ 25bp | 0bp (2026-12-18) | Not triggered | Judged at end of window | 2027-01-27 | fed-hikes |
| brent-80 | Brent settles below threshold three sessions in a row | < $80 | $90.02 (2026-12-18 settlement) | Not triggered | $10.02, 0/3 sessions | 2026-12-21 | oil-hormuz |
| brent-1221 | Brent February contract settlement on 2026-12-21 | ≤ $90.02 | Not traded since; last $90.02 (2026-12-18 settlement) | Not triggered | Judged at 2026-12-21 settlement | 2026-12-21 | oil-hormuz |
| cy27-growth | FactSet CY2027 earnings growth consensus | ≥ 15% | 16.4% (2026-12-18) | Triggered | — | 2027-01-08 | ai-earnings-concentration |
| soxq-75 | SOXQ closes above threshold five sessions in a row | > 75 | 80.34 (2026-12-18 16:00) | Not triggered | 1/5 sessions met, 5.34 above | 2026-12-24 | ai-earnings-concentration |
| strategist-27 | J.P. Morgan or Jefferies raise 2027 EPS growth to threshold before 2027-03-31 | ≥ 15% | About 13% (carried over, not re-verified) | Not triggered | About 2 percentage points | 2027-01-15 | ai-earnings-concentration |
| spx-vix-1228 | S&P 500 and VIX close on 2026-12-28 | S&P 500 > 7,196.60 and VIX < 18 | 7,301.33 and 17.39 (2026-12-18 close) | Not triggered | Both met now; S&P 500 104.73 points above, VIX 0.61 points below | 2026-12-28 | positioning-unwind |
| hy-5d | High-yield spread five sessions in a row | < 3.60% | 3.71% (2026-12-17, FRED) | Not triggered | 11bp, 0/5 sessions | 2026-12-21 | credit-ai-funding |
| cook-stays | Cook still in office on 2027-01-31 and 30-year yield has not risen more than 10bp in one day | Both hold | Cook in office; 30-year yield 5.375% (2026-12-18 close) | Not triggered | Judged 2027-01-31 | 2026-12-21 | fed-independence |
| usdjpy-155 | USD/JPY not below threshold before 2027-01-21 | ≥ 155 | 161.67 (2026-12-18 16:10) | Not triggered | 6.67 above; judged at end of window | 2026-12-28 | other-tails |

## Appendix

### Other Arguments
- positioning-unwind | Valuation and sentiment | Evidence strength Weak | three-day +5.9% is the largest since 2025-04; fund manager cash 3.5% (BofA sell-signal zone); ANT index-inclusion buying of about $12.7B executes before the 2026-12-21 open; year-end rebalancing buying of about $140B ends by 2026-12-31 | no independent trigger, its fall depends on fed-hikes January events; year-end seasonality (average +1.2% since 1950) and three sessions with more than 300 advancers work against it
- credit-ai-funding | Credit and funding | Evidence strength Weak | banks tighten lending to OpenAI (Reuters 2026-12-16; FT via Jin10 2026-12-20); OpenAI 2027 cash burn $40B; leveraged loan average price 94.34, a two-month low | high-yield spread −34bp in the week to 338bp (Credit Bubble Bulletin), FRED 3.71%; bond market does not confirm
- fed-independence | Policy and geopolitics | Evidence strength Weak | Trump said on 2026-12-18 he wants to fire Cook; White House report imminent; 30-year yield 5.375% | Supreme Court in 2026-06 required cause and a hearing, so removal is slow; market reaction to similar 2025 events was limited
- ai-policy-regulation | Policy and geopolitics | Evidence strength Weak | 47 entities added to the Entity List effective 2026-12-18, grace to 2027-01-19; Schumer calls AI guardrails and data-center limits the top priority of the new Congress's first 6 months; Senate passed an export-control bill with the Chip Security Act (Jin10 citing CNN, 2026-12-20 10:33) | divided government makes laws unlikely; executive branch leans to loosening (Trump on chip curbs: "这种情况相当荒唐", Jin10 2026-12-19 06:43, code/data/jin10/2026-12-19.md)
- other-tails | Other: tariffs, FX, cyber | Evidence strength Weak | 50% tariff on Canadian cars deadline 2027-01-01; USD/JPY 161.67 (State Street says about 165 likely triggers intervention); Marsh cyber insurance claims 141 in a week | all tail risks; Carney says a deal is "very close"

### Drivers Checked
- Inflation and economic data: fed-hikes (core PCE consensus 3.3% y/y; GDPNow Q4 2026 1.5%); slower growth hurts equities only alongside hikes, so it is not argued separately
- Credit and funding: credit-ai-funding (Other Arguments)
- Valuation and sentiment: positioning-unwind (Other Arguments); the valuation part is inside fed-hikes as the 0.85 percentage point cushion
- Other: other-tails (Other Arguments); also checked the Anthropic boycott ("DeClaude", Jin10 2026-12-20 04:44): ANT is not in the S&P 500, Checked, not enough to argue; Iran closes government offices on 2026-12-22 to save energy (Jin10 2026-12-20 14:08): domestic Iranian energy stress, no direct path to the S&P 500

### Additional Facts
- S&P 500: 7,301.33, +1.46% | 2026-12-18 16:40 tradetime | Close | Google Sheet read 2026-12-20 15:54 ET | all
- Nasdaq: 24,888.18, +1.92% | 2026-12-18 17:15 tradetime | Close | Google Sheet | ai-earnings-concentration
- VIX: 17.39, −14.67% (week −25.2%) | 2026-12-18 15:15 tradetime | Close | Google Sheet; weekly change from US Market Report 2026-12-20 | positioning-unwind
- NVDA: $141.22, +2.50% | 2026-12-18 16:00 tradetime | Close | Google Sheet | ai-earnings-concentration
- ORCL: $120.46, +0.37% | 2026-12-18 16:04 tradetime | Close | Google Sheet | credit-ai-funding
- DXY: 106.44, +0.35% | 2026-12-18 16:59 tradetime | Close | Google Sheet | fed-hikes
- Fed funds target range: 4.00%–4.25% | since 2026-12-09 | Official remark | Reuters via Hawaii Tribune-Herald | fed-hikes
- Probability of a 25bp hike at the 2027-01 FOMC: 85% | 2026-12-18 close | Futures | TheStreet Pro citing CME FedWatch (second source) | fed-hikes
- Probability of 50bp cumulative hikes by 2027-03: 59.4% | 2026-12-18 18:39 ET | Futures | CME FedWatch via Jin10 (code/data/jin10/2026-12-18.md) | fed-hikes
- 2-year yield: 4.822% | 2026-12-18 | Close | TheStreet Pro | fed-hikes
- 30-year yield: 5.375% | 2026-12-18 | Close | TheStreet Pro | fed-hikes, fed-independence
- 10-year real yield: 2.86% (2026-12-16: 2.81%) | 2026-12-17 | Close | FRED DFII10 | fed-hikes
- Forward P/E: 16.9x, at the 2026-12-17 close of 7,196.60 | 2026-12-18 | Consensus | FactSet Earnings Insight | fed-hikes
- Forward P/E at the 2026-12-18 close: 17.15x | 2026-12-18 | Own calculation | 16.9 × 7,301.33 ÷ 7,196.60 | fed-hikes
- Williams (NY Fed): "it does imply somewhat higher interest rates"; return of inflation to 2% pushed to 2029 | 2026-12-18 | Official remark | Reuters via Yahoo | fed-hikes
- November core PCE consensus: +0.2% m/m, 3.3% y/y | 2026-12-18 | Consensus | Reuters poll (via US Market Report 2026-12-20) | fed-hikes
- WTI January contract: $81.25 | 2026-12-18 | Close (settlement) | The Circuitry | oil-hormuz
- Hormuz transits: 174 in seven days, about 80% below pre-war | to 2026-12-16 | Official remark | UKMTO via Gulf News | oil-hormuz
- Crude rerouted via the East-West pipeline to Yanbu: about 4 mb/d | 2026-11-12 | Official remark | Reuters via Ynet | oil-hormuz
- East-West pipeline shut for several days after drone attacks; Brent reached $109 | 2026-09 | Official remark | AP via BNN Bloomberg; Al Jazeera | oil-hormuz
- East-West pipeline attack in Medina region, limited fire, "pipeline operations were unaffected" | 2026-11-09 | Official remark | Saudi Energy Ministry via Al Jazeera | oil-hormuz
- Houthis declare all Saudi Red Sea ports including Jeddah targets: "吉达港及沙特在红海沿岸的所有港口都将成为打击目标" | 2026-12-19 13:52 ET | Official remark | Jin10 (code/data/jin10/2026-12-19.md) | oil-hormuz
- UKMTO: a tanker hit by an unknown projectile 22.5 nautical miles south of Al Faw, Iraq: "一艘油轮在伊拉克法奥以南22.5海里处遭不明抛射物击中，船体受损" | 2026-12-20 08:46 ET | Official remark | Jin10 (code/data/jin10/2026-12-20.md) | oil-hormuz
- IRGC claims two unauthorized tankers hit mines in Hormuz; no independent confirmation | 2026-12-20 11:55 ET | Official remark | Jin10 (code/data/jin10/2026-12-20.md) | oil-hormuz
- Ambrey: 504 ships affected globally, about 6x last year, risk expected to last into 2027 | 2026-12-19 23:50 ET | Consensus | Jin10 (code/data/jin10/2026-12-19.md) | oil-hormuz
- AAA gasoline average: $3.3491, −8.5 cents on the week | 2026-12-19 | Official remark | AAA via Energy News Beat | fed-hikes, oil-hormuz
- Micron: $806.37, −6.22% | 2026-12-18 | Close | Yahoo Finance | ai-earnings-concentration
- CY2027 earnings growth, Magnificent 7 versus other 493: 14.0% versus 17.3% | 2026-12-18 | Consensus | FactSet | ai-earnings-concentration
- CY2027 net profit margin: 16.4%, a record since 2008 if achieved | 2026-12-18 | Consensus | FactSet | ai-earnings-concentration
- Average analyst overestimate of full-year EPS: 5.9% (2001–2025) | 2026-12-04 | Consensus | FactSet | ai-earnings-concentration
- Fund managers expecting a hyperscaler capex cut within 6 months: 56% (2026-10: 29%) | 2026-12 | Consensus | BofA survey via Broad Spectrum Finance | ai-earnings-concentration
- Meta plans per-role monthly AI token budgets: "从鼓励员工比拼AI用量，到按岗位分配每月预算，Meta开始收紧成本管理。" | 2026-12-20 02:41 ET | Official remark | Jin10 (code/data/jin10/2026-12-20.md) | ai-earnings-concentration
- Goolsbee (Chicago Fed) flags "demand-driven inflation" from data centers | 2026-12-18 | Official remark | Reuters via Yahoo | fed-hikes
- Forward P/E 5-year average 19.7x, 10-year average 19.1x | 2026-12-18 | Consensus | FactSet | fed-hikes
- Houthis claim strike on East-West pipeline pumping station No. 5, Jeddah port and Jizan port: "第三次行动，则以沙特首都利雅得东西输油管线上的第5号泵站为目标" | 2026-12-20 12:57 ET | Official remark | Jin10 (code/data/jin10/2026-12-20.md); Saudi has not confirmed | oil-hormuz
- Coalition strikes Houthi-held Ras Isa port | 2026-12-19 15:41 ET | Official remark | Jin10 (code/data/jin10/2026-12-19.md) | oil-hormuz
- Rubio: 20 to 30 energy ships cross Hormuz nightly | 2026-12-19 21:53 ET | Official remark | Jin10 (code/data/jin10/2026-12-19.md) | oil-hormuz
- US Treasury lifts sanctions on 6 companies and 9 tankers | 2026-12-19 04:35 ET | Official remark | Jin10 (code/data/jin10/2026-12-19.md) | oil-hormuz
- Q4 2026 EPS estimate change since 2026-09-30: +1.1% (5-year average −2.3%) | 2026-12-18 | Consensus | FactSet | ai-earnings-concentration
- Hyperscaler capex growth y/y, quarter to 2026-09-30: Amazon +120.1%, Alphabet +114.4%, Microsoft +103.0%, Meta +80.3% | 2026-09-30 | Official remark | company filings via US Market Report 2026-12-20 | ai-earnings-concentration
- High-yield spread (OAS): 3.71% | 2026-12-17 | Close | FRED BAMLH0A0HYM2 | credit-ai-funding
- Oracle 5-year CDS: 373bp, +162% year to date | 2026-12-16 | Close | Reuters via bdnews24 | credit-ai-funding
- USD/JPY: 161.67 | 2026-12-18 16:10 ET | Close | Jin10 | other-tails

### Evidence Strength
- Weakest link: ai-earnings-concentration has no figure yet showing an index-level earnings cut (FactSet CY2027 growth 16.3% → 16.4%; cy27-growth Triggered); fed-hikes and ai-earnings-concentration also pull against each other: the first needs an economy strong enough for more hikes, the second needs AI spending to weaken first, so a long-term fall needs both in sequence. oil-hormuz rests on one confirmed strike plus Houthi claims.
- Not found or not verifiable: Saudi confirmation of damage at East-West pipeline pumping station No. 5 ; independent confirmation of the IRGC "tankers hit mines" claim ; English report of the 2026-12-20 Basra tanker attack ; FT original on OpenAI chip-backed financing ; English original on Meta token budgets ; English report of the 2026-12-20 Senate export-control bill ; FRED high-yield spread for 2026-12-18 (published 2026-12-21) ; weekend equity and oil futures (open 2026-12-20 18:00 ET) ; December ISM manufacturing consensus ; current J.P. Morgan and Jefferies 2027 EPS growth forecasts

### Sources
[TheStreet Pro](https://pro.thestreet.com/market-commentary/the-sp-500-notches-its-first-three-straight-1-gains-since-april-2025-as-all-11-sectors-rise-again) ; [Reuters via The Standard](https://www.thestandard.com.hk/finance/article/351808/Stocks-close-higher-for-third-day-but-Micron-weighs-on-chip-rally) ; [FactSet Earnings Insight 2026-12-18](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121826A.pdf) ; [FactSet CY2027](https://insight.factset.com/sp-500-cy-2027-earnings-preview-analysts-expect-earnings-growth-of-16.4) ; [FactSet EPS overestimate](https://insight.factset.com/are-industry-analysts-overestimating-sp-500-eps-for-2027) ; [Reuters via Yahoo (Williams)](https://finance.yahoo.com/economy/policy/articles/feds-williams-says-demand-driven-151921453.html) ; [Reuters via Hawaii Tribune-Herald](https://www.hawaiitribune-herald.com/2026/12/18/nation-world-news/fed-officials-united-on-inflation-fight-but-keeping-rate-view-cards-close/) ; [FRED DFII10](https://fred.stlouisfed.org/series/DFII10) ; [FRED BAMLH0A0HYM2](https://fred.stlouisfed.org/series/BAMLH0A0HYM2) ; [The Circuitry](https://thecircuitry.to/article/brent-settles-at-9002-and-wti-at-8125-on-a-6-weekly-gain-mxtia3p6) ; [Energy News Beat](https://energynewsbeat.co/diesel/oil-posts-biggest-weekly-gain-in-two-months-as-iran-and-houthis-widen-attacks-but-u-s-pump-prices-keep-falling/) ; [Global Eye 24 (2026-12-20 Jeddah, pipeline)](https://globaleye24.com/news/houthis-claim-strikes-on-saudi-pipeline-pumping-station-and-jeddah-gas-firm-6214) ; [The Defense Post (2026-12-13)](https://thedefensepost.com/2026/12/13/houthis-claim-five-attacks-on-saudi-pipeline-jeddah-port-riyadh/) ; [AP via BNN Bloomberg (2026-09 pipeline shutdown)](https://www.bnnbloomberg.ca/markets/oil/2026/09/14/saudi-oil-pipeline-hit-in-strikes-will-be-mostly-out-of-service-for-several-weeks-for-repair) ; [Al Jazeera (2026-11-09 pipeline attack)](https://www.aljazeera.com/news/2026/11/10/saudi-arabia-reports-new-attack-on-key-east-west-pipeline) ; [Reuters via Ynet (2026-11-12 claim)](https://www.ynetnews.com/article/hyv9nox0gl) ; [Shafaq News (2026-12-11 tanker claim)](https://shafaq.com/en/World/IRGC-Navy-Two-oil-tankers-struck-Hormuz-mines) ; [IntelliNews (2026-09 tanker claim)](https://www.intellinews.com/iran-s-irgc-says-two-tankers-hit-mines-in-strait-of-hormuz-465241/) ; [Gulf News (UKMTO)](https://gulfnews.com/world/mena/middle-east-war-us-tightens-sanctions-on-iran-as-houthis-target-saudi-energy-facilities-1.500789300) ; [Bloomberg Government (export controls)](https://news.bgov.com/artificial-intelligence/new-export-controls-put-on-fast-track-after-jensen-huang-hearing) ; [Reuters via bdnews24 (OpenAI)](https://bdnews24.com/business/cb24aso1ae) ; [Credit Bubble Bulletin](https://creditbubblebulletin.blogspot.com/) ; [Broad Spectrum Finance (BofA survey)](https://broadspectrum.substack.com/p/broad-spectrum-finance-136-three) ; [Yahoo Finance (Micron)](https://finance.yahoo.com/markets/stocks/article/micron-stock-slumps-as-wall-street-says-some-guidance-was-underwhelming-171536827.html) ; [Federal Register 2026-26009](https://public-inspection.federalregister.gov/2026-26009.pdf) ; [Reuters via MarketScreener (Cook)](https://www.marketscreener.com/news/trump-says-he-would-like-to-fire-fed-s-lisa-cook-ce7850d2dd89f324) ; [CNBC via Longbridge (ANT index buying)](https://longbridge.com/en/news/309233757) ; [Google Sheet](https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit) ; [Jin10 2026-12-20](https://github.com/WilliamLoveSoccer/FinancialMarketNews/blob/main/code/data/jin10/2026-12-20.md) ; [Jin10 2026-12-19](https://github.com/WilliamLoveSoccer/FinancialMarketNews/blob/main/code/data/jin10/2026-12-19.md) ; [Jin10 2026-12-18](https://github.com/WilliamLoveSoccer/FinancialMarketNews/blob/main/code/data/jin10/2026-12-18.md)

Status: complete
