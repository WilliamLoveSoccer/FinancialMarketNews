# Market Run Rules — Instructions

Shared by the four analysis steps: S3 (US market recap report), S4 (US Market Outlook), S6 (Bullish Research Analyst Report) and S7 (Bearish Research Analyst Report). Each is one scheduled run a day. The system covers the US market only. A run is one agent that handles one step. There is no dispatcher, and the run does not start a subagent for the step itself. It may use a subagent for a narrow helper job, such as a `web-fetch` agent to read a page.

There is no draft or audit step any more (removed 2026-12-13): S3 writes the final report directly. Nothing checks it after publishing while the weekly review is paused.

## The runs

| Step | Model | Follows | Writes | Starts |
| --- | --- | --- | --- | --- |
| S3 US market recap report | Opus | `Instructions/US Market Recap Instructions.md` | `Reports/[D]/US Market Report.md` and `Drafts/[D]/US/US Source Notes.md` | 6:30pm |
| S4 US Market Outlook | Opus | `Instructions/US Market Outlook Instructions.md` | `Reports/[D]/US Market Outlook.md` | 6:50pm |
| S6 Bullish Research Analyst Report | Sonnet | `Instructions/Bullish Research Analyst Report Instructions.md` | `Drafts/[D]/Bullish Research Analyst Report.md` | 9:30am |
| S7 Bearish Research Analyst Report | Sonnet | `Instructions/Bearish Research Analyst Report Instructions.md` | `Drafts/[D]/Bearish Research Analyst Report.md` | 9:30am |

Times are ET start times. S3 and S4 run the evening before D, S4 after S3; S6 and S7 run on D. S6 and S7 start together and never read each other's file. Runs have no time limit except the one set in their instructions: take the time the work needs.

## Steps

1. **Pull the repo.** Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the date of the Position Decision your files are for: S3 and S4 run in the evening before D, so D is the day after you run; S6 and S7 run on D.
2. **Check inputs.** For S3, the news summary rules are in the report instructions. For S4, S6 and S7, the input rules are in their instructions. If a required input is missing (see Status lines in `Design/agentDesign.md`), do what that page says.
3. **Do the step**, following its instruction file. Read only the files that page lists.
4. **Check the output.** Each output file exists and its last line is a status line.
5. **Commit and push your own files only.** If the push is rejected, pull with rebase and push once more; if it still fails, say so in the status line.
6. **End** with one line: the step and the status line of each output file.

## Rules

- A run never touches another run's files and never waits for another run. A missing input is handled as `Design/agentDesign.md` says in its Handoffs table.
- A run that finds its own output file already there is a rerun: replace it only with a complete result or a newer reading.
