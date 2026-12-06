# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design says who does what, when, with which inputs and outputs, and why. It does not say how. The how lives in the [Instructions](../Instructions/) folder, one file per step, and each instruction file must be enough for its agent without reading this page. When a rule is in an instruction file, this page links to it instead of repeating it.

## Principles
- Tracked prices come from the Google Sheet, read once and saved, so every later step uses the same numbers. Indicators the sheet does not track (macro data) are found by the agent by search, following the market data instructions, which list what to find.
- Independent checks stay independent: the blind news pass and the auditor do not start from the work they check.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Timing and Dates
All times are America/Toronto (ET). Clock times are start times. A step starts at its time with the inputs that exist and does not wait for a late one; the Handoffs table says what happens then.

- **D** is the trading day being reported. The data snapshot, news summaries, market reports and Daily Brief file under D, even when they run after midnight. Every scheduled task works out D from its own start time, because no orchestrator hands it over, and passes D to its main agent and subagents, so a later step never has to guess it. A manual run may be given D in its start message, which then wins.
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
| S1 | D, 10pm | Data snapshot | Sonnet | [Getting Market Data](../Instructions/Getting%20Market%20Data%20Instructions.md) | Google Sheet | `Drafts/Data/Data Snapshot - [D].md` | Writes an incomplete file |
| S1b | D, 10:30pm | Watchlist | Sonnet | [Watchlist](../Instructions/Watchlist%20Instructions.md) | The watchlist, the previous trading day's US final report, snapshot status lines, fresh sources | `Watchlist/US Watchlist.md`, edited in place | Runs on what exists and says so in its change log |
| S2 | D, 11pm | News summaries (main agent + two subagents) | Sonnet | [News Summary](../Instructions/News%20Summary%20Instructions.md) | Jin10 files (Jin10 subagent); web (blind subagent); snapshot status only | `Drafts/News/[D]/News Summary - [D] - Jin10.md` and `... - Blind.md` | Writes an incomplete file |
| S3 | D+1, 1am | Draft report, per market | Sonnet | [US](../Instructions/US%20Market%20Report%20Instructions.md), [Canada](../Instructions/Canada%20Market%20Report%20Instructions.md), [Gold](../Instructions/Gold%20Market%20Report%20Instructions.md) | Snapshot, both news summaries, the watchlist | `Drafts/[Market]/[D]/[Market] Market Report - [D] - Draft.md` | See Handoffs |
| S4 | D+1, 3am | Audit, per market | Opus | [Audit](../Instructions/Audit%20Instructions.md) | Draft, snapshot, both summaries, original sources | `Drafts/[Market]/[D]/[Market] Market Report Audit - [D].md` | See Handoffs |
| S5 | D+1, 4am | Final report, per market | Opus | Same market report instructions as S3 | Draft, audit | `Market Reports/[Market]/[Market] Market Report - [D].md` and `Drafts/[Market]/[D]/[Market] Source Notes - [D].md` | See Handoffs |
| S6 | D+1, 5am | Daily Brief | Sonnet | [Daily Brief](../Instructions/Daily%20Brief%20Instructions.md) | Three final reports, audits, source notes | `Daily Brief/Daily Brief - [D].md` | See Handoffs |
| S7 | Next trading day, 9:30am | Pre-decision update, per market | Sonnet | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) (its pre-decision section) | News summaries, new news and prices | `Drafts/[Market]/[D]/[Market] Pre-decision Update - [D].md` | See Handoffs |
| S8 | Next trading day, 10:10am | Position Decision | Opus (plus a separate challenger agent) | [Position Decision](../Instructions/Position%20Decision%20Instructions.md) | Final reports, Daily Brief, updates | `Position Decision/Position Decision - [decision day].md` | See Handoffs |
| S9 | Saturday, 6am | Weekly Review | Sonnet | [Weekly Report](../Instructions/Weekly%20Report%20Instructions.md) | The week's final reports, briefs, audits, decisions | `Weekly Reports/Weekly Report - [Date].md` | See Handoffs |

Reports run only for days the market traded (see the trading-day gate). Step names above are the ones the instruction files use.

**Main agents.** S2, S3, S4, S5 and S7 each run as a main agent that starts subagents and checks their status lines. The main agent is always Sonnet. For S2 the Model column is the subagents' model. For S3, S4, S5 and S7 it is the subagent's model, one subagent per open market. Subagents start with a fresh context holding only their own task. The main agent's rules for S3, S4, S5 and S7 are in [Market Steps Main Agent](../Instructions/Market%20Steps%20Main%20Agent%20Instructions.md), and for S2 in the News Summary instructions.

## Data Snapshot and News Summaries (S1, S2)
These steps collect the inputs for the Daily Market Report.

- **S1 Data snapshot**
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It runs once for all markets and copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - It also runs the trading-day gate and flags rows that are stale or unreadable.

