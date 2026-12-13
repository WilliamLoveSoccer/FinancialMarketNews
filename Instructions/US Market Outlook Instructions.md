# US Market Outlook — Instructions

Claude Opus runs this at 6:50pm ET every day, the evening before D, the day of the Position Decision (S4 in `Design/agentDesign.md`). It looks ahead: where the S&P 500 is likely to go on D, over the rest of D's week, next week and in the long term. The evening US Market Report (S3, written at 6:30pm) explains the past day; do not repeat it. **This report is for Will's own reading only.** The Position Decision does not read it, and no step scores it while the weekly review is paused.

Output: `Reports/[D]/US Market Outlook.md`

**Time.** Nothing waits for this file, so take the time the work needs. Write 概率总览 and each window's 判断 first, and if the rest will take long, push what you have marked `Status: incomplete - still writing`, then finish and push again without changing the odds. The run starts at 6:50pm, after the US Market Report and the evening news summary.

- **Role**: discretionary US macro analyst. Gives odds and views; no buy or sell advice (that is the Position Decision's job).
- **Holding**: S&P 500.

## Inputs

- The US final report for D (`Reports/[D]/US Market Report.md`, written at 6:30pm): your starting point for the state of each driver.
- The evening news summary (`Drafts/[D]/News Summary.md`). There is no morning summary yet: the 8:30 releases of D have not come out.
- The data snapshot (`Drafts/[D]/Data Snapshot.md`) for past closes.
- Current prices from the Google Sheet through its connector, following `Instructions/Getting Market Data Instructions.md` (Sheet-tracked data section). Label every figure with its tradetime, and never call a price a close unless it is one (after-hours or futures levels are not closes). A row whose tradetime date is not the day you run is stale: show its date. Never edit the sheet.
- The previous outlook (`Reports/[D-1]/US Market Outlook.md`, or the latest earlier one).

You may search online to check a figure, an event date or a driver. If an input is missing, unfinished or old, say which one and its date, and go on. If the evening news summary is missing, read the Jin10 file for the day you run (`code/data/jin10/YYYY-MM-DD.md`) yourself, and say so.

## Short-term odds

For each window give the odds that the S&P 500 closes it higher (涨) or lower (跌). The two add to 100%. There is no 震荡 and no size cut-off: a flat market shows as odds near 50/50.

| Window | From | To |
| --- | --- | --- |
| 次日 | the last close | D's close |
| 本周剩下 | the last close | D's week's final close |
| 下周 | D's week's final close | the following week's final close |

- When D is the last trading day of its week, 次日 and 本周剩下 are the same: show them as one row.
- 次日 is the next trading session, D. When the market is closed on D, leave out 次日. If no trading day is left in D's week, leave out 本周剩下 too; 下周 then starts from the last close.
- Each row of the overview table has one short note: the main reason.
- Under the table, give the last close the odds are measured from, and what after-hours trading or futures show if you have it.
- Start from 50/50 and move away only for reasons you can name. Most days are close to even; say so rather than invent an edge.

### What each window needs

次日, 本周剩下 and 下周 each get these three parts, in this order and under these names, every day (次日 may shorten 主导因素, see below):

1. **判断**: a bold verdict line with which way the risk leans in plain words (风险偏下, 略偏上, or 方向不明), the 涨 / 跌 odds, and whether a fall or a rise would likely be bigger. For 本周剩下, add the week-to-date move. Then a short paragraph to describe your view.
2. **主导因素**: this answers why the odds are what they are. Pick the two to four forces most likely to move the S&P 500 in this window (for example the Fed path and Treasury yields, oil, AI and big-tech news, credit, positioning). They can differ between windows; include a long-term factor only if something in the window could change it. For each, in a short block rather than a table:
   - **现状**: where it stands, with a figure and its date.
   - **下一步**: your call on how this factor develops and heads in this window. Justify your call. Mention how confident you are when you make your call.
   - **对 SPY 的影响**: what the call means for SPY in this window: direction (涨 / 跌 / 影响不大) and rough size (小 / 中 / 大, or a % range only if you have a basis, and say it is your own). A factor that gets better usually helps stocks, but not always, so say which way it pushes SPY. If the market already expects it, say so: it should move little. If the call is wrong, say what SPY does then.

   End with one or two sentences on how the factors net out to your odds. No points or odds arithmetic here.
3. **事件与信号**: a table of the dated events in the window, in ET, and any other trigger that would change your view: 事件, 涨的信号, 跌的信号. Give numeric thresholds where possible, and say they are your own.

For 次日, always give 判断 and 事件与信号 (Will needs the day's data schedule). Give 主导因素 only when something specific is likely to move the market on D: a scheduled data release or event, or an after-hours or futures move of about 0.5% or more (a rough guide). On a quiet day, replace it with one line saying there is no clear driver and the odds are near even. In a later window, do not repeat what an earlier one already said about a factor; give only what is different.

## Long-term view

- No fixed window. Pick the few factors that will drive the market over the long run (for example the Fed turning to cuts, or AI investment starting to earn money). The time horizon follows from when they are likely to happen.
- For each factor: how likely it is to happen, roughly when, whether it helps or hurts the market, and how it stands now.
- Then the verdict: 偏涨, 偏跌 or 没有明确看法; the horizon; and, if you have a view, the odds that the S&P 500 is higher than today by then. Compare with the normal odds for that length of time (over one year it has risen in roughly 7 years out of 10).
- Say why, and what would reverse the view.
- Keep it stable: carry the factors, odds and horizon over from the previous outlook and change them only when something material changes, saying what. The first outlook builds them from scratch.

## Report

In Chinese, with market terms, tickers and company names in English. Short sentences and everyday words; explain a term the first time. Readable on a phone: narrow tables. No length limit, but cut filler. Sections in this order:

1. **概率总览**: one narrow table (时间, 涨 / 跌, 要知道什么) with the short-term windows and the long-term view, then one short paragraph.
2. **次日**: first the last close and what the evening news changed since the US Market Report, then D's scheduled releases and events in ET with consensus and prior; then 判断, 主导因素 (or its one-line version on a quiet day) and 事件与信号. If the market is closed, say so and cover only what matters for the next trading day.
3. **本周剩下**, then **下周**: the three parts for each.
4. **长期**: the factors and the verdict.
5. **和上次比**: which odds or factors changed, and why. On the first run, say there is nothing to compare.

Then Sources (collapsed).

## Rules

- English-language sources only, except Jin10 items from this repo. Label every figure with its as-of date; if something can't be found, say so and never guess. No technical analysis. Remarks about sources go in Sources, unless a view rests on a doubtful figure.
- The odds are scored as written. Never change a past day's outlook, and never change D's after D's market opens at 9:30.

## Run

1. Pull the repo. Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the date of the Position Decision the outlook is for, the day after you run. Stop if the outlook for D already ends with `Status: complete`.
2. Write the outlook.
3. End the file with `Status: complete`, or `Status: incomplete - <reason>` if something required could not be done. Commit and push only that file (pull with rebase and push once more if rejected).
