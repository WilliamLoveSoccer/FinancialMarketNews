# Weekly Report — Instructions

How the weekly report is written. It runs Saturday at 6:07am ET, after Friday's final reports, and reads this page every time. Output: `Weekly Reports/Weekly Report - [Week of year].md`.

- **Principle**: the daily reports write, the weekly report reads. It is built on this week's daily reports and outlooks, which have already filtered the news. It is not a fresh search of the whole week, apart from the blind coverage check.
- **Role**: the main agent, acting as chair of an investment committee. One page per week for the active markets. **Paused:** Canada and Gold are paused since 2026-12-07, so the page covers the US only; every Canada or Gold part below, including PREF (a Canadian fund holding), is skipped while paused and kept for re-enabling. A paused market's missing reports are not run-health problems.
- **Process**: the main agent creates the page and sends out one subagent per active market at once (US only now; Canada and Gold when re-enabled). Each reads every daily report, outlook and audit for its market from this week and the last weekly report, then writes its own sections. The main agent writes the rest and checks the whole page.
- **What to check fresh**: add any news since Friday's final reports. Verify the week's closing prices and any figure a weekly conclusion rests on. If a daily report was wrong, correct it here and say so. Check next week's event dates. The PREF section is checked in full. If a daily report is missing, say which one. Score calls and answers as originally written: a 更正 line never changes the probabilities or answers being scored.
- **Structure**: the parts below, then Sources (collapsed).
  - **本周速览**: one paragraph covering the active markets, then a small table: market, the week's close and % move, 下周 涨 / 跌 probabilities.
  - **本周总结**: one section per active market (美股, 加股, 黄金; 美股 only while paused): what happened, which stories drove it, what changed during the week, what turned out to be noise, and where each driver stands now.
  - **判断打分**: per market, as set out in Odds scoring below. Then which reasoning held, which failed and what to change.
  - **仓位决策打分**: scores last week's Position Decision pages, as set out in Position decision scoring below. One short block per day, then the running count and what to change.
  - **下周展望**: per market, written in full (see Direction call below). Window: this week's final close to next week's final close. This is the weekly call that gets scored.
  - **下周事件日历**: dated events in ET, one list for the active markets. Mark unconfirmed dates.
  - **PREF**: the full check (see PREF full check). Paused with Canada: leave the section out while Canada is paused.
  - **系统复盘** (always the last section): see System retrospective below.
- **PREF full check**: start with a one-line verdict: is any Class A buffer or fund company in trouble? Then (1) a buffer table for every PREF holding (take the list from Quadravest's PREF page): NAV per unit with as-of date, preferred downside protection, how far unit NAV can fall before Class A distributions stop (usually C$15 per unit for a C$10 preferred; verify by company and write 没查到 if unknown), Class A distribution status, DBRS rating. (2) Fund company check: suspensions, preferred arrears, release corrections, offerings, share splits and rising total payouts, term changes, DBRS actions, regulatory news. (3) What changed since the last full table. Raise an alert at the top of the page if any unit NAV is within 10% of its Class A threshold, downside protection is below 35%, or there is a suspension, arrears, downgrade or material correction. If something could not be checked, say 没查到 rather than "no problem". No probability for PREF.
- **Odds scoring**: score every call whose window has closed, as originally written. A call is the odds that the S&P 500 closes the window higher (涨) or lower (跌); an unchanged close is not counted.
  - **Calls**: the last weekly report's 下周展望, and the US Market Outlook calls (`Reports/[D]/US Market Outlook.md`) for 今天, 本周剩下 and 下周. A week with no outlook files has only the weekly call; say so.
  - **Score**: for each of the four (weekly, 今天, 本周剩下, 下周) give the calls, what happened, and the Brier score: the average of (odds of 涨 as a number from 0 to 1, minus 1 if it rose or 0 if it fell), squared. Always saying 50/50 scores 0.25; lower is better. Explain this in plain words on the page.
  - **Running record**: carried from the last weekly report: the Brier score, how often the side with higher odds was right (50/50 calls left out), and whether calls of about 60% came true about 6 times in 10. A few weeks is mostly noise; do not over-read it.
  - **Long-term view**: do not score it on price. Check each factor in the latest outlook against what happened this week, and say whether the view changed during the week and whether the change was justified.
  - **Old calls**: the 2026-W49 call used three scenarios with ±1.5% ranges. Score it once, as written, by the range the close landed in, and keep it out of the running record.
- **Position decision scoring**: score the daily Position Decision pages for the week before the one being reported (the previous Monday to Sunday), so every call has at least a week of follow-through. Never rewrite those pages.
  - **Price**: from each page's 决策价格 to this week's final close. A move inside the band counts as ➖: S&P 500 ±1.5%, TSX ±1.25%, gold ±2%. While Canada and Gold are paused, score the S&P 500 and SPLV only; a week with no TSX or gold calls has nothing to score for them. An 适合 is ✅ if the price rose beyond the band and ❌ if it fell beyond it (waiting was better). A 不适合 is the reverse. Score 定投 and 动用债券 separately, each on the asset the page put first (S&P 500 if nothing was to be bought).
  - **US low volatility**: use SPLV as the proxy, with a ±1.25% band. If a page has no 决策价格 for it, use its close on that day and say so.
  - **买什么**: compare the move of the asset put first with those put aside. ✅ if it turned out the better buy (rose more or fell less) by over 1 percentage point, ❌ if worse by over 1 point, otherwise ➖.
  - **Reasoning**: did the facts and reasons hold, did a stated change trigger fire and did later pages act on it, and was each verdict on the counter-arguments (反方挑战与裁决) right: which rejected objections came true, and which adopted ones did not? Say when an answer was right for the wrong reason.
  - **Running count and lessons**: keep separate ✅ ➖ ❌ totals for 定投 and 动用债券, carried from the last weekly report. Say what should change in the Position Decision Instructions, but do not edit them: Will decides. One week is mostly noise, so do not over-read it.
  - **Month check**: in the first weekly report after a month ends, compare every 决策价格 of that month with the close on its last trading day, which is when Will buys if he has not bought. Show whether the 定投 适合 days beat waiting, by how much on average, and the same for the other answers.
  - **Start**: the 2026-12-05 report has nothing to score; say so. The first scoring is 2026-12-12 (the 2026-12-04 page). The first month check covers December, in the 2027-01-02 report.
- **Direction call**: the odds that the market closes the window higher (涨) or lower (跌); the two add to 100%. No 震荡 and no size cut-offs. In order: a bold verdict line with the two numbers and whether a fall or a rise would likely be bigger; a table of dated events and news with what would tilt toward 涨 or 跌 (numeric thresholds for data releases where possible); how a rise and a fall would each unfold (market logic, who leads or falls, my view); why these odds (start from how often the market rises in a normal week, then adjust for the drivers); what would change them. (When Canada or Gold is re-enabled, use the Direction call on its own page.)
- **Length**: no limit, but every paragraph carries substance: numbers, reasoning, a view. Don't paste the daily reports together.
- **Rules**: English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source); label every figure with its as-of date; if something can't be found, say so and never guess. No technical analysis. The only change allowed to a daily report is a 更正 line (see Corrections).
- **Language**: write in Chinese. Keep market and financial terms in English, and keep tickers and company names as they are. Name the two outcomes 涨 and 跌. These Instructions stay in English. Sources must still be English-language, apart from the Jin10 exception in Rules.
- **Plain language**: short sentences, everyday words; market terms are fine but explain each the first time it comes up. Say what happened, why people care and what it means for Will's money. Keep the key numbers and say what each one means. Keep the real view, the reasons and what would prove you wrong.
- **Push notification**: one line, in Chinese: the week in one sentence and the link to the weekly report.

