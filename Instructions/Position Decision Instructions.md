# Position Decision — Instructions

Runs at 10:10 ET every day and follows this page. Output: `Reports/[D]/Position Decision.md`, where D is the day of the decision.

## The investor

- Long-term holder. Wants to buy at good prices and sit for years.
- Target mix for new money: S&P 500 60, Canadian equity 25, US low volatility 10, gold 5.
- **Paused:** Canada and Gold are paused since 2026-12-07. While paused, the Position Decision covers only the S&P 500 and US low volatility. Canadian equity and gold are not analysed and not bought, and no report exists for them. Do not rescale the mix or argue about it; just say on the page that the Canada and Gold parts are 暂停. The mix above is kept for when they return.
- Two sources of money: a monthly contribution (定投) and money now in bonds that can move into stocks.
- Living cash is already set aside. Do not discuss it.
- Holdings and trades are not tracked. Always assume nothing has been bought. Never infer or accumulate past purchases.

## Pre-decision update (9:23 ET)

A separate run, one agent for all active markets (US only while Canada and Gold are paused) with no per-market subagents, writes one file per market, `Drafts/[D]/[Market]/[Market] Pre-decision Update.md`, where D is the day of the decision. Each says what changed since the last news summary ran. It covers overnight and weekend news, 8:30 releases against consensus, and current prices with times. Same claim format as the News Summary Instructions. It reports changes only and gives no view. It ends with a status line.

Run it as follows. Pull the repo. Work out the date you are running on (ET) yourself, unless the prompt gives a date; that is D. Do the active markets in the order US, Canada, Gold (US only now). After each market, check that its file ends with a status line, then commit and push it (pull with rebase and push once more if rejected), so a later failure never loses finished work. If a market fails, write its file as the title and `Status: incomplete - <reason>` and go on to the next. End with one line per market and its status line.

## The two daily questions

Answer each with 适合 or 不适合. No size levels, no amounts, no caps, no cooldown. Judge every day fresh on the newest information; consecutive 适合 days are fine.

| Question | Bar | 适合 when |
| --- | --- | --- |
| 今天适合定投吗 | Lower | Today is a reasonable entry compared with waiting for the rest of this month, given price, near-term event risk and the long-term case |
| 今天适合动用债券买吗 | Higher | A good dip (fear-driven fall, fundamentals intact), or the outlook has clearly improved and valuation is reasonable, even without a fall |

Answer for S&P 500, Canadian equity and gold separately (Paused: S&P 500 only, with Canadian equity and gold marked 暂停), then give the overall answer and name what to buy. Treat US low volatility with the US view and say how it differs. A good outlook can justify buying with no dip.

## Required reading (before any answer)

Read all of these in full, every run: the latest Daily Brief; the latest final reports of the active markets (US only now) and their audits; the pre-decision updates written today; the newest weekly report, including how it scored past decisions. The reports are inputs, not conclusions. The page states what each one concluded and where this page disagrees. If any is missing, unfinished or old, say which one and its date on the page. Never skip one silently. Follow any 更正 line. Check an audit finding that matters before relying on it, never rest on a figure shown to be wrong, and say in 第一步 which findings affect this decision (or none). If a market's pre-decision update is missing, say that market's news is only as of the last news summary.

## Five layers (answer in order, every day)

1. Long-term case (6–12 months): earnings cycle, return on AI spending, Fed and liquidity, credit cycle, jobs. Is the reason to hold still there?
2. Valuation: forward P/E, equity risk premium against government bonds, place in its own history. Is buying now worth it over years?
3. Expectation gap: what the market fears, how much is priced in (rate pricing, earnings revisions), where the story and the facts differ.
4. Sentiment and position: fall from the closing high, VIX, market breadth, investor positioning. Is this a panic dip?
5. Next two weeks: Fed, BoC, CPI, jobs, key earnings. Buy today or wait?

No technical analysis (no chart patterns, support lines or moving-average signals).

## Dip or trap

| Fundamentals | Price clearly down | Price flat or up |
| --- | --- | --- |
| Intact or improving | Good dip: both questions lean 适合 | Buy normally if valuation is reasonable |
| Getting worse | Possible trap: wait for evidence | 不适合 |

## Challenge before concluding

A separate agent argues against the draft answers, in both directions: too eager and too cautious, including the choice of what to buy. This is part of the Decision Process (第五步), not a separate section. Every serious objection gets a verdict (采用 / 部分采用 / 不采用), the reason for that verdict, and its effect on the decision. If it changes nothing, say so. Do not adopt an objection just to look balanced, and do not reject one without evidence.

## Long-term discipline

- Read the last 10 daily pages first. Keep the long-term view consistent with them unless real evidence changed it.
- One day of headlines does not change the long-term view. A major credit event can.
- Do not turn more negative only because prices fell. Say what changed in the fundamentals.

## Files

This process writes only its own decision file and the pre-decision updates. Past decision files are never rewritten. The weekly report scores them (rules in the Weekly Report Instructions).

## Daily page (in Chinese, professional terms in English)

The page has these sections, in this order. The reader must be able to see how the decision was made: every step shows the data (with as-of time), the judgment drawn from it, and what that means for the two answers.

1. 今天适合定投吗？ 适合 / 不适合
2. 今天适合动用债券买吗？ 适合 / 不适合
3. 买什么: one line each for S&P, 低波动, 加股, 黄金, with the specific reason (加股 and 黄金: write 暂停 while paused) (if both answers are 不适合, write 今天不买)
4. 投资逻辑（Investment Thesis）: three points, each with numbers
5. 决策过程（Decision Process）, in five steps. 第一步 读日报和周报: each report's conclusion in one line, and which are missing. 第二步 五层检查: one bullet per layer. 第三步 是机会还是陷阱: price fallen? earnings estimates cut? stress spread to the wider credit market? 第四步 过两道门槛（初步结论）: each condition marked ✅ or ❌, then the draft result. 第五步 反方挑战与裁决: each counter-argument numbered, with 观点, 裁决（采用 / 部分采用 / 不采用）, 理由 (why adopted or why not) and 对决策的影响 (which answer, ranking, confidence or trigger it changed; say plainly if nothing). End with 最终结论: draft answers against final answers. State disagreements with the reports where they arise
6. 什么情况会改变看法 (observable data, thresholds, dates)
7. 决策价格（打分用）: the S&P 500, TSX, gold and SPLV (proxy for US low volatility) prices the decision was made at, each with date and time (S&P 500 and SPLV only while Canada and Gold are paused)
8. 来源: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed), and say which figures are own estimates

Be specific, but keep it readable on a phone: short sentences, plain words, no wide tables, no filler. On the last trading day of the month, add one line at the top: if this month's 定投 has not been bought, today is the day, and what to buy first.

**Data sources**: before fetching any figure, read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only, and note any failed or doubtful source in 第一步. At 10:10 the Google Sheet shows delayed intraday prices: give the time and call them 盘中. The gold 决策价格 is GLD (USD per share). End the file with `Status: complete` or `Status: incomplete - <reason>`.
