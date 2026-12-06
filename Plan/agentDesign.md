# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. When a rule is in an instruction file, this page links to it instead of repeating it.

## Principles
- Tracked prices come from the Google Sheet, read once and saved, so every later step uses the same numbers. Indicators the sheet does not track (macro data) are found by the agent by search, following the market data instructions, which list what to find.
- Independent checks stay independent: the auditor does not start from the work it checks.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Timing and Dates
All times are America/Toronto (ET). Clock times are start times. A step starts at its time with the inputs that exist and does not wait for a late one; the Handoffs table says what happens then.

- **D** is the trading day being reported. The data snapshot, news summary, market reports and Daily Brief file under D, even when they run after midnight. Every scheduled task works out D from its own start time, because no orchestrator hands it over. A manual run may be given D in its start message, which then wins.
    - S1, S1b and S2 (Monday to Friday, evening): today's date in ET.
    - S3 to S6 (Tuesday to Saturday, after midnight): yesterday's date in ET. If D was a holiday or closed day, the snapshot's `Closed:` and `Status` lines stop the step (see the trading-day gate).
    - S7 and S8: the most recent weekday before today whose snapshot exists and is not `skipped`, the trading day of the latest reports.
- The **Position Decision** file is named for the day the decision is made. The pre-decision update files under D, the trading day of the latest reports.
    - Example: reports for Friday 2026-12-04 feed Monday's decision. The decision is `Position Decision/Position Decision - 2026-12-07.md`; the update is `Drafts/US/2026-12-04/US Pre-decision Update - 2026-12-04.md`.
- Monday's decision uses Friday's reports plus the pre-decision update, which covers the weekend.

### Trading-day gate
The data snapshot step decides which markets traded and records it. No other step makes this call.

- Closed means a weekend or an exchange holiday: NYSE for the US, TSX for Canada. Gold follows the US.
- The snapshot has a `Closed:` line naming each closed market. If both exchanges are closed, the snapshot ends `Status: skipped - ...` and every later step for D stops without writing anything.
- Steps for a market named on the `Closed:` line do not run. The Daily Brief names that market as closed.
- Later steps read only the snapshot's `Closed:` and `Status` lines for this decision. The snapshot step's instructions say how it decides.

## Status lines
Every output ends with one status line:

- `Status: complete`: everything the step is required to produce is there. Anomalies that the instructions tell the step to mark (stale, 没查到) do not make it incomplete.
- `Status: incomplete - <reason>`: something required is missing or could not be read.
- `Status: skipped - <reason>`: only the data snapshot uses this, for a closed day.

An input counts as **missing** when its file is absent or its last line is not `Status: complete`. An incomplete file is treated as missing for the decision whether to proceed, but the step still reads it for what it has.

## Steps

