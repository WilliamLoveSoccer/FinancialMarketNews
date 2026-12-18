# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and a daily long-term US market outlook, and to be able to improve itself reliably and consistently.

## Scope
This page says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. Rules that are in an instruction file are not repeated here.

The system covers the **US market** (the S&P 500) only. Canada and Gold were removed on 2026-12-13 because they are not ready. Their instructions are in [Design/_archive](_archive/) and their past files stay in `Reports` and `Drafts`; no step reads them. To bring a market back, move its instructions back to `Instructions`, add its steps and schedule, and add its headings back to the News Summary and its rows to the Long-term US Market Outlook. The archived pages describe the old draft, audit and watchlist flow and must be rewritten like the US recap first.

## Principles
- Closing prices come from the Google Sheet, read once and saved (S1), so every later step uses the same numbers. S4, S6, S7, S8 and S9 read the sheet again for the latest prices and label each with its time (盘中 only while the market is open). Indicators the sheet does not track are found by search, as the [market data instructions](../Instructions/Getting%20Market%20Data%20Instructions.md) say.
- Independent views stay independent: the bullish and bearish analysts never read each other's reports. Nothing combines them.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- No report is audited after publishing, and the weekly review is paused.

## Timing and dates
All times are America/Toronto (ET) and are start times. A step starts with the inputs that exist and does not wait for a late one.

**D** is the date of the Long-term US Market Outlook that a step's files are for. Everything made for that decision files under D. S1 to S4 run the evening before D; S5 to S9 run on D, in the morning. Every step runs every day, including weekends and holidays. Each agent works out the date itself unless the prompt gives one.

## Status lines
Every output ends with `Status: complete` (everything required is there; anomalies the instructions tell the step to mark, such as stale or 没查到, do not make it incomplete) or `Status: incomplete - <reason>`.

An input is **missing** when its file is absent or its last line is not `Status: complete`. A step still reads an incomplete file for what it has.

## Steps
Every step is one agent run with a fresh context and no dispatcher. The shared run rules of S3, S4 and S6 to S9 (commit, reruns) are in [Market Run Rules](../Instructions/Market%20Run%20Rules%20Instructions.md).

