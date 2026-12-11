# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. When a rule is in an instruction file, this page links to it instead of repeating it.

## Principles
- Closing prices come from the Google Sheet, read once and saved, so every later step uses the same numbers. S6 and S7 read the sheet again for intraday prices and label them 盘中. Indicators the sheet does not track (macro data) are found by the agent by search, following the market data instructions, which list what to find.
- Independent checks stay independent: the auditor does not start from the work it checks.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Paused markets
The system has three markets, US, Canada and Gold. Today only the **US** runs. **Canada and Gold are paused since 2026-12-07** at Will's request. Pausing is not deleting: their instruction files, steps, schedule rows and past files stay, and Will may re-enable either one at any time.

- A paused market has no draft, audit, final report or source notes, and nothing in a shared step covers it. Its scheduled runs (S3 to S5) are disabled.
- A paused market is not "missing": no step names it as missing, and no step reads its older files.
- Shared steps (S1, S1b, S2, S5b, S7, S8) work on the active markets only. S6, the US Market Outlook, is US only. Each instruction file says what changes. They keep the pause notes marked **Paused**.
- The snapshot still copies every sheet row, so Canada and Gold prices keep their history for when they return.
- **To re-enable a market**: enable its three scheduled runs, delete the **Paused** notes for it in the Instructions (search for `Paused` or `PAUSED`), and restore its rows in the Weekly Report and News Summary (the Position Decision trades the S&P 500 only). Then remove it from this section.

| Market | State |
| --- | --- |
| US | Active |
| Canada | Paused (2026-12-07) |
| Gold | Paused (2026-12-07) |

## Timing and Dates
All times are America/Toronto (ET). Clock times are start times. A step starts at its time with the inputs that exist and does not wait for a late one; the Handoffs table says what happens then.

- **D** is the date of the Position Decision that a step's files are for, the day the user opens it. Everything made for that decision files under D. The evening steps (S1 to S5) run the evening before D; the rest run on D. Every step runs every day, including weekends and exchange holidays. Each agent works out the date itself, unless the prompt gives a specific date, and decides what to do when a market is closed.

## Status lines
Every output ends with one status line:

- `Status: complete`: everything the step is required to produce is there. Anomalies that the instructions tell the step to mark (stale, 没查到) do not make it incomplete. The one exception is the snapshot's anchor row check, which the market data instructions say makes it incomplete.
- `Status: incomplete - <reason>`: something required is missing or could not be read.

An input counts as **missing** when its file is absent or its last line is not `Status: complete`. An incomplete file is treated as missing for the decision whether to proceed, but the step still reads it for what it has.

## Steps