| ID | When | Step | Model | Instructions | Reads | Writes | If an input is missing |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | D, 10:07pm | Data snapshot | Sonnet | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/Data/Data Snapshot - [D].md` | Writes an incomplete file |
| S1b | D, 10:37pm | Watchlist | Sonnet | [Watchlist](../Instructions/Watchlist%20Instructions.md) | The latest earlier watchlist, the previous trading day's US final report, snapshot status lines, fresh sources | `Watchlist/US/[D]-watchlist.md`, a new file each run | Runs on what exists and says so in its 今日变化 section |
| S2 | D, 11:07pm | News summary | Sonnet | [News Summary](../Instructions/News%20Summary%20Instructions.md) | Web; snapshot status only | `Drafts/News/[D]/News Summary - [D].md` | Writes an incomplete file |
| S3 | D+1: US 1:07am, Canada 1:11am, Gold 1:15am | Draft report, one run per market | Sonnet | [US](../Instructions/US%20Market%20Report%20Instructions.md), [Canada](../Instructions/Canada%20Market%20Report%20Instructions.md), [Gold](../Instructions/Gold%20Market%20Report%20Instructions.md) | Snapshot, news summary, the watchlist for D | `Drafts/[Market]/[D]/[Market] Market Report - [D] - Draft.md` | See Handoffs |
| S4 | D+1: US 3:07am, Canada 3:11am, Gold 3:15am | Audit, one run per market | Opus | [Audit](../Instructions/Audit%20Instructions.md) | Draft, snapshot, summary, original sources | `Drafts/[Market]/[D]/[Market] Market Report Audit - [D].md` | See Handoffs |
| S5 | D+1: US 4:07am, Canada 4:11am, Gold 4:15am | Final report, one run per market | Opus | Same market report instructions as S3 | Draft, audit | `Market Reports/[Market]/[Market] Market Report - [D].md` and `Drafts/[Market]/[D]/[Market] Source Notes - [D].md` | See Handoffs |
| S6 | D+1, 5:17am | Daily Brief | Sonnet | [Daily Brief](../Instructions/Daily%20Brief%20Instructions.md) | Three final reports, audits, source notes | `Daily Brief/Daily Brief - [D].md` | See Handoffs |
| S7 | Next trading day, 9:23am | Pre-decision update, one run for all three markets | Sonnet | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) (its pre-decision section) | News summaries, new news and prices | `Drafts/[Market]/[D]/[Market] Pre-decision Update - [D].md` | See Handoffs |
| S8 | Next trading day, 10:10am | Position Decision | Opus (plus a separate challenger agent) | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | Final reports, Daily Brief, updates | `Position Decision/Position Decision - [decision day].md` | See Handoffs |
| S9 | Saturday, 6:07am | Weekly Review | Sonnet | [Weekly Report](../Instructions/Weekly%20Report%20Instructions.md) | The week's final reports, briefs, audits, decisions | `Weekly Reports/Weekly Report - [Date].md` | See Handoffs |

Reports run only for days the market traded (see the trading-day gate). Step names above are the ones the instruction files use.

**Runs.** Every step is one agent run. S3, S4 and S5 are three runs each, one per market, so each run starts with a fresh context holding only its own market and step; the nine runs have no dispatcher and no per-market subagents. Their shared rules (gate, commit) are in [Market Run Rules](../Instructions/Market%20Run%20Rules%20Instructions.md). S1, S1b, S2, S6 and S7 are each one run; S7 covers all three markets in turn.

**Subagents.** A step uses subagents only where this design or the step's Instructions say so (the S8 challenger and the S9 weekly review). Otherwise an agent may use one for a narrow helper job, such as a `web-fetch` agent to read a page, but never to split a step by market.

## Data Snapshot and News Summary (S1, S2)
These steps collect the inputs for the Daily Market Report.

- **S1 Data snapshot**
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It runs once for all markets and copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - It also runs the trading-day gate and flags rows that are stale or unreadable.

- **S2 News summary**
    - One summary covers all markets together: one file, grouped under market headings.
    - The agent runs the trading-day gate, sets one time window, finds news by its own search (English-language sources only), writes the file, and commits and pushes it.
    - Every claim carries a source link and a time.

## Watchlist (S1b)
A persistent checklist of what could move the market, grouped by driver, with readings, arrows and trigger levels. There are no traffic lights or overall score.

- A Sonnet agent runs at 10:37pm, after the snapshot.
- It reads the US final report for the previous trading day, so the watchlist follows the latest finished analysis, and then updates the watchlist from fresh sources and the snapshot.
- Only the US watchlist exists now. Canada and Gold follow later with the same rules, each in its own folder.
- Every run writes a new dated file, `Watchlist/US/[D]-watchlist.md`: a full copy of the latest earlier file with only the changed items updated. The list is not rebuilt each day, and a section at the top lists the day's changes, so the files can be compared day to day. The last line of the file is the status of that run.
- It does not run if the snapshot says the US is closed. The Friday run also does the weekly review of the list.

## Daily Market Report (S3 to S5)
The system is divided by market: US, Canada and Gold. Each market runs the same workflow, starting from the snapshot and news summary above. Each market's run picks out what matters for its market from the shared news summary.

S3, S4 and S5 each run three times, once per market, starting a few minutes apart (see the Steps table) only to spread the load. The runs have no time limit. A market that fails does not affect the others. The three markets are independent of each other, so a run never sees another market's files. Steps S3, S4 and S5 are separate sessions at their own clock times, so the auditor never inherits the drafter's context.

The Daily Brief starts at 5:17am, an hour after the last final report starts (Gold, 4:15am).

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

## Daily Brief (S6)
Runs once, after all three markets finish or at 5:17am, whichever comes first.

- Combines the three final reports into one short brief.

## Daily Position Decision Report (S7, S8)
- **S7 Pre-decision update:** one agent, no subagents, does the open markets one at a time in the order US, Canada, Gold, with no time limit; the Position Decision starts at 10:10 with whatever updates exist. It collects, for each market, what changed since the news summary ran: overnight news, 8:30 releases, current prices.
- **S8 Decision:** reads the final reports, the Daily Brief and the updates. A separate agent argues against the draft decision in both directions before it is final. 10:10 allows for 10:00 data releases.

## Handoffs and Failures
Each step checks its inputs before starting. "Missing" is defined under Status lines.

| Problem | What happens |
| --- | --- |
| Data snapshot missing, or a row stale | Later steps read the sheet or use an independent English source, as the market data instructions say, and label it |
| Snapshot says a market is closed | Steps for that market do not run; the Daily Brief names it as closed |
| News summary missing | The draft step stops and writes the draft file with only the status line and reason |
| Watchlist for D missing, or its last line is not `Status: complete` | The draft step continues and says so in the draft |
| Draft missing | That market's audit or final report run writes its output file with only a status line saying why |
| Audit missing or incomplete | The final report step publishes with "未经审计" at the top |
| A final report missing | The Daily Brief and Position Decision publish and name it |
| Pre-decision update missing | The Position Decision says its news is only as of the news summary |

Git and reruns:

- Each step pulls the latest repo before reading, writes only its own files, and pushes when done. Each run commits and pushes only its own files; S7, which covers three markets, pushes after each one, so a later failure never loses finished work.
- If a push is rejected, pull with rebase and push once more. If it still fails, say so in the status line.
- A step may be rerun. It replaces its own file only with a complete result or a newer reading, and never touches another step's files.

## Weekly Review Report (S9)
Reads the week's final reports, Daily Briefs, audits and position decisions.

- **Retrospective**
    - Scores: scenario probabilities against actual closes, and 适合 / 不适合 calls against later prices.
    - Error counts per report, from audits and from errors found after publishing.
    - Coverage: important events the reports missed.
    - What is good, what is bad and how to improve.
    - Improvement suggestions need approval from the user before being implemented. Each applied change is logged and reviewed four weeks later.
- **Prospective**
    - The market outlook for next week.

## Folder Structure Design
- Daily Brief
    - Daily Brief - [Date].md
- Position Decision
    - Position Decision - [Date].md
- Market Reports
    - US
        - US Market Report - [Date].md
    - Canada
        - Canada Market Report - [Date].md
    - Gold
        - Gold Market Report - [Date].md
- Weekly Reports
    - Weekly Report - [Date].md
    - Improvement Log.md
- Watchlist
    - US
        - [Date]-watchlist.md
    - Canada, Gold (follow the same pattern later)
- Drafts
    - US (Canada and Gold follow the same pattern)
        - [Date]
            - US Market Report - [Date] - Draft.md
            - US Market Report Audit - [Date].md
            - US Source Notes - [Date].md
            - US Pre-decision Update - [Date].md
    - Data
        - Data Snapshot - [Date].md
    - News
        - [Date]
            - News Summary - [Date].md
- Instructions
    - Getting Market Data Instructions.md
    - News Summary Instructions.md
    - US Market Report Instructions.md, Canada Market Report Instructions.md, Gold Market Report Instructions.md
    - Audit Instructions.md
    - Daily Brief Instructions.md
    - Watchlist Instructions.md
    - Position Decision Instructions.md (also covers the pre-decision update)
    - Market Run Rules Instructions.md (shared run rules for S3, S4 and S5)
    - Weekly Report Instructions.md
- code
    - News collector: Jin10 news, saved to code/data/jin10 every 30 minutes