| ID | When | Step | Model | Instructions | Reads | Writes |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | D-1, 5:00pm | Data snapshot | Sonnet (YouJu) | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/[D]/Data Snapshot.md` |
| S2 | D-1, 6:05pm | News summary | Sonnet (YouJu) | [News Summary](../Instructions/News%20Summary%20Instructions.md) | Jin10 file for the day | `Drafts/[D]/News Summary.md` |
| S3 | D-1, 6:30pm | US market recap | Opus (Will) | [US Market Recap](../Instructions/US%20Market%20Recap%20Instructions.md) | Snapshot, news summary | `Reports/[D]/US Market Report.md`, `Drafts/[D]/US/US Source Notes.md` |
| S4 | D-1, 6:50pm | US Market Outlook | Opus (Will) | [US Market Outlook](../Instructions/US%20Market%20Outlook%20Instructions.md) | US final report, evening news summary, snapshot, latest prices, previous outlook | `Reports/[D]/US Market Outlook.md` |
| S5 | D, 8:50am | Morning news summary | Sonnet (YouJu) | [News Summary](../Instructions/News%20Summary%20Instructions.md) | Evening news summary, Jin10 files | `Drafts/[D]/News Summary - Morning.md` |
| S6 | D, 9:02am | Bullish Research Analyst (多头研究员) | Opus (YouJu) | [Bullish](../Instructions/Bullish%20Research%20Analyst%20Report%20Instructions.md) | US final report, both news summaries, snapshot, current prices, latest outlook before D, its own previous report | `Drafts/[D]/Bullish Research Analyst Report.md` |
| S7 | D, 9:02am | Bearish Research Analyst (空头研究员) | Opus (YouJu) | [Bearish](../Instructions/Bearish%20Research%20Analyst%20Report%20Instructions.md) | Same as S6, never the bullish report | `Drafts/[D]/Bearish Research Analyst Report.md` |
| S8 | D, 9:30am | Long-term US Market Outlook | Opus (Will) | [Long-term US Market Outlook](../Instructions/Long-term%20US%20Market%20Outlook%20Instructions.md) | US final report, both analyst reports, morning news summary, current prices | `Reports/[D]/Long-term US Market Outlook - Will.md` |
| S9 | D, 9:30am | Claude Ledger | Opus (Will) | [Claude Ledger](../Instructions/Claude%20Ledger%20Instructions.md) | Same as S8, plus the ledger (Google Sheet) and its own newest complete page | `Reports/[D]/Claude Ledger Decision.md`, a row in the ledger's `Log` tab |

Design notes that the instruction files do not cover:

- **S1** keeps a copy of every sheet row, which builds the price history for scoring (the sheet holds only the latest value). Canada and Gold rows are still copied.
- **S4** is for Will only. The Long-term US Market Outlook does not read it, so it never delays the outlook.
- **S5 to S9 order:** S5 reads the Jin10 files collected at :15 and :45, so at 8:50am the latest is the 8:45 one, which should carry the 8:30 releases. The analysts must be done by 9:30, when S8 and S9 start (the analysts save a partial file by 9:15).
- **S9** is a buy-only S&P 500 account run as a trader (decision: buy how much today, or 不动), not a rating. It is independent of S8: it never reads its page. It starts with S8 and reads the same inputs, so the 10:00 releases are still pending and its page names what is pending. Its ledger (the Google Sheet "Agent Account For Claude") is the only record of the account and the only place it writes besides its page; the sheet formulas price each buy at that day's close. The step was archived on 2026-12-11 and brought back on 2026-12-17.
- **S8 and S9** start at the open, so the sheet shows pre-open or delayed prices and 10:00 releases (for example ISM) are still pending. Each page names what is pending.

History: the steps, times, models and names have changed several times since 2026-12-07 (see git history). The Long-term US Market Outlook was called the Position Decision until 2026-12-18, and all its old files were renamed from `Position Decision*.md` to `Long-term US Market Outlook*.md` (their contents still say Position Decision). Before 2026-12-14 it was a single file with no suffix; on 2026-12-14 it split into `- Claude` and `- GPT`, later renamed `- Will` and `- YouJu`. On 2026-12-18 the YouJu run (old S8) was removed, the Will run became the Long-term US Market Outlook (S8), and the Claude Ledger moved from S10 to S9.

## Handoffs and failures
| Problem | What happens |
| --- | --- |
| Snapshot missing, or a row stale | Later steps read the sheet or an independent English source, as the market data instructions say, and label it |
| News summary (S2) missing | S3 stops and writes its file with only the status line and reason |
| US final report missing | The analysts and the Long-term US Market Outlook say so and go on with what exists |
| Morning news summary missing | Same |
| Bullish or bearish report missing or incomplete | The Long-term US Market Outlook goes on, names it, and says the case was one-sided |
| Ledger sheet unreadable (S9) | S9 starts from the 账户 section of its last page and says so; if it cannot write today's row, it says so on the page and in the status line |
| Other steps missing an input | The step says which input is missing and writes from what exists |

## Weekly Review Report (paused since 2026-12-13)
Out of the system for now: no scheduled run, and no step reads or waits for a weekly report. Its instructions are in [Design/_archive](_archive/) and its past files stay in `Weekly Reports`. To bring it back: move the instructions back to `Instructions`, add its step to the table, and restore the weekly report as an input where steps used to read it (the US recap's continuity rule, the analysts and the outlook).

When it returns it will score the daily outlook and the 收益风险比 ratings against actual prices, count errors found after publishing, check coverage of missed events, and suggest improvements. Suggestions need the user's approval, and each applied change is logged and reviewed four weeks later.

## Folder structure
- Reports/[Date]: `Claude Ledger Decision.md`, `Long-term US Market Outlook - Will.md`, `US Market Outlook.md`, `US Market Report.md`. Older dates also hold `Long-term US Market Outlook.md`, `Long-term US Market Outlook - Claude.md`, `Long-term US Market Outlook - GPT.md` and `Long-term US Market Outlook - YouJu.md`
- Weekly Reports: paused; past files stay
- Drafts/[Date]: `US/US Source Notes.md`, `Bullish Research Analyst Report.md`, `Bearish Research Analyst Report.md`, `Data Snapshot.md`, `News Summary.md`, `News Summary - Morning.md`. Older dates also hold retired files (`Position Decision Draft.md`, `watchlist.md`, US Market Report Draft and Audit). `Drafts/_archive` holds backtest and test files that no step reads.
- Design: `agentDesign.md`, `_archive` (retired instructions)
- Instructions: one file per step, plus `Market Run Rules Instructions.md`. The Claude Ledger instructions are the S9 file.
- code: the news collector, which saves Jin10 news to `code/data/jin10` at :15 and :45 past each hour
