# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. When a rule is in an instruction file, this page links to it instead of repeating it.

## Principles
- Closing prices come from the Google Sheet, read once and saved, so every later step uses the same numbers. S4, S6, S7, S8 and S9 read the sheet again for the latest prices and label each with its time (盘中 only while the market is open). Indicators the sheet does not track (macro data) are found by the agent by search, following the market data instructions, which list what to find.
- Independent views stay independent: the bullish and bearish research analysts never read each other's reports, and the Position Decision weighs them. The two position decisions (one by Will, one by YouJu) are written independently and never read each other, so Will can compare two views. There is no audit of the other reports, and the weekly review that would check reports after the fact is paused.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Scope
The system covers the **US market** (the S&P 500) only. Canada and Gold were removed on 2026-12-13 because they are not ready. Their instructions are in [Design/_archive](_archive/) and their past files stay in `Reports` and `Drafts`; no step reads them. The snapshot still copies every sheet row, so Canada and Gold prices keep their history.

To bring a market back, move its instructions back to `Instructions`, add its steps and schedule, and add its headings back to the News Summary and its rows to the Position Decision. The archived pages still describe the old draft, audit and watchlist flow and must be rewritten like the US recap first.

## Timing and Dates
All times are America/Toronto (ET). Clock times are start times. A step starts at its time with the inputs that exist and does not wait for a late one; the Handoffs table says what happens then.

- **D** is the date of the Position Decision that a step's files are for, the day the user opens it. Everything made for that decision files under D. The evening steps (S1 to S4) run the evening before D; the rest (S5 to S9) run on D, in the morning. Every step runs every day, including weekends and exchange holidays. Each agent works out the date itself, unless the prompt gives a specific date, and decides what to do when a market is closed.

## Status lines
Every output ends with one status line:

- `Status: complete`: everything the step is required to produce is there. Anomalies that the instructions tell the step to mark (stale, 没查到) do not make it incomplete. The one exception is the snapshot's anchor row check, which the market data instructions say makes it incomplete.
- `Status: incomplete - <reason>`: something required is missing or could not be read.

An input counts as **missing** when its file is absent or its last line is not `Status: complete`. An incomplete file is treated as missing for the decision whether to proceed, but the step still reads it for what it has.

## Steps