- **S2 News summaries**
    - One agent covers all markets together: one file, grouped under market headings.
    - A main agent runs the trading-day gate, sets one time window, and starts two subagents at the same time. Each subagent gets a fresh context with only its own task. Neither reads the other's output, and the main agent passes neither any news content.
        - Subagent 1 (Jin10): summarizes and groups the Jin10 news collected in this repo. No other source.
        - Subagent 2 (blind): finds news by its own search, English-language sources only, without the Jin10 files.
    - The main agent checks that both files exist and end with a status line, restarts a failed subagent once, and commits and pushes both files.
    - Every claim carries a source link and a time.

## Watchlist (S1b)
A persistent checklist of what could move the market, grouped by driver, with readings, arrows and trigger levels. There are no traffic lights or overall score.

- A single Sonnet agent, no subagents, runs at 10:30pm, after the snapshot.
- It reads the US final report for the previous trading day, so the watchlist follows the latest finished analysis, and then updates the watchlist from fresh sources and the snapshot.
- Only the US watchlist exists now. Canada and Gold follow later with the same rules.
- It edits `Watchlist/US Watchlist.md` in place and appends to the change log. A rerun never deletes earlier log entries. The last line of the file is the status of the latest run.
- It does not run if the snapshot says the US is closed. The Friday run also does the weekly review of the list.

## Daily Market Report (S3 to S5)
The system is divided by market: US, Canada and Gold. Each market runs the same workflow, starting from the snapshot and news summaries above. Each market's subagent picks out what matters for its market from the shared news summaries.

In each of S3, S4 and S5, a main agent starts the subagents one at a time, in the order US, Canada, Gold, to stay under rate limits. Each subagent has a time limit set in the main agent instructions. A market that fails or times out does not stop the next one. The three markets are independent of each other, so a subagent never sees another market's files. Steps S3, S4 and S5 are separate sessions at their own clock times, each with a new main agent, so the auditor never inherits the drafter's context.

Because the markets run in sequence, S4 and S5 have about 20 minutes per market inside their one-hour slots. If audits or final reports often time out, space the clock times further apart.

- **S3 Draft report**
    - Reads the snapshot, both summaries and the watchlist. Trusts the snapshot's and summaries' numbers and news unless a row is marked stale or missing, or the summaries disagree.
    - Uses the watchlist as a checklist of what could move the market, and covers its items where they matter for the market.
    - Focuses on analysis. It searches again only to settle an inconsistency or fill a major gap.

- **S4 Audit**
    - Starts with fresh context, not the drafting agent's.
    - Checks key claims and figures against the original sources, not only against the summaries.
    - States what is good, what is bad and how to improve, each specific. The audit instructions give examples.

- **S5 Final report**
    - Reads the draft and the audit.
    - Validates each audit item instead of trusting it.
    - Runs a number check: every figure in the final report matches the snapshot or a cited source.
    - Writes source notes: failed, doubtful, matched and new sources, with evidence.

## Daily Brief (S6)
Runs once, after all three markets finish or at 5am, whichever comes first.

- Combines the three final reports into one short brief.

## Daily Position Decision Report (S7, S8)
- **S7 Pre-decision update:** run like S3 to S5, one subagent per open market, one at a time. It collects, for each market, what changed since the news summaries ran: overnight news, 8:30 releases, current prices.
- **S8 Decision:** reads the final reports, the Daily Brief and the updates. A separate agent argues against the draft decision in both directions before it is final. 10:10 allows for 10:00 data releases.

## Handoffs and Failures
Each step checks its inputs before starting. "Missing" is defined under Status lines.

| Problem | What happens |
| --- | --- |
| Data snapshot missing, or a row stale | Later steps read the sheet or use an independent English source, as the market data instructions say, and label it |
| Snapshot says a market is closed | Steps for that market do not run; the Daily Brief names it as closed |
| One news summary missing | The draft step continues and says so in the draft |
| Both summaries missing | The draft step stops and writes the draft file with only the status line and reason |
| Watchlist missing, or its last line is not `Status: complete` | The draft step continues and says so in the draft |
| Draft missing | The main agent skips that market's audit or final report subagent and writes the output file with only a status line saying why |
| Audit missing or incomplete | The final report step publishes with "未经审计" at the top |
| A final report missing | The Daily Brief and Position Decision publish and name it |
| Pre-decision update missing | The Position Decision says its news is only as of the news summaries |

Git and reruns:

- Each step pulls the latest repo before reading, writes only its own files, and pushes when done. In S2 to S5 and S7 only the main agent commits and pushes: for S2 once for both files, for S3 to S5 and S7 after each market, so a later failure never loses finished work.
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
    - US Watchlist.md (Canada Watchlist.md and Gold Watchlist.md follow later)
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
            - News Summary - [Date] - Jin10.md
            - News Summary - [Date] - Blind.md
- Instructions
    - Getting Market Data Instructions.md
    - News Summary Instructions.md
    - US Market Report Instructions.md, Canada Market Report Instructions.md, Gold Market Report Instructions.md
    - Audit Instructions.md
    - Daily Brief Instructions.md
    - Watchlist Instructions.md
    - Position Decision Instructions.md (also covers the pre-decision update)
    - Market Steps Main Agent Instructions.md (main agent for S3, S4, S5 and S7)
    - Weekly Report Instructions.md
- code
    - News collector: Jin10 news, saved to code/data/jin10 every 30 minutes
