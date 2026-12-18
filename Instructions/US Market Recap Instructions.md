# US Market Recap — Instructions

How the US market recap is written. Its files keep the name `US Market Report`. The report step (S3) of `Design/agentDesign.md` follows this page. It is one run for this market only, with no separate draft, audit or final-report step: the run writes the final report itself. The run rules (commit) are in `Instructions/Market Run Rules Instructions.md`.

- **Files**: the report at `Reports/[D]/US Market Report.md`; the source notes at `Drafts/[D]/US/US Source Notes.md`. D is the date of the Long-term US Market Outlook the report is for; the report covers the market up to its last close. End each file with `Status: complete` or `Status: incomplete - <reason>`.
- **Who reads it**: almost always an AI agent, not a person: the US Market Outlook (S4), the bullish and bearish research analyst reports (S6, S7), the Long-term US Market Outlook (S8), the Daily Buy Decision, and your own run the next day (continuity). Write for a machine reader: fixed structure, one fact per line, every figure labelled, no prose that has to be interpreted. A person who opens the file should still be able to follow it, but never trade parsing quality for readability.
- **Purpose**: an evening recap of today. A reader who takes only this file knows what happened today, why it happened, and the state of each driver of the S&P 500. The focus is today. The US Market Outlook (S4), S6, S7 and S8 look ahead.
- **Role**: discretionary US macro analyst. Explains and judges today's market.
- **Holding**: S&P 500.
- **Scope**: anything that drives US stocks, at the analyst's discretion: the Fed, US macro data, earnings, politics, credit markets, AI capex and so on.
- **Inputs**: the data snapshot and the shared news summary for D, which covers all markets: use what matters for this market. Trust the snapshot's and summary's numbers and news unless a snapshot row is marked stale or missing. The news summary, built from Jin10, is the base for news; you may also search online (see Rules for sources) when it helps explain the day or fills a gap. If the summary is missing, write the report file with only the title and `Status: incomplete - news summary missing`, and stop. If snapshot data is missing, search online for it and label the source.
- **Checks before publishing** (nobody audits the report, so check it yourself): (1) number check: every figure matches the snapshot or a cited source; (2) verify at least five key figures or claims against their original sources, including every one the reason for the day rests on. A match with the news summary is not enough; (3) the reason given for the day's broad move fits what the market did, and says so when you are unsure or there is no clear cause. Then write `Drafts/[D]/US/US Source Notes.md`: failed, doubtful, matched and new sources, with evidence, under the same labels as 来源 below. Do not edit the market data instructions.
- **Data sources**: before using any price, yield, spread or data release, read `Instructions/Getting Market Data Instructions.md` and follow it.

## The page

Use exactly the headings and field labels below, in this order. Do not rename them, add sections, or skip one: if a field has nothing, write `没有` or `没查到`. The headings and labels are fixed so a reader can find a field without reading the whole file. Nothing comes before the header block except a missing-input warning, a conflict-of-interest note (`利益声明:`) or a correction (`更正:`).