| ID | When | Step | Model | Instructions | Reads | Writes | If an input is missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | D-1, 5:00pm | Data snapshot | Sonnet (YouJu) | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/[D]/Data Snapshot.md` | Writes an incomplete file |
| S2 | D-1, 6:05pm | News summary | Sonnet (YouJu) | [News Summary](../Instructions/News%20Summary%20Instructions.md) | The Jin10 file for the day in the repo | `Drafts/[D]/News Summary.md` | Writes an incomplete file |
| S3 | D-1, 6:30pm | US market recap report | Opus (Will) | [US Market Recap](../Instructions/US%20Market%20Recap%20Instructions.md) | Snapshot, news summary | `Reports/[D]/US Market Report.md` and `Drafts/[D]/US/US Source Notes.md` | See Handoffs |
| S4 | D-1, 6:50pm | US Market Outlook | Opus (Will) | [US Market Outlook](../Instructions/US%20Market%20Outlook%20Instructions.md) | The US final report, the evening news summary, snapshot, latest prices, the previous outlook | `Reports/[D]/US Market Outlook.md` | Says which input is missing and writes from what exists |
| S5 | D, 8:50am | Morning news summary | Sonnet (YouJu) | [News Summary](../Instructions/News%20Summary%20Instructions.md) | The evening news summary, the Jin10 files in the repo | `Drafts/[D]/News Summary - Morning.md` | Writes an incomplete file |
| S6 | D, 9:02am | Bullish Research Analyst Report (多头研究员) | Opus (YouJu) | [Bullish Research Analyst Report](../Instructions/Bullish%20Research%20Analyst%20Report%20Instructions.md) | The US final report, the evening and morning news summaries, snapshot, current prices, the latest outlook from before D, its own previous report | `Drafts/[D]/Bullish Research Analyst Report.md` | Says which input is missing and writes from what exists |
| S7 | D, 9:02am | Bearish Research Analyst Report (空头研究员) | Opus (YouJu) | [Bearish Research Analyst Report](../Instructions/Bearish%20Research%20Analyst%20Report%20Instructions.md) | The same inputs as S6, but never the bullish report | `Drafts/[D]/Bearish Research Analyst Report.md` | Says which input is missing and writes from what exists |
| S8 | D, 9:30am | Position Decision - YouJu | Opus (YouJu) | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | US final report, bullish and bearish research analyst reports, morning news summary, current prices | `Reports/[D]/Position Decision - YouJu.md` | See Handoffs |
| S9 | D, 9:30am | Position Decision - Will | Opus (Will) | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | The same inputs as S8 | `Reports/[D]/Position Decision - Will.md` | See Handoffs |

Step names above are the ones the instruction files use. The Daily Brief step was removed on 2026-12-07 because Will did not read it. On 2026-12-13 the watchlist (S1b), the draft and audit steps, and the separate final-report step were removed, the recap became one step (S3), the US Market Outlook became a report for Will only (the Position Decision no longer reads it) and moved to the evening as S4 at 6:50pm, and the bullish and bearish research analysts were added; the steps were renumbered. On 2026-12-14 the research analysts moved to 7:05pm the evening before D (so they no longer read the morning news summary), the Position Decision was split into two independent reports, one by GPT (S8) and one by Claude (S9), both at 10:05am, and the models changed. Earlier dates keep a single `Position Decision.md`. On 2026-12-14 the models were changed again (the former GPT steps now run on Opus (YouJu), the Claude steps are labelled Opus or Sonnet (Will), and S1, S2 and S5 run on Sonnet (YouJu)), and the two decisions were renamed after their owners: `Position Decision - GPT` became `Position Decision - YouJu` (S8) and `Position Decision - Claude` became `Position Decision - Will` (S9). Files from before the rename keep their old names. On 2026-12-14 the research analysts moved back to the morning of D so that they read the morning news summary and the 8:30 releases: S5 starts at 8:50am, S6 and S7 at 9:02am, and S8 and S9 at 9:30am. The old instructions are in [Design/_archive](_archive/).

**Runs.** Every step is one agent run with a fresh context holding only its own step; there is no dispatcher. S6 and S7 run side by side with separate contexts, and so do S8 and S9. The shared rules of S3, S4, S6, S7, S8 and S9 (commit) are in [Market Run Rules](../Instructions/Market%20Run%20Rules%20Instructions.md). S1, S2 and S5 are each one run.


## Data Snapshot and News Summary (S1, S2)
These steps collect the inputs for the Daily Market Report.

- **S1 Data snapshot**
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - It also flags rows that are stale or unreadable.

- **S2 News summary**
    - One file covers the US market.
    - The agent reads the day's Jin10 file in the repo (`code/data/jin10/`), with no web search and no other news source, and writes a Chinese summary of what matters for the US market. The Window line records the earliest and latest item used.
    - It commits and pushes the file. Items carry no individual source links; one Source line (Jin10) covers them all.

## US Market Recap Report (S3)
The US evening report is a recap: what happened today, why, and the state of the market, with no direction call. Looking ahead is the job of the US Market Outlook (S4), the research analysts (S6, S7) and the Position Decision (S8, S9).

S3 is one run with no time limit.

- One run reads the snapshot and the summary, trusts their numbers and news unless a row is marked stale or missing, and focuses on analysis. It searches again only to settle an inconsistency or fill a major gap.
- There is no draft and no audit step. The run checks its own report before publishing: every figure matches the snapshot or a cited source, and at least five key claims are checked against original sources.
- It writes the report and the source notes: failed, doubtful, matched and new sources, with evidence.

## US Market Outlook (S4)
- **S4 US Market Outlook:** the prospective report. It runs at 6:50pm, after the US market recap (S3) and before the morning news exists. It gives the odds of the S&P 500 closing higher or lower over the rest of D's week and next week, with no 震荡 or size cut-offs. The Position Decision does not read it, so it never delays the decision. It has no audit, and nothing scores it while the weekly review is paused.

## Morning News (S5)
- **S5 Morning news summary:** covers what came out after the evening summary, including the 8:30 releases, from the Jin10 files only. It runs at 8:50am. The Jin10 files are collected at :15 and :45 past each hour, so the latest collection it can read is the 8:45 one, which should carry the 8:30 releases; if one is still missing, the summary says so. The analysts and the Position Decision steps (S6, S7, S8, S9) read it.

## Research Analysts (S6, S7)
- **S6 Bullish Research Analyst Report (多头研究员) and S7 Bearish Research Analyst Report (空头研究员):** two agents that start together at 9:02am on D, after the morning news summary (S5), and never read each other's report. Each builds the strongest honest case for its side on one question: is the 收益风险比 of buying the S&P 500 on D 好 (bull) or 差 (bear)? Each gives evidence, what is not yet priced in, the dated events ahead, its answer to the other side's best argument, how strong its own case is, and what would prove it wrong. They give no rating and no buy or sell instruction. They have no audit. They read the morning news summary, so they see the 8:30 releases, but not what comes out after S5's last item or after 9:30. They must be done by 9:30, when S8 and S9 start; the instructions tell them to write the core sections first and save a partial file by 9:15.

## Daily Position Decision Report (S8, S9)
Two daily reports, one from YouJu and one from Will, each rating whether the 收益风险比 of buying the S&P 500 on D is 好, 一般 or 差 (for 1 个月 and 6 个月), with a 把握. Each weighs the two analyst cases instead of counting them. Both follow the same [Position Decision](../Instructions/Position%20Decision%20Instructions.md) page.

- **S8 Position Decision - YouJu (9:30am)** and **S9 Position Decision - Will (9:30am):** two agents that start together, read the US final report, the bullish and bearish research analyst reports, the morning news summary and the latest prices, and each write their own report with its own ratings. They never read each other's report, so the two views are independent and Will can compare them. Before writing, each tests its own rating by arguing against it in both directions; this is not shown as a separate step. Nothing combines the two reports. 9:30 comes after the 8:30 releases but at the open, so the sheet still shows pre-open or delayed prices and releases at 10:00 (for example ISM) are pending; each page names anything still pending.

## Handoffs and Failures
Each step checks its inputs before starting. "Missing" is defined under Status lines.

| Problem | What happens |
| --- | --- |
| Data snapshot missing, or a row stale | Later steps read the sheet or use an independent English source, as the market data instructions say, and label it |
| News summary missing | The S3 report run stops and writes the report file with only the status line and reason |
| The US final report missing | The research analysts and the Position Decision steps say so and go on with what exists |
| Morning news summary missing | The research analysts and the Position Decision steps (S6, S7, S8, S9) say so and go on with what exists |
| Bullish or bearish report missing, or its last line is not `Status: complete` | The Position Decision steps (S8, S9) go on, name it, and say the case was one-sided |
| One Position Decision report (S8 or S9) missing or incomplete | The other still publishes; Will reads one view. Neither waits for the other |

Git and reruns:

- Each step pulls the latest repo before reading, writes only its own files, and pushes when done. Each run commits and pushes only its own files.
- If a push is rejected, pull with rebase and push once more. If it still fails, say so in the status line.
- A step may be rerun. It replaces its own file only with a complete result or a newer reading, and never touches another step's files.

## Weekly Review Report (paused since 2026-12-13)
Not ready, so it is out of the system for now: no scheduled run, and no step reads or waits for a weekly report. Its instructions are in [Design/_archive](_archive/) and its past files stay in `Weekly Reports`. To bring it back: move the instructions back to `Instructions`, add its step to the table and schedule it, and restore the weekly report as an input where steps used to read it (the US recap's continuity rule, the analysts and the outlook). Plan when it returns: it reads the week's final reports, outlooks, research analyst reports and position decisions.

- **Retrospective**
    - Scores: up or down odds (the weekly call and the daily US Market Outlook) against actual closes, and the 收益风险比 ratings (好 / 一般 / 差) against later prices.
    - Error counts per report, from errors found after publishing (no step does this while the weekly review is paused).
    - Coverage: important events the reports missed.
    - What is good, what is bad and how to improve.
    - Improvement suggestions need approval from the user before being implemented. Each applied change is logged and reviewed four weeks later.
- **Prospective**
    - The market outlook for next week.

## Folder Structure Design
- Reports
    - [Date]
        - Position Decision - Will.md (before the 2026-12-14 rename: Position Decision - Claude.md)
        - Position Decision - YouJu.md (before the rename: Position Decision - GPT.md; older dates: a single Position Decision.md)
        - US Market Outlook.md (for Will only)
        - US Market Report.md
- Weekly Reports (paused; no new files, past files stay)
    - Weekly Report - [Week of year].md
    - Improvement Log.md
- Drafts
    - _archive (backtest and test files; no step reads them)
    - [Date]
        - US
            - US Source Notes.md
            - US Market Report - Draft.md, US Market Report Audit.md (retired 2026-12-13; older dates keep theirs)
        - Bullish Research Analyst Report.md
        - Bearish Research Analyst Report.md
        - Position Decision Draft.md (retired 2026-12-14; older dates keep theirs)
        - Data Snapshot.md
        - News Summary.md
        - News Summary - Morning.md
        - watchlist.md (retired 2026-12-13; older dates keep theirs)
- Design
    - agentDesign.md
    - _archive (retired and earlier versions of instructions: Watchlist, Audit, Weekly Report, Canada, Gold, and others)
- Instructions
    - Getting Market Data Instructions.md
    - News Summary Instructions.md
    - US Market Recap Instructions.md
    - Bullish Research Analyst Report Instructions.md
    - Bearish Research Analyst Report Instructions.md
    - US Market Outlook Instructions.md
    - Position Decision Instructions.md
    - Market Run Rules Instructions.md (shared run rules for S3, S4, S6, S7, S8 and S9)
- code
    - News collector: Jin10 news, saved to code/data/jin10 at :15 and :45 past each hour
