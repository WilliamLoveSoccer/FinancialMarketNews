# Market Run Rules — Instructions

Shared by S3 (Draft report), S4 (Audit) and S5 (Final report). Each of these steps is one scheduled run a day per market, three markets and nine runs in all. **Paused:** Canada and Gold are paused since 2026-12-07, so only the US runs (three runs a day); the Canada and Gold columns below are kept for re-enabling and nothing is scheduled for them. A run is one agent that handles one market for one step. There is no dispatcher, and the run does not start a subagent for the market itself. It may use a subagent for a narrow helper job, such as a `web-fetch` agent to read a page.

## The runs

| Step | Model | Follows | Writes | US | Canada (paused) | Gold (paused) |
| --- | --- | --- | --- | --- | --- | --- |
| S3 Draft report | Sonnet | That market's report instructions, draft step | `Drafts/[D]/[Market]/[Market] Market Report - Draft.md` | 6:35pm | 6:39pm | 6:43pm |
| S4 Audit | Opus | `Instructions/Audit Instructions.md` | `Drafts/[D]/[Market]/[Market] Market Report Audit.md` | 6:55pm | 6:59pm | 7:03pm |
| S5 Final report | Opus | That market's report instructions, final report step | `Reports/[D]/[Market] Market Report.md` and `Drafts/[D]/[Market]/[Market] Source Notes.md` | 7:15pm | 7:19pm | 7:23pm |

Times are ET start times. The three markets do not depend on each other, so their runs start a few minutes apart, only to spread the load. Runs have no time limit: take the time the work needs. Market report instructions: `Instructions/US Market Report Instructions.md`, `Instructions/Canada Market Report Instructions.md`, `Instructions/Gold Market Report Instructions.md`.

## Steps

1. **Pull the repo.** The market is named in the start message. Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the date of the Position Decision your files are for, which is the day after you run: these steps run in the evening before D.
2. **Check inputs.** For S4 and S5, if the draft is missing (see Status lines in `Design/agentDesign.md`), write the output file as the title and `Status: incomplete - draft missing`, push it, and stop. For S3, the news summary and watchlist rules are in the report instructions.
3. **Do the step**, following its instruction file. Read only your own market's files. Never read another market's draft, audit or report. For S3, the watchlist is `Drafts/[D]/watchlist.md`; Canada and Gold lists will follow if those markets are re-enabled.
4. **Check the output.** Each output file exists and its last line is a status line.
5. **Commit and push your own files only.** If the push is rejected, pull with rebase and push once more; if it still fails, say so in the status line.
6. **End** with one line: the market, the step, and the status line of each output file.

## Rules

- A run never touches another run's files and never waits for another run. A missing input is handled as `Design/agentDesign.md` says in its Handoffs table.
- A run that finds its own output file already there is a rerun: replace it only with a complete result or a newer reading.
