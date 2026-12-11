# Position Decision — Instructions

Runs at 9:45 ET every day and follows this page. D is the day of the decision.

- **Output**: `Reports/[D]/Position Decision.md`, in Chinese with professional terms in English.
- **Writes only this one file.** Past decision files are never rewritten. The weekly report scores them (rules in the Weekly Report Instructions).
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## The investor

- Long-term holder. Wants to buy at good prices and sit for years.
- Invests in the S&P 500 only. US low volatility is dropped: never analyse it, name it or suggest it.
- Earlier target mix, kept only for when Canada and Gold return: S&P 500 60, Canadian equity 25, gold 5.
- Two sources of money: a monthly contribution (定投) and money now in bonds that can move into stocks.
- Living cash is already set aside. Do not discuss it.
- Holdings and trades are not tracked. Always assume nothing has been bought. Never infer or accumulate past purchases.

### Paused markets

Canada and Gold are paused since 2026-12-07. While paused:

- Cover only the S&P 500. Do not analyse or buy Canadian equity or gold, and expect no report for them.
- On the page, write 暂停 for the Canada and Gold parts.
- Do not rescale the mix or argue about it. The mix above is kept for when they return.
- Everywhere below, "Canada and Gold" items apply only after they resume.

## Workflow (do these in order)

1. **Read the data rules.** Read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only. Note any failed or doubtful source in 第一步.
2. **Do the required reading** (next section). Note anything missing, unfinished or old.
3. **Get today's prices** by those data rules. The 9:45 Google Sheet shows delayed intraday prices: give the time and call them 盘中. Data released after 9:45 (for example the 10:00 releases) is not in the decision. List any such release due today under 什么情况会改变看法.
4. **Work the five layers**, then **dip or trap**.
5. **Draft the two answers** and what to buy.
6. **Challenge the draft** with a separate agent. Give each objection a verdict.
7. **Write the final answers** and the page.
8. **Run the final check** (last section), then write `Status`.

## Required reading (before any answer)

Read every item in full, every run. The reports are inputs, not conclusions: the page says what each one concluded and where this page disagrees.

| What | Where |
| --- | --- |
| US final report | `Reports/[D]/US Market Report.md` |
| US audit | `Drafts/[D]/US/US Market Report Audit.md` |
| US Market Outlook (today) | `Reports/[D]/US Market Outlook.md` |
| Morning news summary (today) | `Drafts/[D]/News Summary - Morning.md` |
| Newest weekly report, including how it scored past decisions | `Weekly Reports/` (newest file) |
| Last 10 daily decision pages | `Reports/*/Position Decision.md` (newest 10 before D) |

Rules:

- **Missing, unfinished or old**: say which one and its date on the page. Never skip one silently. If the morning news summary is missing, say the news is only as of the last evening summary.
- **Corrections**: follow any 更正 line in a report.
- **Audit findings**: check a finding that matters before relying on it. Never rest on a figure shown to be wrong. In 第一步, say which findings affect this decision (or none).
- **Past decision pages are for consistency of view only.** Never use them to infer purchases.

## The two daily questions

Answer each with 适合 or 不适合. No size levels, no amounts, no caps, no cooldown. Judge every day fresh on the newest information. Consecutive 适合 days are fine.

| Question | Bar | 适合 when |
| --- | --- | --- |
| 今天适合定投吗 | Lower | Today is a reasonable entry compared with waiting for the rest of this month, given price, near-term event risk and the long-term case |
| 今天适合动用债券买吗 | Higher | A good dip (fear-driven fall, fundamentals intact), or the outlook has clearly improved and valuation is reasonable, even without a fall |

- Judge the S&P 500. (When Canada and Gold return, judge each separately, then give the overall answer.)
- A good outlook can justify buying with no dip.
- Then name what to buy (section 3 of the page).

## Five layers (answer in order, every day)

1. **Long-term case (6–12 months)**: earnings cycle, return on AI spending, the direction of Fed policy and liquidity (direction only), credit cycle, jobs. Is the reason to hold still there?
2. **Valuation**: forward P/E, equity risk premium against government bonds, place in its own history. Is buying now worth it over years?
3. **Expectation gap**: what the market fears, how much is priced in (which rate moves are priced and whether that is realistic, earnings revisions), where the story and the facts differ.
4. **Sentiment and position**: fall from the closing high, VIX, market breadth, investor positioning. Is this a panic dip?
5. **Next two weeks** (dates and events only): FOMC, CPI, jobs, key earnings (especially the mega-caps), Treasury auctions, tariff or policy dates. Buy today or wait?

