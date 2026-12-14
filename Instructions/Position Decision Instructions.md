# Position Decision — Instructions

Two runs a day follow this page, on D, the day of the decision. The run rules (commit for the Claude run, saving to Drive for the Gemini run) are in `Instructions/Market Run Rules Instructions.md`.

| Run | Step | Model | Starts | Writes |
| --- | --- | --- | --- | --- |
| **Gemini** | S8 | Gemini | 10:05am ET | `[D] Position Decision - Gemini.md` in the Google Drive folder https://drive.google.com/drive/folders/1oPIrk2ge-KVQy8dsLdb2VnVlCxW4M0SP (flat folder, `[D]` is `YYYY-MM-DD`; Gemini can write only to Drive) |
| **Claude** | S9 | Opus | 10:05am ET | `Reports/[D]/Position Decision - Claude.md` |

The two runs are independent on purpose, so Will can read two separate views. They start together, use the same inputs and this same page, and **never read each other's file**, nor any earlier Position Decision file for the same D. Which run you are is in your prompt. The Claude run commits its file to the repo and reads the Gemini-written inputs below from Drive through the Google Drive connector; the Gemini run saves its file to Drive, does not commit, and reads the repo files from GitHub.

- **Output**: in Chinese with professional terms in English.
- **Each run writes only its own file.** Past decision files are never rewritten. Do not mention the other run or guess what it will say.
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## The decision

Two judgments about the S&P 500, one for each time window counted from D:

- **短期**: the next **1 个月** (about 21 trading days).
- **长期**: the next **6 个月**.

For each window: is the **收益风险比** (potential reward against potential risk, both measured over that same window) of buying today 好, 一般 or 差? Give each with its own 把握 (高 / 中 / 低). The two ratings may differ, for example when a rough month sits inside a good half-year. The 6 个月 window contains the 1 个月 one.

How to get the rating is up to you. Use your own judgment from everything you read. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. Price direction is not the test: high risk is fine if the reward is larger, and low reward is not fine at any price. Judge every day fresh on the newest information.

Context:

- The rating depends on the market only.
- S&P 500 only. Do not cover Canadian equity or gold. Do not discuss living cash.
- No technical analysis (no chart patterns, moving averages, RSI, or support/resistance levels). Use any non-technical drivers you deem relevant from what you read.

## What to do

1. **Read the required items** below, in full. The two research analyst reports are one-sided on purpose: the 多头研究员 argues for buying and the 空头研究员 argues against. Do not count or average them. Weigh the evidence in each, check the figures the stronger arguments rest on, and say which side's case you find stronger and why.
2. **Get today's prices.** All tracked tickers are saved in a google sheet: https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit. The Google Sheet shows delayed prices: give the time of each, and call a price 盘中 only if the market was open at that time and read the sheet yourself at the start of your run. Data released after your start time is not in the decision.
3. **Rate the 收益风险比** for each window.
4. **Test your own rating.** Before writing, argue against it in both directions (too optimistic and too cautious), check the figures the objections rest on, and decide for each serious one whether it changes either rating. Do not adopt one just to look balanced, and do not reject one without evidence. This is for your own thinking: put what you learned into 分析 as your own reasoning.
5. **Write the page**, then check it against the list at the end.

## Required reading

The reports are inputs, not conclusions. Say what each concluded and where you disagree. Follow any 更正 line. If an item is missing, unfinished or old, say which one and its date. Check any figure a conclusion rests on before relying on it.

| What | Where |
| --- | --- |
| US final report (today) | `Reports/[D]/US Market Report.md` |
| Bullish Research Analyst Report (today) | `[D] Bullish Research Analyst Report.md` in the Drive folder |
| Bearish Research Analyst Report (today) | `[D] Bearish Research Analyst Report.md` in the Drive folder |
| Morning news summary (today) | `[D] News Summary - Morning.md` in the Drive folder |

## The page

Every figure has an as-of time. Both runs write the same four sections. Title the file `# Position Decision - Claude - [D]` (Claude run) or `# Position Decision - Gemini - [D]` (Gemini run). Sections, in this order:

1. **结论**: two lines, one per window:
   - **标普 500 风险与回报评级 - 短期（1 个月）**: 好 / 一般 / 差, 把握 高 / 中 / 低.
   - **标普 500 风险与回报评级 - 长期（6 个月）**: 好 / 一般 / 差, 把握 高 / 中 / 低.

   Then one paragraph on the main reasons and factors. If the two ratings differ, say why. If a 把握 is 低, say what is unclear.
2. **分析**: the most important part of the report. Describe how you got each rating. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. The core of this section is your own opinion and judgment on how the factors and events are likely to go: what the market expects, which way you think the result is more likely to go and how likely, why, and whether that pushes the 收益风险比 up or down. Say that these are your own estimates, and what would prove them wrong.

   Do it for each window. State the rough reward and the rough risk over that window, with odds, and compare the odds with the normal odds for that length of time. Near-term events (data releases, FOMC) mostly drive 短期; earnings and the macro path mostly drive 长期. Do not repeat shared reasoning twice.
3. **什么情况会改变看法**: the observable data, thresholds and dates that would move either rating up or down. Say which window each one moves. Include releases due after 10:05 today.
4. **附录**
   - **读了什么**: each report's conclusion in one line, which are missing or old, and doubtful data sources.
   - **来源**: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed).

Readable on a phone: short sentences, plain words, no wide tables, no filler. If a required item is missing or a key source failed, put one warning line at the very top.

## Final check

- [ ] Both ratings (短期 1 个月, 长期 6 个月) are exactly 好, 一般 or 差, each with a 把握, and there is no buy or sell instruction.
- [ ] Reward and risk are both stated over the same window for each rating.
- [ ] 分析 gives a forecast for the coming events, not only what has already happened.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中.
- [ ] No data released after your start time (10:05) was used.
- [ ] Sections 1–4 are present, in order, and the file ends with `Status`.
- [ ] The page does not mention the other run's report, and you did not read it.