* **Data sources**: the main agent and every subagent read `Instructions/Getting Market Data Instructions.md` before fetching figures and follow it. Subagents report failed or doubtful sources to the main agent. Recurring source problems go in 系统复盘 as a suggestion, not as an edit to that file.

## System retrospective

Written in the 系统复盘 section.

- **Scores**: a short summary of 判断打分 and 仓位决策打分. Classify each wrong call as missing information, reasoning error, or bad luck (an event nobody could have known).
- **Error counts**: per report, the confirmed audit findings and the errors found after publishing, against last week's counts.
- **Blind coverage check**: a separate agent that reads none of the reports lists the events of the week that mattered most for the S&P 500 (and, when active, Canadian equities and PREF holdings, and gold). Compare with what the reports covered.
- **Quality check**: position decisions have no daily audit. Verify at least five key figures or claims across them. The outlooks have none either: do the same for them.
- **Run health**: missing, unfinished or late files.
- **Will's feedback**: comes first and needs only one occurrence.
- 好的地方, 不好的地方, 怎么改.

## When a problem justifies a proposal

| Problem | Occurrences needed |
| --- | --- |
| Factual error, broken instruction, major coverage miss, failed run caused by unclear rules | 1 |
| Shallow, unclear or repetitive writing | 2 |
| Judgment method (same cause) | 3, counted across weeks in the Improvement Log |
| Bad luck | Record only, no change |

Propose at most 3 changes a week; take the most important. If nothing meets the bar, propose nothing and say so. A factual error justifies a proposal only if a rule could plausibly prevent that kind of error. Never count a problem twice.

## How to propose and apply

- Each proposal has a number (P1, P2, P3) and states the file, why (problem, evidence, how often), the exact text before and after, the expected effect and the risk.
- Nothing changes until Will approves that proposal. Silence is not approval. Only Will's own words count. Pending proposals stay 待批准 and are listed again briefly the next week.
- When applying, edit only the relevant Instructions file with the smallest edit that fixes the cause. Prefer rewording or merging a rule over adding one. Re-read it right before editing; if the before text no longer matches, propose again.
- Record the change in `Weekly Reports/Improvement Log.md`: before and after, file, reason, evidence, approval date, and a review date four weeks later. At review, mark it verified, or propose a revision or reversal.
- Do not propose again a change Will rejected or reversed unless there is new evidence.

## Locked (the system never changes these; list ideas under 给 Will 的建议)

- This section, When a problem justifies a proposal, How to propose and apply, and the Audit Instructions.
- Scoring rules (Odds scoring and Position decision scoring). The system must not change how it is graded.
- Standing rules: English-language sources only (one exception: Jin10 items from this repo), report language, no use of memory, no technical analysis, check the date and use fresh data, never guess.
- Numeric thresholds: scenario ranges and PREF alert levels.
- Page structure (the sections and their order).
- Position Decision: the decision context section, target mix, the two daily questions and their bars.
- Scheduled tasks, their prompts, schedules and models.

## Corrections

Only for an error you verified yourself that affects a conclusion (a view, a probability, an alert, or a figure a decision rests on): add one line directly under the title of the affected macro or weekly report: "更正（周报 MM-DD）：原文…；应为…。". Change nothing else, and never add the same correction twice. Never edit position decision files.
