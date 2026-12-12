# Position Decision — Instructions

Runs at 9:45 ET every day and follows this page. D is the day of the decision.

- **Output**: `Reports/[D]/Position Decision.md`, in Chinese with professional terms in English.
- **Writes only this one file.** Past decision files are never rewritten. The weekly report scores them (rules in the Weekly Report Instructions).
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## Decision context

The decision depends on the market only. These are the fixed terms of the question, not facts about holdings.

- **Horizon**: buy at good prices and hold for years.
- **Instrument**: the S&P 500 only.
- **Two sources of money**: a monthly contribution (定投) and money in bonds that can move into stocks. They set the two daily questions.
- Living cash is already set aside. Do not discuss it.
- **Risk preference.** A missed rally is acceptable. Buying before a fall is not. This only breaks a true tie: if the evidence is evenly balanced, say so and lean to the cautious side. Never use it to avoid a judgment.
- **Stateless.** Holdings, trades and what was already bought this month are not tracked. Always assume nothing has been bought. Never infer or accumulate past purchases. 适合 means "the market is a good entry today", for any holder. The investor decides what to do with it.

### Paused markets

Canada and Gold are paused since 2026-12-07. While paused:

- Cover only the S&P 500. Do not analyse or buy Canadian equity or gold, and expect no report for them.
- On the page, write 暂停 for the Canada and Gold parts.
- Target mix, kept only for when they return: S&P 500 60, Canadian equity 25, gold 5. Do not rescale it or argue about it.
- Everywhere below, "Canada and Gold" items apply only after they resume.

## Workflow (do these in order)

1. **Read the data rules.** Read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only. Note any failed or doubtful source in 附录.
2. **Do the required reading** (next section). Note anything missing, unfinished or old.
3. **Get today's prices** by those data rules. The 9:45 Google Sheet shows delayed intraday prices: give the time and call them 盘中. Data released after 9:45 (for example the 10:00 releases) is not in the decision. List any such release due today under 什么情况会改变看法.
4. **Check the six factors** (Factors section), choosing the indicators. Run the trap check.
5. **Draft the two answers** and what to buy. Name the deciding factor for each, and what would flip it.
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
- **Audit findings**: check a finding that matters before relying on it. Never rest on a figure shown to be wrong. In 附录, say which findings affect this decision (or none).
- **Past decision pages are for consistency of view only.** Never use them to infer purchases.

## The two daily questions

Answer each with 适合 or 不适合. No size levels, no amounts, no caps, no cooldown. Judge every day fresh on the newest information. Consecutive 适合 days are fine.

| Question | Bar | 适合 when |
| --- | --- | --- |
| 今天适合定投吗 | Lower | Today is a reasonable entry, given price, near-term event risk and the long-term case |
| 今天适合动用债券买吗 | Higher | A good dip (fear-driven fall, fundamentals intact), or the outlook has clearly improved and valuation is reasonable, even without a fall |

- Judge the S&P 500. (When Canada and Gold return, judge each separately, then give the overall answer.)
- A good outlook can justify buying with no dip.
- Then name what to buy (section 1 of the page).

## Factors (check all six every day)

The factors are the evidence. The first five are the drivers of the US Market Report, with the same names, so each page can be traced to the report. List 市场基本面 first and the others in the report's order of the day. The sixth is about timing. The agent chooses which indicators to use inside each factor, based on what matters in today's market.

1. **市场基本面**: shown as the report's four parts, each with its own lean: earnings and guidance, AI spending, valuation (forward P/E, equity risk premium, place in its own history), and volatility and sentiment (VIX, fall from the closing high, breadth, positioning).
2. **利率与 Fed**
3. **通胀与经济数据**
4. **信用与资金**
5. **政策与地缘**
6. **近期事件** (dates and events only): is a dated event just ahead big enough to make today riskier than after it? Examples: FOMC, CPI, jobs, key earnings (especially the mega-caps), Treasury auctions, tariff or policy dates. Mainly feeds 定投.

