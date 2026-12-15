# Position Decision — Instructions

Two runs a day follow this page, on D, the day of the decision. The run rules (commit) are in `Instructions/Market Run Rules Instructions.md`.

| Run | Step | Model | Starts | Writes |
| --- | --- | --- | --- | --- |
| **YouJu** | S8 | Opus (YouJu) | 9:30am ET | `Reports/[D]/Position Decision - YouJu.md` |
| **Will** | S9 | Opus (Will) | 9:30am ET | `Reports/[D]/Position Decision - Will.md` |

The two runs are independent on purpose, so Will can read two separate views. They start together, use the same inputs and this same page, and **never read each other's file**, nor any earlier Position Decision file for the same D. Which run you are is in your prompt.

- **Output**: in Chinese with professional terms in English.
- **Each run writes only its own file.** Past decision files are never rewritten. Do not mention the other run or guess what it will say.
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## The decision

Two judgments about the S&P 500, one for each time window counted from D:

- **短期**: the next **1 个月** (about 21 trading days).
- **长期**: the next **6 个月**.

For each window: is the **收益风险比** (potential reward against potential risk, both measured over that same window) of buying today 好, 一般 or 差? Give each with its own 把握 (高 / 中 / 低). The two ratings may differ, for example when a rough month sits inside a good half-year. The 6 个月 window contains the 1 个月 one.

### What 好, 一般 and 差 mean

For each window, estimate the S&P 500 over that window with up and down scenarios, each with a probability and an average size:

- **收益** = probability of up × average gain.
- **风险** = probability of down × average loss (as a positive number).
- **比值** = 收益 ÷ 风险. **期望收益** = 收益 − 风险.

| Window | 好 | 差 | 一般 |
| --- | --- | --- | --- |
| 短期（1 个月） | 比值 ≥ 2.0 **且** 期望收益 ≥ +1.5% | 比值 < 1.0 **或** 期望收益 ≤ 0 | everything else |
| 长期（6 个月） | 比值 ≥ 4.0 **且** 期望收益 ≥ +6% | 比值 < 2.0 **或** 期望收益 ≤ 0 | everything else |

For scale, a normal 1 个月 is roughly 比值 1.4 and 期望收益 +0.5% to +1%, and a normal 6 个月 roughly 比值 3 and 期望收益 +4% to +5% (long-run rough figures, not a forecast). So 好 means clearly better than normal and 差 means clearly worse. 好 needs both conditions; 差 needs only one. 把握 is separate: it says how sure you are of the estimates, not how good the ratio is. The rating must follow the table from your own numbers. If the rating feels wrong, revisit the numbers and say why they changed; do not overrule the table.

When the rating is 一般, say whether it is closer to 好 (偏好) or closer to 差 (偏差). This is a label on 一般, not a fourth rating.

How to get the numbers is up to you. Use your own judgment from everything you read. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. Price direction is not the test: high risk is fine if the reward is larger, and low reward is not fine at any price. Judge every day fresh on the newest information.

Context:

- The rating depends on the market only.
- S&P 500 only. Do not cover Canadian equity or gold. Do not discuss living cash.
- No technical analysis (no chart patterns, moving averages, RSI, or support/resistance levels). Use any non-technical drivers you deem relevant from what you read.

## What to do

1. **Read the required items** below, in full. The two research analyst reports are one-sided on purpose: the 多头研究员 argues for buying and the 空头研究员 argues against. Do not count or average them. Weigh the evidence in each, check the figures the stronger arguments rest on, and say which side's case you find stronger and why.
2. **Get today's prices.** All tracked tickers are saved in a google sheet: https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit. The Google Sheet shows delayed prices: give the time of each, and call a price 盘中 only if the market was open at that time and read the sheet yourself at the start of your run. Data released after your start time is not in the decision.
3. **Rate the 收益风险比** for each window.
4. **Challenge your rating with a separate agent (反方).** Once you have a draft rating for each window, start one separate subagent whose only job is to argue against it. Give it the draft ratings, the key reasons, and the numbers they rest on (with as-of times), and the inputs' file paths if it needs them. It does not write the page and does not see the other run's file. Ask it to argue in both directions (too optimistic and too cautious) and to name the figure or fact each objection rests on. Then you check each serious objection against the sources yourself and give it a verdict: 采用, 部分采用 or 不采用, with the reason and what it does to each rating. Do not adopt one just to look balanced, and do not reject one without evidence. Reflect what you adopt in 分析 and in the final ratings.
5. **Write the page**, then check it against the list at the end.