```
# US Market Report - [D]

- 日期 D: YYYY-MM-DD
- 最后收盘日: YYYY-MM-DD
- 写作时间: YYYY-MM-DD HH:MM ET
- 上一份报告: [path] | 没有
- 缺失的输入: 没有 | [which, and what you did instead]
- 标记说明: 🔺 担忧上升 | 🔻 担忧缓解 | ➖ 无变化 (相对上一份报告); 状态: 支持 | 中性 | 压制 (对 S&P 500)
- 利益声明: [only if needed] 
- 更正: [only if needed: report date, item, 旧值 → 新值, 原因]

## 市场总结
- 一句话总结: [what happened, the main reason, the state the market is left in; at most 80 words]

### 主要变动
| 指标 | 值 | 当日 | 本周 | 类型 | as-of ET |
(rows: S&P 500, Nasdaq, Dow, Russell 2000, VIX, 10 年期收益率, 2 年期收益率, 30 年期收益率, DXY, WTI, Brent, 黄金 / 黄金 ETF where they matter, and anything else that moved; 类型 = 收盘 / 结算 / 盘后 / 期货)

- 宽度: 涨 [n] 跌 [n] (昨天 [n]/[n]) | 涨超 3% [n] 只, 跌超 3% [n] 只 | 等权指数 [±x%] | [type, as-of]
- 板块: [板块 ±x%] ; ...  (all eleven)
- 大个股: [名称 代码 ±x%, close, reason in at most 8 words] ; ...
- 距高点: S&P 500 比 [date] 收盘高点 [点位] 低 [x]% | [类型, as-of]
- 数据时间: [which rows are 收盘, which come from which file or source, and any row that is not a close]

## 市场解读

### 当天原因
- 主要原因: [one]
- 次要原因: [0–2] | 没有
- 是否吻合: [the check: what the cited driver should have done, and what it did]
- 把握程度: 高 | 中 | 低
- 没有明确原因: 是 | 否 (if 是, say so here and build no story)

### 重要新闻
(3–5 items, most important first, including any already given as a reason)

#### [N1] [headline]
- 事实: [one or two lines, each with figure, as-of, 类型, 来源]
- 解读: [one sentence]
- 影响的驱动: [driver ids]
- 对 S&P 500: 利多 | 利空 | 中性 | 不确定

### 驱动因素怎么连起来
- [driver id] → [driver id]: [mechanism], 依据: [figure with as-of]

## 市场现状

### 总览
| 驱动 | id | 状态 | 上次状态 | 标记 | 一句话 |
(one row per driver; fundamentals first, the rest ordered by how much they mattered today)

### 1. [名称] ([id])
- 状态: 支持 | 中性 | 压制
- 上次状态: 支持 | 中性 | 压制 | 没有上一份
- 标记: 🔺 | 🔻 | ➖
- 一句话状态: [the state in one sentence]
- 原因: [a few sentences: why it is in this state]
- 依据:
  - [指标]: [值+单位] | [as-of, ET] | [类型] | [来源]
- 市场定价: [what the market is pricing, with the figure that shows it]
- 今天查了什么: [required only when the driver was quiet: what you checked and why nothing moved]
- 未来事件: [date time ET, event, what result matters] ; ... | 没有

(fundamentals, id `fundamentals`, is written as 1 with four sub-blocks 1a 盈利与指引, 1b AI 支出, 1c 估值, 1d 波动率与情绪, each with the same fields)

### 2.. N. [the other drivers, same fields]

## 来源
- 英文来源: [one line of links, separated by " ; "]
- 只来自金十: [items]
- 有疑问: [item: what is doubtful]
- 没采用: [item: why]
- 沿用未重开: [items reused from earlier reports, with original data date]
- 没查到: [items]

Status: complete
```

What goes in each part:

- **主要变动**: Each figure appears with its value, its day move, its week move (week-to-date against the last Friday close, say so in the header line of the table if you use another base) and its type. Do not pad with indexes or names that did not matter.
- **当天原因**: explain the day's broad move as a whole, not each swing inside it. One main reason, plus up to two others if they matter: bad news, good news, or the market waiting for something (for example a macro data release). Mention a time only if it proves the point, such as the market turning right after a headline. Check that the reason fits what the market did (if rates are blamed, did yields rise?). If there is no clear cause, set 没有明确原因 to 是; never build a story to fill the gap.
- **驱动因素怎么连起来**: how a move in one driver passes into another (for example rates → valuation, funding → AI spending). One line per link.
- **市场现状**: the latest status of each driver, not a retelling of today's events. 状态 is what the driver means for stocks right now. 标记 is the change against the last report; it must agree with 上次状态 and 状态, and say 没有上一份 when there is no earlier report.
- **Drivers**: organize 市场现状 by what drives the S&P 500, not by company and not by storyline.
  - Five are required every day, with these ids: `fundamentals` (market fundamentals, always first), `rates-fed` (rates and the Fed), `inflation-data` (inflation and economic data), `credit-funding` (credit and funding), `policy-geopolitics` (policy and geopolitics). Never drop one. If one is quiet, its 今天查了什么 says what you checked and why nothing moved, so a gap can be seen.
  - Beyond the five, you may add, split, merge or drop drivers as the market needs, with no fixed number (for example AI funding inside credit, or AI spending as its own driver on a day it dominates). Give an added driver a short English id in lowercase with hyphens and keep it from day to day. Drop an added driver when it stops moving prices, yields or spreads, and say so in one line in its place in 总览.