| ID | When | Step | Model | Instructions | Reads | Writes | If an input is missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | D-1, 5:00pm | Data snapshot | Sonnet | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/[D]/Data Snapshot.md` | Writes an incomplete file |
| S1b | D-1, 6:05pm | Watchlist | Sonnet | [Watchlist](../Instructions/Watchlist%20Instructions.md) | The latest earlier watchlist, the latest earlier US final report, fresh sources | `Drafts/[D]/watchlist.md` | Runs on what exists and says so in its 今日变化 section |
| S2 | D-1, 6:05pm | News summary | Sonnet | [News Summary](../Instructions/News%20Summary%20Instructions.md) | Web | `Drafts/[D]/News Summary.md` | Writes an incomplete file |
| S3 | D-1: US 6:35pm (Canada 6:39pm and Gold 6:43pm: paused) | Draft report, one run per active market | Sonnet | [US](../Instructions/US%20Market%20Recap%20Instructions.md), [Canada](../Instructions/Canada%20Market%20Report%20Instructions.md), [Gold](../Instructions/Gold%20Market%20Report%20Instructions.md) | Snapshot, news summary, the watchlist | `Drafts/[D]/[Market]/[Market] Market Report - Draft.md` | See Handoffs |
| S4 | D-1: US 6:55pm (Canada 6:59pm and Gold 7:03pm: paused) | Audit, one run per active market | Opus | [Audit](../Instructions/Audit%20Instructions.md) | Draft, snapshot, summary, original sources | `Drafts/[D]/[Market]/[Market] Market Report Audit.md` | See Handoffs |
| S5 | D-1: US 7:15pm (Canada 7:19pm and Gold 7:23pm: paused) | Final report, one run per active market | Opus | Same market report instructions as S3 | Draft, audit | `Reports/[D]/[Market] Market Report.md` and `Drafts/[D]/[Market]/[Market] Source Notes.md` | See Handoffs |
| S5b | D, 9:05am | Morning news summary | Sonnet | [News Summary](../Instructions/News%20Summary%20Instructions.md) | The evening news summary, the Jin10 files in the repo | `Drafts/[D]/News Summary - Morning.md` | Writes an incomplete file |
| S6 | D, 9:15am | US Market Outlook | Opus | [US Market Outlook](../Instructions/US%20Market%20Outlook%20Instructions.md) | The latest US final report, both news summaries, watchlist, snapshot, current prices, weekly report, previous outlook | `Reports/[D]/US Market Outlook.md` | See Handoffs |
| S7 | D, 9:45am | Position Decision | Opus (plus a separate challenger agent) | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | Ledger (Google Sheet), final reports, outlook, morning news summary | `Reports/[D]/Position Decision.md`, today's buy in the ledger | See Handoffs |
| S8 | Saturday, 6:07am | Weekly Review | Sonnet | [Weekly Report](../Instructions/Weekly%20Report%20Instructions.md) | The week's final reports, outlooks, audits, decisions, the ledger | `Weekly Reports/Weekly Report - [Week of year].md` | See Handoffs |

Step names above are the ones the instruction files use. The Daily Brief step (once S6) was removed on 2026-12-07 because Will did not read it, and the later steps were renumbered.

**Runs.** Every step is one agent run. S3, S4 and S5 are one run per active market (three each when all markets are active, one each now), so each run starts with a fresh context holding only its own market and step; the runs have no dispatcher and no per-market subagents. Their shared rules (commit) are in [Market Run Rules](../Instructions/Market%20Run%20Rules%20Instructions.md). S1, S1b, S2, S5b and S6 are each one run.


## Data Snapshot and News Summary (S1, S2)
These steps collect the inputs for the Daily Market Report.

- **S1 Data snapshot**
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It runs once for all markets and copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - It also flags rows that are stale or unreadable.

- **S2 News summary**
    - One summary covers the active markets together: one file, grouped under market headings (US only while Canada and Gold are paused).
    - The agent sets one time window, finds news by its own search (English-language sources only), writes the file, and commits and pushes it.
    - Every claim carries a source link and a time.

## Watchlist (S1b)
A persistent checklist of what could move the market, grouped by driver, with readings, arrows and trigger levels. There are no traffic lights or overall score.

- A Sonnet agent runs at 6:05pm, after the snapshot (5:00pm), at the same time as the news summary.
- It reads the latest earlier US final report, so the watchlist follows the latest finished analysis, and then updates the watchlist from fresh sources and the snapshot.
- Only the US watchlist exists now. Canada and Gold would follow with the same rules if they are re-enabled.
- Every run writes a new file, `Drafts/[D]/watchlist.md`: a full copy of the latest earlier file with only the changed items updated. The list is not rebuilt each day, and a section at the top lists the day's changes, so the files can be compared day to day. The last line of the file is the status of that run.
- The Friday run also does the weekly review of the list.

## Daily Market Report (S3 to S5)
The system is divided by market: US, Canada and Gold (Canada and Gold paused, see Paused markets). Each active market runs the same workflow, starting from the snapshot and news summary above. Each market's run picks out what matters for its market from the shared news summary.

The US evening report is a recap: what happened today, why, and the state of the market, with no direction call. Looking ahead is the job of the morning US Market Outlook (S6).

S3, S4 and S5 each run once per active market, starting a few minutes apart when more than one market is active (see the Steps table) only to spread the load. The runs have no time limit. A market that fails does not affect the others. The markets are independent of each other, so a run never sees another market's files. Steps S3, S4 and S5 are separate sessions at their own clock times, so the auditor never inherits the drafter's context.

- **S3 Draft report**
    - Reads the snapshot, the summary and the watchlist for D (the file S1b wrote that evening). Trusts the snapshot's and summary's numbers and news unless a row is marked stale or missing.
    - Uses the watchlist as a checklist of what could move the market, and covers its items where they matter for the market.
    - Focuses on analysis. It searches again only to settle an inconsistency or fill a major gap.

- **S4 Audit**
    - Starts with fresh context, not the drafting agent's.
    - Checks key claims and figures against the original sources, not only against the summary.
    - States what is good, what is bad and how to improve, each specific. The audit instructions give examples.

- **S5 Final report**
    - Reads the draft and the audit.
    - Validates each audit item instead of trusting it.
    - Runs a number check: every figure in the final report matches the snapshot or a cited source.
    - Writes source notes: failed, doubtful, matched and new sources, with evidence.

## Morning News and Outlook (S5b, S6)
- **S5b Morning news summary:** covers what came out after the evening summary, including the 8:30 releases, from the Jin10 files only. It runs at 9:05, after the 9:00 collection.
- **S6 US Market Outlook:** the prospective report. It gives the odds of the S&P 500 closing higher or lower today, over the rest of this week and next week, with no 震荡 or size cut-offs, and a long-term view built from the factors that drive the market, with no fixed window. It has no audit; the weekly review scores it.

## Daily Position Decision Report (S7)
- **S7 Decision:** an agent acting as a professional trader runs a paper buy-only S&P 500 account to maximize total return, so Will can follow its pace. It reads the ledger, the final reports, the outlook and the morning news, and decides how much to buy, if anything. A separate agent argues against the draft order in both directions before it is final. 9:45 comes after the 8:30 releases and the open, but before 10:00 releases (for example ISM), which the page names as pending.

## Handoffs and Failures
Each step checks its inputs before starting. "Missing" is defined under Status lines.

| Problem | What happens |
| --- | --- |
| Data snapshot missing, or a row stale | Later steps read the sheet or use an independent English source, as the market data instructions say, and label it |
| News summary missing | The draft step stops and writes the draft file with only the status line and reason |
| Watchlist for D missing, or its last line is not `Status: complete` | The draft step continues and says so in the draft |
| Draft missing | That market's audit or final report run writes its output file with only a status line saying why |
| Audit missing or incomplete | The final report step publishes with "未经审计" at the top |
| A final report missing | The Position Decision publishes and names it |
| Morning news summary missing | The outlook reads the Jin10 files itself and says so |
| US Market Outlook missing | The Position Decision publishes and names it |

Git and reruns:

- Each step pulls the latest repo before reading, writes only its own files, and pushes when done. Each run commits and pushes only its own files.
- If a push is rejected, pull with rebase and push once more. If it still fails, say so in the status line.
- A step may be rerun. It replaces its own file only with a complete result or a newer reading, and never touches another step's files.

## Weekly Review Report (S8)
Reads the week's final reports, outlooks, audits and position decisions.

- **Retrospective**
    - Scores: up or down odds (weekly and outlook) against actual closes, the trader's orders against later prices, and its account against the benchmark.
    - Error counts per report, from audits and from errors found after publishing.
    - Coverage: important events the reports missed.
    - What is good, what is bad and how to improve.
    - Improvement suggestions need approval from the user before being implemented. Each applied change is logged and reviewed four weeks later.
- **Prospective**
    - The market outlook for next week.

## Folder Structure Design
- Reports
    - [Date]
        - Position Decision.md
        - US Market Outlook.md
        - US Market Report.md
        - Canada Market Report.md (paused)
        - Gold Market Report.md (paused)
- Weekly Reports
    - Weekly Report - [Week of year].md
    - Improvement Log.md
- Drafts
    - _archive (backtest and test files; no step reads them)
    - [Date]
        - US (Canada and Gold follow the same pattern when active)
            - US Market Report - Draft.md
            - US Market Report Audit.md
            - US Source Notes.md
        - watchlist.md
        - Data Snapshot.md
        - News Summary.md
        - News Summary - Morning.md
- Design
    - agentDesign.md
    - _archive (earlier versions of instructions)
- Instructions
    - Getting Market Data Instructions.md
    - News Summary Instructions.md
    - US Market Recap Instructions.md, Canada Market Report Instructions.md (paused), Gold Market Report Instructions.md (paused)
    - Audit Instructions.md
    - Watchlist Instructions.md
    - US Market Outlook Instructions.md
    - Position Decision Instructions.md
    - Market Run Rules Instructions.md (shared run rules for S3, S4 and S5)
    - Weekly Report Instructions.md
- code
    - News collector: Jin10 news, saved to code/data/jin10 every 30 minutes