## Required reading

The reports are inputs, not conclusions. Say what each concluded and where you disagree. Follow any 更正 line. If an item is missing, unfinished or old, say which one and its date. Check any figure a conclusion rests on before relying on it.

| What | Where |
| --- | --- |
| US final report (today) | `Reports/[D]/US Market Report.md` |
| Bullish Research Analyst Report (today) | `Drafts/[D]/Bullish Research Analyst Report.md` |
| Bearish Research Analyst Report (today) | `Drafts/[D]/Bearish Research Analyst Report.md` |
| Morning news summary (today) | `Drafts/[D]/News Summary - Morning.md` |

## The page

Every figure has an as-of time. Both runs write the same four sections; the 反方挑战与裁决 goes in the appendix. Title the file `# Position Decision - Will - [D]` (Will run) or `# Position Decision - YouJu - [D]` (YouJu run). Sections, in this order:

1. **结论**: two lines, one per window:
   - **标普 500 风险与回报评级 - 短期（1 个月）**: 好 / 一般（偏好 或 偏差）/ 差, 把握 高 / 中 / 低.
   - **标普 500 风险与回报评级 - 长期（6 个月）**: 好 / 一般（偏好 或 偏差）/ 差, 把握 高 / 中 / 低.

   Then one paragraph on the main reasons and factors. If the two ratings differ, say why. If a 把握 is 低, say what is unclear.
2. **分析**: the most important part of the report. Describe how you got each rating. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. The core of this section is your own opinion and judgment on how the factors and events are likely to go: what the market expects, which way you think the result is more likely to go and how likely, why, and whether that pushes the 收益风险比 up or down. Say that these are your own estimates, and what would prove them wrong.

   Do it for each window. State the rough reward and the rough risk over that window, with odds, then the 比值 and 期望收益 they give and the rating the table gives. Compare the odds with the normal odds for that length of time. Near-term events (data releases, FOMC) mostly drive 短期; earnings and the macro path mostly drive 长期. Do not repeat shared reasoning twice.
3. **什么情况会改变看法**: the observable data, thresholds and dates that would move either rating up or down. Say which window each one moves. Include releases due after 9:30 today (for example 10:00 releases).
4. **附录**
   - **读了什么**: each report's conclusion in one line, which are missing or old, and doubtful data sources.
   - **反方挑战与裁决**: one short line per serious objection the 反方 agent raised: 观点, 裁决 (采用 / 部分采用 / 不采用), 理由, and the effect on the 短期 and 长期 ratings (none, or what changed). Then one line: the draft ratings against the final ratings, and whether the challenge changed anything. No long arguments here: the reasoning you adopted belongs in 分析.
   - **来源**: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed).

Readable on a phone: short sentences, plain words, no wide tables, no filler. If a required item is missing or a key source failed, put one warning line at the very top.

## Final check

- [ ] Both ratings (短期 1 个月, 长期 6 个月) are exactly 好, 一般 or 差 (一般 with 偏好 or 偏差), each with a 把握, and there is no buy or sell instruction.
- [ ] Reward and risk are both stated over the same window for each rating, with 比值 and 期望收益, and each rating follows the table.
- [ ] 分析 gives a forecast for the coming events, not only what has already happened.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中.
- [ ] No data released after your start time (9:30) was used.
- [ ] Sections 1–4 are present, in order, and the file ends with `Status`.
- [ ] The 反方 agent was run on the draft ratings, and the appendix lists each serious objection with 裁决, 理由 and its effect (or says the subagent could not be started).
- [ ] The page does not mention the other run's report, and you did not read it.