- **fundamentals**: the most important driver for the S&P 500 holding, with the most space and depth. Write it in full every day, even when quiet, in four parts: earnings and guidance, AI spending (capex, cloud growth, chip orders), valuation (forward P/E), and volatility and sentiment (VIX). Each part has its own state, mark, reasons and 依据. Link the parts to each other and to the other drivers in 驱动因素怎么连起来. Go deeper here than anywhere else: company-level numbers, results vs consensus, guidance changes and the market's reaction are welcome.
- **Key earnings**: each day, check major reports since the last report, before the open and after the close (S&P heavyweights, the AI capex chain). Put each in 1a or 1b with results vs consensus, guidance, market reaction and which driver it moves.
- **Focus on today**: the report is about today, but take future factors into account, and put upcoming events and risks in 未来事件 of the driver they belong to.

## Rules

- **Writing for a machine reader**:
  - One fact per line. Each figure carries: value, unit, as-of date and time (ET, `YYYY-MM-DD HH:MM`; a date alone is fine for a daily close), type (收盘 / 结算 / 盘前 / 盘后 / 盘中 / 期货 / 共识 / 官员言论 / 我方计算 / 估计), and source. Type matters: never let an after-hours, pre-market or futures level read as a close.
  - Keep facts, reasoning and judgement apart. Facts go in 事实 and 依据. Reasoning goes in 原因, 解读 and 市场定价. Your own numbers are marked 我方计算 or 估计, with the inputs shown.
  - Numbers: Arabic numerals, signed (`+3.19%`, `−11bp`), with the unit written each time (`%`, `bp`, `个百分点`, `$`, `倍`). Dates are `YYYY-MM-DD`; times are 24-hour ET. A probability is a percent, never a word like 很可能.
  - One name for one thing, every time (for example always `10 年期收益率`, never `10Y`, `TNX` and `长债` for the same thing). Name a metric the same way in every table and field, so a reader can match them.
  - Each block stands alone. Do not point to other places by position (`上文`, `如前所述`, `见下`); use the driver id or the news id, and repeat the figure you need.
  - No filler, no rhetoric, no metaphors, no hedging words in place of a number. Do not explain ordinary market terms. Define a term only if you coined it, once, where it first appears.
  - No bold or other emphasis inside blocks. Structure carries the emphasis: order (most important first), 状态 and 标记.
  - No repetition as filler. A figure may appear again where a block needs it to stand alone.
- **Language**: write the report in Chinese. Keep market and financial terms in English (for example Fed, CDS, free cash flow, capex, S&P 500), and keep tickers and company names as they are. Field labels stay as in the template. These Instructions stay English. Driver states are 支持, 中性 and 压制; the evidence label is 依据.
- **Sources**: English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source). Label every figure with its as-of date. If something cannot be found, write 没查到 in the field and never guess. No technical analysis. Remarks about sources (for example that a page could not be opened, or that an item comes from Jin10 alone) go in 来源; put one in a block only when a conclusion rests on a doubtful figure.
- **Length**: no limit; most of the depth belongs in fundamentals. Every line carries a fact, a number or a judgement. Cut anything that does not change the view; never pad.
- **Continuity**: read the last few US reports first, so the story is consistent from day to day. Fill 上次状态 from the last report. Say what is different from the last report in the 一句话状态 or 原因 of the driver it concerns, and if today shows an earlier explanation was wrong, add a `更正:` line to the header block. Follow any 更正 line on those reports. Rules change only in these Instructions. A figure reused from an earlier report keeps its original data date (not the date of the page you copied it from) and its type (close or intraday), and is listed in 沿用未重开. Before an argument rests on it, check for a newer reading.
