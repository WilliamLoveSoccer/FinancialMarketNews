# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. When a rule is in an instruction file, this page links to it instead of repeating it.

## Principles
- Closing prices come from the Google Sheet, read once and saved, so every later step uses the same numbers. S4, S5, S6, S8 and S9 read the sheet again for the latest prices and label each with its time (盘中 only while the market is open). Indicators the sheet does not track (macro data) are found by the agent by search, following the market data instructions, which list what to find.
- Independent views stay independent: the bullish and bearish research analysts never read each other's reports, and the Position Decision weighs them. The two position decisions (one by Claude, one by Gemini) are written independently and never read each other, so Will can compare two views. There is no audit of the other reports, and the weekly review that would check reports after the fact is paused.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Scope
The system covers the **US market** (the S&P 500) only. Canada and Gold were removed on 2026-12-13 because they are not ready. Their instructions are in [Design/_archive](_archive/) and their past files stay in `Reports` and `Drafts`; no step reads them. The snapshot still copies every sheet row, so Canada and Gold prices keep their history.

To bring a market back, move its instructions back to `Instructions`, add its steps and schedule, and add its headings back to the News Summary and its rows to the Position Decision. The archived pages still describe the old draft, audit and watchlist flow and must be rewritten like the US recap first.

## Timing and Dates
All times are America/Toronto (ET). Clock times are start times. A step starts at its time with the inputs that exist and does not wait for a late one; the Handoffs table says what happens then.

- **D** is the date of the Position Decision that a step's files are for, the day the user opens it. Everything made for that decision files under D. The evening steps (S1 to S6) run the evening before D; the rest (S7 to S9) run on D. Every step runs every day, including weekends and exchange holidays. Each agent works out the date itself, unless the prompt gives a specific date, and decides what to do when a market is closed.

## Status lines
Every output ends with one status line:

- `Status: complete`: everything the step is required to produce is there. Anomalies that the instructions tell the step to mark (stale, 没查到) do not make it incomplete. The one exception is the snapshot's anchor row check, which the market data instructions say makes it incomplete.
- `Status: incomplete - <reason>`: something required is missing or could not be read.

An input counts as **missing** when its file is absent or its last line is not `Status: complete`. An incomplete file is treated as missing for the decision whether to proceed, but the step still reads it for what it has.

## Steps

