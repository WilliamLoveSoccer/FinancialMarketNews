# Market Run Rules — Instructions

Shared by S3 (Draft report), S4 (Audit) and S5 (Final report). Each of these steps is three scheduled runs a day, one per market, so nine runs in all. A run is one agent that handles one market for one step. There is no dispatcher, and the run does not start a subagent for the market itself. It may use a subagent for a narrow helper job, such as a `web-fetch` agent to read a page.

## The runs

| Step | Model | Follows | Writes | US | Canada | Gold |
| --- | --- | --- | --- | --- | --- | --- |
| S3 Draft report | Sonnet | That market's report instructions, draft step | `Drafts/[Market]/[D]/[Market] Market Report - [D] - Draft.md` | 1:07am | 1:11am | 1:15am |
| S4 Audit | Opus | `Instructions/Audit Instructions.md` | `Drafts/[Market]/[D]/[Market] Market Report Audit - [D].md` | 3:07am | 3:11am | 3:15am |
| S5 Final report | Opus | That market's report instructions, final report step | `Market Reports/[Market]/[Market] Market Report - [D].md` and `Drafts/[Market]/[D]/[Market] Source Notes - [D].md` | 4:07am | 4:11am | 4:15am |

Times are ET start times. The three markets do not depend on each other, so their runs start a few minutes apart, only to spread the load. Runs have no time limit: take the time the work needs. Market report instructions: `Instructions/US Market Report Instructions.md`, `Instructions/Canada Market Report Instructions.md`, `Instructions/Gold Market Report Instructions.md`.

## Steps

1. **Pull the repo.** The market is named in the start message. D is the trading day, worked out from the start time as `Plan/agentDesign.md` says (yesterday's date in ET, for runs after midnight); a start message that gives D wins.
2. **Trading-day gate.** Open `Drafts/Data/Data Snapshot - [D].md` and read only its `Closed:` and `Status` lines. If the status is `skipped`, or your market is on the `Closed:` line (Gold follows the US), stop and write nothing. If the snapshot is missing, run.
3. **Check inputs.** For S4 and S5, if the draft is missing (see Status lines in `Plan/agentDesign.md`), write the output file as the title and `Status: incomplete - draft missing`, push it, and stop. For S3, the news summary and watchlist rules are in the report instructions.
4. **Do the step**, following its instruction file. Read only your own market's files. Never read another market's draft, audit or report. For S3, the watchlist is `Watchlist/US/[D]-watchlist.md`; Canada and Gold lists will follow.
5. **Check the output.** Each output file exists and its last line is a status line.
6. **Commit and push your own files only.** If the push is rejected, pull with rebase and push once more; if it still fails, say so in the status line.
7. **End** with one line: the market, the step, and the status line of each output file.

## Rules

- A run never touches another run's files and never waits for another run. A missing input is handled as `Plan/agentDesign.md` says in its Handoffs table.
- A run that finds its own output file already there is a rerun: replace it only with a complete result or a newer reading.
