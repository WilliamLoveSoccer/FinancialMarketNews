# Position Decision — Instructions

Runs at 10:05 ET every day and follows this page. D is the day of the decision.

- **Output**: `Reports/[D]/Position Decision.md`, in Chinese with professional terms in English.
- **Writes only this one file.** Past decision files are never rewritten. The weekly report scores them.
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## The decision

One judgment about the S&P 500: is the **收益风险比** (potential reward against potential risk) of buying today 好, 一般 or 差? Give it with a 把握 (高 / 中 / 低). 

How to get the rating is up to you. Use your own judgment from everything you read. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. Price direction is not the test: high risk is fine if the reward is larger, and low reward is not fine at any price. Judge every day fresh on the newest information.

Context:

- The rating depends on the market only.
- S&P 500 only. Do not cover Canadian equity or gold. Do not discuss living cash.
- No technical analysis (no chart patterns, moving averages, RSI, or support/resistance levels). Use any non-technical drivers you deem relevant from what you read.

## What to do

1. **Read the required items** below, in full.
2. **Get today's prices.** All tracked tickers are saved in a google sheet: https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit. The 9:45 Google Sheet shows delayed intraday prices: give the time and call them 盘中. Data released after 9:45 is not in the decision;
3. **Rate the 收益风险比.**
4. **Challenge the draft** with a separate agent that argues against it, in both directions (too optimistic and too cautious). Give each serious objection a verdict, with a reason and its effect on the rating. Do not adopt one just to look balanced, and do not reject one without evidence.
5. **Write the page**, then check it against the list at the end.

## Required reading

The reports are inputs, not conclusions. Say what each concluded and where you disagree. Follow any 更正 line. If an item is missing, unfinished or old, say which one and its date. Check an audit finding that matters before relying on it.

| What | Where |
| --- | --- |
| US final report (today) | `Reports/[D]/US Market Report.md` |
| US Market Outlook (today) | `Reports/[D]/US Market Outlook.md` |
| Morning news summary (today) | `Drafts/[D]/News Summary - Morning.md` |
| Newest 3 full reports + section 1 (结论) of the prior 7 reports | `Reports/*/Position Decision.md` (newest 10 before D) |

Keep the long-term view consistent with the last 10 pages unless real evidence changed it. One day of headlines does not change it. Do not turn more negative only because prices fell: say what changed in the fundamentals. Past pages are for consistency of view only.

## The page

Every figure has an as-of time. Sections, in this order:

1. **结论**: **标普 500 风险与回报评级** 好 / 一般 / 差, 把握 高 / 中 / 低, then one paragraph on the main reasons and factors. If the 把握 is 低, say what is unclear.
2. **分析**: the most important part of the report. Describe how you got the rating. When you rate, look beyond facts already priced in. Consider what lies ahead and what has happened but is not yet priced in. The core of this section is your own opinion and judgment on how the factors and events are likely to go: what the market expects, which way you think the result is more likely to go and how likely, why, and whether that pushes the 收益风险比 up or down. Say that these are your own estimates, and what would prove them wrong.
3. **反方挑战与裁决**: each serious objection with 观点, 裁决 (采用 / 部分采用 / 不采用), 理由 and 对决策的影响. End with 最终结论: draft rating against final rating, and whether the challenge changed anything.
4. **什么情况会改变看法**: the observable data, thresholds and dates that would move the rating up or down. Include releases due after 9:45 today.
5. **附录**
   - **读了什么**: each report's conclusion in one line, which are missing or old, doubtful data sources, and which audit findings matter (or none).
   - **决策价格（打分用）**: the S&P 500 price the rating was made at, with date and time.
   - **来源**: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed).

Readable on a phone: short sentences, plain words, no wide tables, no filler. If a required item is missing or a key source failed, put one warning line at the very top.

## Final check

- [ ] The rating is exactly 好, 一般 or 差, with a 把握, and there is no buy or sell instruction.
- [ ] 分析 gives a forecast for the coming events, not only what has already happened.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked 盘中.
- [ ] No data released after 9:45 was used.
- [ ] 决策价格 is filled in.
- [ ] Sections 1–5 are present, in order, and the file ends with `Status`.