| ID | When | Step | Model | Instructions | Reads | Writes | If an input is missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | D-1, 5:00pm | Data snapshot | Sonnet | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/[D]/Data Snapshot.md` | Writes an incomplete file |
| S2 | D-1, 6:05pm | News summary | Gemini | [News Summary](../Instructions/News%20Summary%20Instructions.md) | The Jin10 file for the day in the repo | `[D] News Summary.md` in the Drive folder | Writes an incomplete file |
| S3 | D-1, 6:30pm | US market recap report | Opus | [US Market Recap](../Instructions/US%20Market%20Recap%20Instructions.md) | Snapshot, news summary (Drive) | `Reports/[D]/US Market Report.md` and `Drafts/[D]/US/US Source Notes.md` | See Handoffs |
| S4 | D-1, 6:50pm | US Market Outlook | Opus | [US Market Outlook](../Instructions/US%20Market%20Outlook%20Instructions.md) | The US final report, the evening news summary (Drive), snapshot, latest prices, the previous outlook | `Reports/[D]/US Market Outlook.md` | Says which input is missing and writes from what exists |
| S5 | D-1, 7:05pm | Bullish Research Analyst Report (多头研究员) | Gemini | [Bullish Research Analyst Report](../Instructions/Bullish%20Research%20Analyst%20Report%20Instructions.md) | The US final report, the evening news summary (Drive), snapshot, current prices, the latest outlook from before D, its own previous report (Drive) | `[D] Bullish Research Analyst Report.md` in the Drive folder | Says which input is missing and writes from what exists |
| S6 | D-1, 7:05pm | Bearish Research Analyst Report (空头研究员) | Gemini | [Bearish Research Analyst Report](../Instructions/Bearish%20Research%20Analyst%20Report%20Instructions.md) | The same inputs as S5 (its own previous report is the bearish one), but never the bullish report | `[D] Bearish Research Analyst Report.md` in the Drive folder | Says which input is missing and writes from what exists |
| S7 | D, 9:05am | Morning news summary | Gemini | [News Summary](../Instructions/News%20Summary%20Instructions.md) | The evening news summary (Drive), the Jin10 files in the repo | `[D] News Summary - Morning.md` in the Drive folder | Writes an incomplete file |
| S8 | D, 10:05am | Position Decision - Gemini | Gemini | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | US final report, bullish and bearish research analyst reports (Drive), morning news summary (Drive), current prices | `[D] Position Decision - Gemini.md` in the Drive folder | See Handoffs |
| S9 | D, 10:05am | Position Decision - Claude | Opus | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | The same inputs as S8 (Drive files read through the Google Drive connector) | `Reports/[D]/Position Decision - Claude.md` | See Handoffs |

Step names above are the ones the instruction files use. The Daily Brief step was removed on 2026-12-07 because Will did not read it. On 2026-12-13 the watchlist (S1b), the draft and audit steps, and the separate final-report step were removed, the recap became one step (S3), the US Market Outlook became a report for Will only (the Position Decision no longer reads it) and moved to the evening as S4 at 6:50pm, and the bullish and bearish research analysts were added; the steps were renumbered. On 2026-12-14 the research analysts moved to 7:05pm the evening before D (so they no longer read the morning news summary), the Position Decision was split into two independent reports, one by GPT (S8) and one by Claude (S9), both at 10:05am, and the models changed. Earlier dates keep a single `Position Decision.md`. The steps that were first given to GPT models now run on Gemini (S2, S5, S6, S7 and S8, so the second decision is now `Position Decision - Gemini`). Gemini can write only to Google Drive, so from D = 2026-12-15 on the files of those five steps are in the Drive folder, not in the repo (see Where the files live); earlier dates keep their files in the repo, and the older second decision stays `Position Decision - GPT.md`. The old instructions are in [Design/_archive](_archive/).

**Runs.** Every step is one agent run with a fresh context holding only its own step; there is no dispatcher. S5 and S6 run side by side with separate contexts, and so do S8 and S9. The shared rules of S3 to S6, S8 and S9 (commit for the Claude steps, save to Drive for the Gemini steps) are in [Market Run Rules](../Instructions/Market%20Run%20Rules%20Instructions.md). S1, S2 and S7 are each one run.

## Where the files live
Gemini can write only to Google Drive, so its steps cannot commit to the repo. Claude steps write to the repo as before.

- **Drive folder:** https://drive.google.com/drive/folders/1oPIrk2ge-KVQy8dsLdb2VnVlCxW4M0SP
- **Gemini steps (S2, S5, S6, S7, S8)** write only to the Drive folder. The folder is flat, with no subfolders, and each file is named with its date: `[D] News Summary.md`, `[D] News Summary - Morning.md`, `[D] Bullish Research Analyst Report.md`, `[D] Bearish Research Analyst Report.md`, `[D] Position Decision - Gemini.md` (`[D]` is `YYYY-MM-DD`). A rerun replaces the file of the same name. The files have the same content, language and final status line as the repo files had.
- **Claude steps (S1, S3, S4, S9)** write to the repo. They read Drive files (S2, S5, S6, S7) through the Google Drive connector, which must be authorized for the scheduled runs. Gemini steps read repo files (the Jin10 files, the US final report, the snapshot, the outlook) from GitHub and Drive files from Drive.
- Nothing in the Drive folder is committed to the repo. Status lines and the missing-input rules work the same: a Drive file counts as missing when it is absent or its last line is not `Status: complete`.


## Data Snapshot and News Summary (S1, S2)
These steps collect the inputs for the Daily Market Report.

- **S1 Data snapshot**
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - It also flags rows that are stale or unreadable.

- **S2 News summary**
    - One file covers the US market.
    - The agent reads the day's Jin10 file in the repo (`code/data/jin10/`), with no web search and no other news source, and writes a Chinese summary of what matters for the US market. The Window line records the earliest and latest item used.
    - It saves the file to the Drive folder (Gemini cannot commit). Items carry no individual source links; one Source line (Jin10) covers them all.

## US Market Recap Report (S3)
The US evening report is a recap: what happened today, why, and the state of the market, with no direction call. Looking ahead is the job of the US Market Outlook (S4), the research analysts (S5, S6) and the Position Decision (S8, S9).

S3 is one run with no time limit.

- One run reads the snapshot and the summary, trusts their numbers and news unless a row is marked stale or missing, and focuses on analysis. It searches again only to settle an inconsistency or fill a major gap.
- There is no draft and no audit step. The run checks its own report before publishing: every figure matches the snapshot or a cited source, and at least five key claims are checked against original sources.
- It writes the report and the source notes: failed, doubtful, matched and new sources, with evidence.

## US Market Outlook (S4)
- **S4 US Market Outlook:** the prospective report. It runs at 6:50pm, after the US market recap (S3) and before the morning news exists. It gives the odds of the S&P 500 closing higher or lower over the rest of D's week and next week, with no 震荡 or size cut-offs. The Position Decision does not read it, so it never delays the decision. It has no audit, and nothing scores it while the weekly review is paused.

## Research Analysts (S5, S6)
- **S5 Bullish Research Analyst Report (多头研究员) and S6 Bearish Research Analyst Report (空头研究员):** two agents that start together at 7:05pm the evening before D, after the US Market Outlook (S4), and never read each other's report. Each builds the strongest honest case for its side on one question: is the 收益风险比 of buying the S&P 500 on D 好 (bull) or 差 (bear)? Each gives evidence, what is not yet priced in, the dated events ahead, its answer to the other side's best argument, how strong its own case is, and what would prove it wrong. They give no rating and no buy or sell instruction. They have no audit. They run before the morning news and the 8:30 releases, so they do not see them; the Position Decision does.

## Morning News (S7)
- **S7 Morning news summary:** covers what came out after the evening summary, including the 8:30 releases, from the Jin10 files only. It runs at 9:05, after the 9:00 collection. Only the Position Decision steps (S8, S9) read it.

## Daily Position Decision Report (S8, S9)
Two daily reports, one from Gemini and one from Claude, each rating whether the 收益风险比 of buying the S&P 500 on D is 好, 一般 or 差 (for 1 个月 and 6 个月), with a 把握. Each weighs the two analyst cases instead of counting them. Both follow the same [Position Decision](../Instructions/Position%20Decision%20Instructions.md) page.

- **S8 Position Decision - Gemini (10:05am)** and **S9 Position Decision - Claude (10:05am):** two agents that start together, read the US final report, the bullish and bearish research analyst reports, the morning news summary and the latest prices, and each write their own report with its own ratings. They never read each other's report, so the two views are independent and Will can compare them. Before writing, each tests its own rating by arguing against it in both directions; this is not shown as a separate step. Nothing combines the two reports. 10:05 comes after the 8:30 releases, the open and the 10:00 releases (for example ISM); each page names anything still pending.

## Handoffs and Failures
Each step checks its inputs before starting. "Missing" is defined under Status lines.

| Problem | What happens |
| --- | --- |
| Data snapshot missing, or a row stale | Later steps read the sheet or use an independent English source, as the market data instructions say, and label it |
| News summary missing | The S3 report run stops and writes the report file with only the status line and reason |
| The US final report missing | The research analysts and the Position Decision steps say so and go on with what exists |
| Morning news summary missing | The Position Decision steps (S8, S9) say so and go on with what exists |
| Bullish or bearish report missing, or its last line is not `Status: complete` | The Position Decision steps (S8, S9) go on, name it, and say the case was one-sided |
| One Position Decision report (S8 or S9) missing or incomplete | The other still publishes; Will reads one view. Neither waits for the other |

Git and reruns:

- Each Claude step pulls the latest repo before reading, writes only its own files, and pushes when done. Each run commits and pushes only its own files.
- If a push is rejected, pull with rebase and push once more. If it still fails, say so in the status line.
- Each Gemini step reads the latest repo files from GitHub, writes only its own file to the Drive folder, and does not commit. If the save to Drive fails, it says so in its reply; there is no status line to write because there is no file.
- A Claude step that cannot read the Drive folder treats the Gemini files as missing and says so.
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
        - Position Decision - Claude.md
        - Position Decision - GPT.md (D = 2026-12-14 only; older dates: a single Position Decision.md. From D = 2026-12-15 the Gemini decision is in Drive.)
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
        - Bullish Research Analyst Report.md, Bearish Research Analyst Report.md (to D = 2026-12-14; later ones are in Drive)
        - Position Decision Draft.md (retired 2026-12-14; older dates keep theirs)
        - Data Snapshot.md
        - News Summary.md, News Summary - Morning.md (to D = 2026-12-14; later ones are in Drive)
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
    - Market Run Rules Instructions.md (shared run rules for S3 to S6, S8 and S9)
- Google Drive folder (https://drive.google.com/drive/folders/1oPIrk2ge-KVQy8dsLdb2VnVlCxW4M0SP): the files of the Gemini steps from D = 2026-12-15, flat, named `[D] <file name>`
    - [D] News Summary.md
    - [D] News Summary - Morning.md
    - [D] Bullish Research Analyst Report.md
    - [D] Bearish Research Analyst Report.md
    - [D] Position Decision - Gemini.md
- code
    - News collector: Jin10 news, saved to code/data/jin10 every 30 minutes
