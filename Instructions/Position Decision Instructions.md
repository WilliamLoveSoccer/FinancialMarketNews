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

When the rating is 一般, say whether it is closer to 好 (偏好) or closer to 差 (偏差). This is a label on 一般, not a fourth rating.

How to get the rating is up to you. Use your own judgment from everything you read. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. Price direction is not the test: high risk is fine if the reward is larger, and low reward is not fine at any price. Judge every day fresh on the newest information.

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

Every figure has an as-of time, written short (for example 8:30 or 12/15 8:30). **No source names or links in sections 1–3**: they go in 来源 in the appendix. Only a doubtful source is named in the text, where the doubt matters. Both runs write the same four sections; the 反方挑战与裁决 goes in the appendix. Title the file `# Position Decision - Will - [D]` (Will run) or `# Position Decision - YouJu - [D]` (YouJu run). Sections, in this order:

1. **结论**: two lines, one per window:
   - **标普 500 风险与回报评级 - 短期（1 个月）**: 好 / 一般（偏好 或 偏差）/ 差, 把握 高 / 中 / 低.
   - **标普 500 风险与回报评级 - 长期（6 个月）**: 好 / 一般（偏好 或 偏差）/ 差, 把握 高 / 中 / 低.

   Nothing else: the reasons are in 分析.
2. **分析**: the most important part of the report. Write it for 短期（1 个月）and then 长期（6 个月）, each with the two parts below, in this order and under these names. Numbers are evidence for a point, never the point: do not list data without saying what it means. Do not repeat shared reasoning twice: in 长期, give only what differs from 短期, and if the two ratings differ, say why in 总的判断.
   1. **总的判断**: a bold line with the rating and 把握 (as in 结论). Then two short paragraphs, each starting with its label and answering one question in plain words, with figures and as-of times:
      - **为什么是 [好 / 一般（偏好 或 偏差）/ 差]**: what the reward and the risk over this window look like and which is larger, compared with a normal period of that length. Say what makes the reward larger or smaller than the risk, and which side of the two analysts' cases you find stronger for this window and why. Then say why the rating sits where it does: for 一般, why it leans 偏好 or 偏差 and not the other way; for 好 or 差, why it is not 一般. End with what would move it across the line.
      - **为什么把握是 [高 / 中 / 低]**: what you know and what you do not. Name the key facts, data or events that are solid, which are unclear, doubtful or still to come, and how far the answer would move if the unclear ones went the other way. A 高 needs the key figures checked and few open events; a 低 needs the open points named.
   2. **主导因素**: pick the two to four forces most likely to move the S&P 500 in this window (for example the Fed path and yields, a dated data release or FOMC, earnings, AI and big-tech news, oil, credit, positioning). Near-term events mostly drive 短期; earnings and the macro path mostly drive 长期. For each factor, a short block rather than a table:
      Write each factor as a specific claim, not as an event name or a topic, with these parts in order:
        - **我的看法**: Focus on what is not yet in the price. It is your own opinion and judgment, not a summary of the facts. Look beyond facts already priced in: consider what lies ahead and what has happened but is not yet priced in. Say that the views are your own judgment.
        - **对标普**: Give direction (偏多 or 偏空 for the S&P 500), not made-up sizes or percentages: only give a figure or a rough odds when you have a basis for it.
        - **把握** (高 / 中 / 低): what you can check and what is only your guess.

      End each window with one or two sentences on how the factors net out to the rating.

3. **什么情况会改变看法**: the observable data, thresholds and dates that would move either rating up or down. Say which window each one moves. Include releases due after 9:30 today (for example 10:00 releases).
4. **附录**
   - **读了什么**: each report's conclusion in one line, which are missing or old, and doubtful data sources.
   - **反方挑战与裁决**: one short line per serious objection the 反方 agent raised: 观点, 裁决 (采用 / 部分采用 / 不采用), 理由, and the effect on the 短期 and 长期 ratings (none, or what changed). Then one line: the draft ratings against the final ratings, and whether the challenge changed anything. No long arguments here: the reasoning you adopted belongs in 分析.
   - **来源**: every link used in the page, as a compact list with a few words on what each one backs, not repeated per sentence. English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed).

Readable on a phone: short sentences, plain words, no wide tables, no filler. If a required item is missing or a key source failed, put one warning line at the very top.

## Final check

- [ ] Both ratings (短期 1 个月, 长期 6 个月) are exactly 好, 一般 or 差 (一般 with 偏好 or 偏差), each with a 把握, and there is no buy or sell instruction.
- [ ] Reward and risk are both stated over the same window for each rating.
- [ ] 分析 gives a forecast for the coming events, not only what has already happened.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中. Sections 1–3 have no source names or links.
- [ ] No data released after your start time (9:30) was used.
- [ ] Sections 1–4 are present, in order, and the file ends with `Status`.
- [ ] The 反方 agent was run on the draft ratings, and the appendix lists each serious objection with 裁决, 理由 and its effect (or says the subagent could not be started).
- [ ] The page does not mention the other run's report, and you did not read it.