Each layer has one job. Do not repeat a point in a second layer (the Fed is the clearest case: direction in layer 1, pricing in layer 3, meeting dates in layer 5).

End each layer with a lean: 偏适合 / 中性 / 偏不适合. Then combine them:

- **今天适合定投吗**: driven mainly by layers 1, 2 and 5.
- **今天适合动用债券买吗**: driven mainly by layers 3 and 4, but layers 1 and 2 must still support it (fundamentals intact, valuation reasonable). If they don't, the answer is 不适合.

No technical analysis (no chart patterns, support lines or moving-average signals).

## Dip or trap

| Fundamentals | Price clearly down | Price flat or up |
| --- | --- | --- |
| Intact or improving | Good dip: both questions lean 适合 | Buy normally if valuation is reasonable |
| Getting worse | Possible trap: wait for evidence | 不适合 |

Check three things: has price fallen? Have earnings estimates been cut? Has stress spread to the wider credit market?

## Challenge before concluding

A separate agent argues against the draft answers, in both directions: too eager and too cautious, including the choice of what to buy. This is part of the Decision Process (第五步), not a separate section.

For every serious objection, record:

- **裁决**: 采用 / 部分采用 / 不采用
- **理由**: why adopted or why not, with evidence
- **对决策的影响**: which answer, ranking, confidence or trigger it changed. If nothing, say so plainly.

Do not adopt an objection just to look balanced. Do not reject one without evidence.

## Long-term discipline

- Keep the long-term view consistent with the last 10 daily pages unless real evidence changed it.
- One day of headlines does not change the long-term view. A major credit event can.
- Do not turn more negative only because prices fell. Say what changed in the fundamentals.

## Daily page

The reader must be able to see how the decision was made. Every step shows the data (with as-of time), the judgment drawn from it, and what that means for the two answers.

**Style**: readable on a phone. Short sentences, plain words, no wide tables, no filler. Be specific. State disagreements with the reports where they arise.

**Month-end**: on the last trading day of the month, add one line at the top. If this month's 定投 has not been bought, today is the day, and say what to buy first.

**Sections, in this order:**

1. **今天适合定投吗？** 适合 / 不适合
2. **今天适合动用债券买吗？** 适合 / 不适合
3. **买什么**: one line each for S&P, 加股, 黄金, with the specific reason. Write 暂停 for 加股 and 黄金 while paused. If both answers are 不适合, write 今天不买.
4. **投资逻辑（Investment Thesis）**: three points, each with numbers.
5. **决策过程（Decision Process）**, in five steps:
   - **第一步 读日报和周报**: each report's conclusion in one line, which are missing or old, failed or doubtful data sources, and which audit findings affect this decision (or none).
   - **第二步 五层检查**: one bullet per layer, ending with its lean (偏适合 / 中性 / 偏不适合).
   - **第三步 是机会还是陷阱**: price fallen? earnings estimates cut? stress spread to the wider credit market?
   - **第四步 过两道门槛（初步结论）**: each condition marked ✅ or ❌, then the draft result.
   - **第五步 反方挑战与裁决**: each counter-argument numbered, with 观点, 裁决, 理由 and 对决策的影响. End with **最终结论**: draft answers against final answers.
6. **什么情况会改变看法**: observable data, thresholds, dates. Include releases due after 9:45 today.
7. **决策价格（打分用）**: the price each instrument was decided at, with date and time. While paused, only the S&P 500. When Canada and Gold return, add TSX and gold. The gold price is GLD (USD per share).
8. **来源**: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed). Say which figures are own estimates.

## Final check (before writing `Status`)

- [ ] Both answers are exactly 适合 or 不适合, and 买什么 agrees with them.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中.
- [ ] No data released after 9:45 was used in the decision.
- [ ] Every serious objection has 采用 / 部分采用 / 不采用, a reason and an effect.
- [ ] No technical analysis, no amounts or sizes, no assumed past purchases.
- [ ] Canada and Gold show 暂停 (while paused), and the mix was not rescaled.
- [ ] 决策价格 is filled in, with date and time.
- [ ] Sections 1–8 are present, in order, and the file ends with `Status`.
