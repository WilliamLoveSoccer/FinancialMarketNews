# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision reports, and to be able to improve itself reliably and consistently.

## Scope
This design focuses on the workflow. The detailed instructions for each step or agent are out of scope. Those instructions can be found under the [Instructions](../Instructions/) folder.

## Principles
- Tracked prices come from the Google Sheet, read once and saved, so every later step uses the same numbers.
- Independent checks stay independent: the blind news pass and the auditor do not start from the work they check.
- Every claim can be traced to a source with a time.
- A missing or failed step is shown on the page, never hidden.
- Improvement is measured by scores and error counts, not only by opinion.

## Timing and Dates
All times are America/Toronto (ET).

- **D** is the trading day being reported. Steps 1 to 4 and the Daily Brief file under D, even when they run after midnight.
- The **Position Decision** files under the day the decision is made.
- Reports run only for days the market traded. If the TSX is closed, skip Canada. Gold follows the US calendar. If both exchanges are closed, nothing runs.
- Monday's decision uses Friday's reports plus the pre-decision update, which covers the weekend.

| When | Step | Output |
| --- | --- | --- |
| D, 10pm | 0. Data snapshot | Data snapshot |
| D, 11pm | 1. News summaries | Two summaries per market |
| D+1, 1am | 2. Draft | Draft report per market |
| D+1, 3am | 3. Audit | Audit report per market |
| D+1, 4am | 4. Final report | Final report and source notes per market |
| D+1, 5am | Daily Brief | One brief for all markets |
| Next trading day, 9:30am | Pre-decision update | What changed since Step 1, per market |
| Next trading day, 10:10am | Position Decision | Decision report |
| Saturday, 6am | Weekly Review | Weekly report |

## Daily Market Report
The system is divided by market: US, Canada and Gold. Each market runs the same workflow.

- **Step 0 [10pm]: Data snapshot** ([instructions](../Instructions/Data%20Snapshot%20Instructions.md))
    - An agent reads the Google Sheet through its connector. The sheet tracks all the tickers needed, and is the only source for this step. No third-party financial data API is used.
    - It runs once for all markets and copies every row into one snapshot file. This builds the price history used for scoring, since the sheet holds only the latest value.
    - A row that shows #N/A or an old trade time is marked as such.

- **Step 1 [11pm]: News summaries** ([instructions](../Instructions/News%20Summary%20Instructions.md))
    - Two independent runs. Neither reads the other's output.
        - Run 1 (guided): follows the data sources and news sources instruction to browse, screen, group and validate market news.
        - Run 2 (blind): discovers news without the source lists.
    - Neither run repeats the numbers work: both rely on the snapshot.
    - Every claim carries a source URL and a time.

- **Step 2 [1am]: Draft report**
    - Follows that market's report instructions on how to write the report: [US](../Instructions/US%20Market%20Report%20Instructions.md), [Canada](../Instructions/Canada%20Market%20Report%20Instructions.md) or [Gold](../Instructions/Gold%20Market%20Report%20Instructions.md).
    - Reads the snapshot and both summaries, and checks them for inconsistencies and errors.
    - Focuses on analysis. It searches again only to settle an inconsistency or fill a major gap.

- **Step 3 [3am]: Audit** ([instructions](../Instructions/Audit%20Instructions.md))
    - Starts with fresh context.
    - Checks key claims and figures against the original sources, not only against the summaries.
    - States what is good, what is bad and how to improve, specifically.
        - Bad suggestion: The data is not the latest, and the agent should find another source.
        - Good suggestion: The data is not the latest, and the agent should use the newer figure at URL ABC.

- **Step 4 [4am]: Final report**
    - Follows that market's report instructions on how to write the report: [US](../Instructions/US%20Market%20Report%20Instructions.md), [Canada](../Instructions/Canada%20Market%20Report%20Instructions.md) or [Gold](../Instructions/Gold%20Market%20Report%20Instructions.md).
    - Reads the draft and the audit.
    - Validates each audit item instead of trusting it.
    - Runs a number check: every figure in the final report matches the snapshot or a cited source.
    - Writes source notes: failed, doubtful, matched and new sources, with evidence. It does not edit the data sources instruction itself.

## Daily Brief [5am]
Runs once, after all three markets finish.

- Combines the three final reports into one short brief.
- Applies the verified source notes to the data sources instruction. This is the only daily step that edits it, so parallel runs cannot overwrite each other.
- A primary or fallback source changes only after a dated value from the new source matches another independent source, and the change is logged.

## Daily Position Decision Report
- **Pre-decision update [9:30am]:** collects, for each market, what changed since Step 1 ran: overnight news, 8:30 releases, current prices. It is saved in that market's drafts folder for D.
- **Decision [10:10am]:** reads the final reports, the Daily Brief and the update. A separate agent argues against the draft decision in both directions before it is final. 10:10 allows for 10:00 data releases.

## Handoffs and Failures
Every output ends with one status line: `Status: complete` or `Status: incomplete - <reason>`. Each step checks its inputs before starting.

| Problem | What happens |
| --- | --- |
| Data snapshot missing or a row stale | Later steps read the sheet or use the fallback in the data sources instruction, and say so |
| One news summary missing | Step 2 continues and says so in the draft |
| Both summaries missing | Step 2 stops and writes the draft file with only the status line and reason |
| Draft missing | Steps 3 and 4 stop for that market |
| Audit missing or incomplete | Step 4 publishes with "未经审计" at the top |
| A final report missing | The Daily Brief and Position Decision publish and name it |
| Pre-decision update missing | The Position Decision says its news is only as of Step 1 |

Each step pulls the latest repo before reading, writes only its own files, and pushes when done.

## Weekly Review Report [Saturday 6am]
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
- Drafts
    - US (Canada and Gold follow the same pattern)
        - [Date]
            - US Market Data and News Summary - [Date] - Guided.md
            - US Market Data and News Summary - [Date] - Blind.md
            - US Market Report - [Date] - Draft.md
            - US Market Report Audit - [Date].md
            - US Source Notes - [Date].md
            - US Pre-decision Update - [Date].md
    - Data
        - Data Snapshot - [Date].md
- Instructions
    - Data Snapshot Instructions.md
    - News Summary Instructions.md
    - US Market Report Instructions.md, Canada Market Report Instructions.md, Gold Market Report Instructions.md
    - Audit Instructions.md
    - Daily Brief Instructions.md
    - Position Decision Instructions.md
    - Weekly Report Instructions.md
    - Data Sources and News Sources Instructions.md
- code
    - News collector: Jin10 news, saved to code/data/jin10 every 30 minutes