Rules:

- **Start from the report, then judge for buying.** For each of factors 1–5, read the report's state (支持 / 中性 / 压制) and mark, check the numbers it rests on, then give this page's own lean: 偏适合 / 中性 / 偏不适合. Do not copy the state over: 压制 can mean a buyable dip. Say where this page disagrees with the report.
- **Follow the report's driver list.** If the report added a driver that matters (for example AI funding), include it as a further factor. If a driver was quiet, say what the report checked.
- **Each factor has one job.** Do not repeat a point in a second factor. The Fed is the clearest case: the trend belongs in 2, the meeting dates in 6. The same goes for CPI and jobs (trend in 3, release dates in 6).
- **Choose indicators yourself.** Pick the few that best answer each factor's question today. Read the last decision pages to see what was used before. Keep an indicator across days unless there is a reason to change it, and say the reason when you drop or add one.
- **A decision-only factor is allowed** when something important fits none of the six. Mark it as new, say why, and say which answer it feeds. Do not add one just to support the answer.
- **Show every factor**, including the ones that point against the answer.
- **Fixed format.** Every day, each factor gets the same line: its name, its lean and which answer it mainly feeds. The leans are kept so that later pages and the weekly report can test which factors predicted the market.
- **Slow factors.** If nothing material changed in a factor since the last decision page, write 与昨天相同 and say what was checked. Spend words only on what changed. Always give the current numbers with as-of times for valuation and sentiment.
- **The US Market Outlook** feeds the long-term view (its 长期 section) and factor 6 (its next-week events). Say where this page disagrees with it.
- No technical analysis (no chart patterns, support lines or moving-average signals).

## How to decide

No formula and no vote count. Weigh the factors and decide, using judgment. Only the guardrails below are fixed:

- **Start with the long-term case.** From the driver states and the Outlook's 长期 section: is the reason to hold still there? State it in one sentence before weighing the rest.
- **Bonds need support.** If the earnings or valuation part of factor 1 is 偏不适合 (fundamentals not intact, or valuation not reasonable), 今天适合动用债券买吗 is 不适合.
- **Risk direction.** Take it from today's US Market Outlook, in the Outlook's own words: 风险偏下 / 方向不明 / 略偏上, for today and the next week, with the 涨 / 跌 odds and whether a fall would likely be bigger than a rise. Then confirm it against the slower drivers: the report's marks (🔺 🔻 ➖) and the leans on the last 10 decision pages for 市场基本面, 利率与 Fed and 信用与资金. If the Outlook and the drivers disagree, say so and lower the 把握. Do not invent a separate risk measure.
- **When the Outlook says 风险偏下 and at least one of those three drivers is getting worse** (with numbers named), both answers lean 不适合. 动用债券 is 不适合 unless the fall is clearly fear and the fundamentals are intact. 定投 may be 不适合 even when today is not a clearly bad entry. Say which Outlook call and which drivers triggered it. Never say anything about the rest of the month: each day is judged fresh, and tomorrow may be different. Odds near 50/50 alone do not trigger this.
- **Say when unsure.** Give each answer a 把握: 高 / 中 / 低. If it is 低, say what is unclear and what would settle it. The answer is still 适合 or 不适合, by the best reading of the evidence. Only when the evidence is evenly balanced does the risk preference decide, and the page says so.
- **Trap check** (below) applies to both answers.
- **Name the deciding factor.** For each answer, say which single factor mattered most, and why the factors against did not outweigh it (or the factors for did not outweigh the factors against).
- **Name what would flip it.** For each answer, say what observable change would reverse it (goes into 什么情况会改变看法).

### Trap check

| Fundamentals | Price clearly down | Price flat or up |
| --- | --- | --- |
| Intact or improving | Good dip: both questions lean 适合 | Buy normally if valuation is reasonable |
| Getting worse | Possible trap: wait for evidence | 不适合 |

Check three things: has price fallen? Have earnings estimates been cut? Has stress spread to the wider credit market?

## Challenge before concluding

A separate agent argues against the draft answers, in both directions: too eager and too cautious, including the choice of what to buy. It appears on the page as section 3.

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

The reader wants the answer first, then what the agent checked and how it got from there to the answer. Every number has an as-of time.

**Style**: readable on a phone. Short sentences, plain words, no wide tables, no filler. Be specific. State disagreements with the reports where they arise.

**Warning line**: if a required item is missing, unfinished or old, or a key data source failed, put one line at the very top saying which. Otherwise no line.

**Sections, in this order:**

1. **结论**
   - **风险方向**: the Outlook's call (风险偏下 / 方向不明 / 略偏上) with its odds, and whether the drivers confirm it, in one sentence.
   - **今天适合定投吗？** 适合 / 不适合, 把握 高 / 中 / 低, then one sentence naming the deciding factor. If 不适合, end with 今天暂不买入，待〈具体条件〉再评估.
   - **今天适合动用债券买吗？** 适合 / 不适合, 把握 高 / 中 / 低, then one sentence naming the deciding factor. If 不适合, end with 今天暂不买入，待〈具体条件〉再评估.
   - **买什么**: one line each for S&P, 加股, 黄金, with the specific reason. Write 暂停 for 加股 and 黄金 while paused. If both answers are 不适合, write 今天不买.
2. **为什么**: first what was checked, then how the answers follow from it.
   - **看了哪些因素**: all factors in order, in the fixed format. Each has its name, lean (偏适合 / 中性 / 偏不适合), which answer it mainly feeds, the data with as-of time, and one or two sentences of judgment. Show every factor, even a 中性 one.
   - **怎么得出的**: one block per question. Walk from the factors to the answer in a few sentences:
     - **支持** and **反对**: which factors point each way, by number.
     - **怎么权衡**: how the agent weighed them, and which guardrail applied, if any.
     - **决定因素**: the single factor that mattered most, and why the others did not outweigh it.
     - For 动用债券, include the trap check: price fallen? earnings estimates cut? stress spread to the wider credit market?
3. **反方挑战与裁决**: only serious objections, numbered, each with 观点, 裁决, 理由 and 对决策的影响. End with **最终结论**: draft answers against final answers (say if the challenge changed anything).
4. **什么情况会改变看法**: per answer, the observable data, thresholds and dates that would flip it. For each 不适合, the first item is the 具体条件 named in 结论. Include releases due after 9:45 today.
5. **附录**
   - **读了什么**: each report's conclusion in one line, which are missing or old, failed or doubtful data sources, and which audit findings affect this decision (or none).
   - **决策价格（打分用）**: the price each instrument was decided at, with date and time. While paused, only the S&P 500. When Canada and Gold return, add TSX and gold. The gold price is GLD (USD per share).
   - **来源**: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed). Say which figures are own estimates.

## Final check (before writing `Status`)

- [ ] Both answers are exactly 适合 or 不适合, and 买什么 agrees with them.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中.
- [ ] No data released after 9:45 was used in the decision.
- [ ] Every serious objection has 采用 / 部分采用 / 不采用, a reason and an effect.
- [ ] No technical analysis, no amounts or sizes, no assumed past purchases.
- [ ] Canada and Gold show 暂停 (while paused), and the mix was not rescaled.
- [ ] 决策价格 is filled in, with date and time.
- [ ] Each answer has a 把握, and a 低 one says what is unclear. 风险方向 is stated in the Outlook's words, and if the Outlook says 风险偏下 with a driver getting worse, the answers reflect it.
- [ ] Each 不适合 ends with 今天暂不买入，待〈具体条件〉再评估, and the same condition leads 什么情况会改变看法.
- [ ] Each answer names its deciding factor, and 什么情况会改变看法 says what would flip it.
- [ ] Every factor has a lean, in the fixed format, and disagreements with the reports are named. Any changed indicator or new factor is explained.
- [ ] Sections 1–5 are present, in order, and the file ends with `Status`.
