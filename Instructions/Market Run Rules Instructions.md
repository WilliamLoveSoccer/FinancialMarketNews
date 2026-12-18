# Market Run Rules — Instructions

Shared by the analysis steps: S3 (US market recap report), S4 (US Market Outlook), S6 (Bullish Research Analyst Report), S7 (Bearish Research Analyst Report), S8 (Position Decision - YouJu), S9 (Position Decision - Will) and S10 (Claude Ledger). Each is one scheduled run a day. The system covers the US market only. A run is one main agent that handles one step. There is no dispatcher。

There is no draft or audit step any more (removed 2026-12-13): S3 writes the final report directly. Nothing checks it after publishing while the weekly review is paused.

## The runs

| Step | Model | Follows | Writes | Starts |
| --- | --- | --- | --- | --- |
| S3 US market recap report | Opus (Will) | `Instructions/US Market Recap Instructions.md` | `Reports/[D]/US Market Report.md` and `Drafts/[D]/US/US Source Notes.md` | 6:30pm |
| S4 US Market Outlook | Opus (Will) | `Instructions/US Market Outlook Instructions.md` | `Reports/[D]/US Market Outlook.md` | 6:50pm |
| S6 Bullish Research Analyst Report | Opus (YouJu) | `Instructions/Bullish Research Analyst Report Instructions.md` | `Drafts/[D]/Bullish Research Analyst Report.md` | 9:02am |
| S7 Bearish Research Analyst Report | Opus (YouJu) | `Instructions/Bearish Research Analyst Report Instructions.md` | `Drafts/[D]/Bearish Research Analyst Report.md` | 9:02am |
| S8 Position Decision - YouJu | Opus (YouJu) | `Instructions/Position Decision Instructions.md` (YouJu run) | `Reports/[D]/Position Decision - YouJu.md` | 9:30am |
| S9 Position Decision - Will | Opus (Will) | `Instructions/Position Decision Instructions.md` (Will run) | `Reports/[D]/Position Decision - Will.md` | 9:30am |
| S10 Claude Ledger | Opus (Will) | `Instructions/Claude Ledger Instructions.md` | `Reports/[D]/Claude Ledger Decision.md` and today's row in the ledger (Google Sheet) | 9:55am |

Times are ET start times. S3 and S4 run the evening before D, in order; S6 to S10 run on D, in the morning, after the morning news summary (S5, 8:50am). S6 and S7 start together, and so do S8 and S9; S6 and S7 never read each other's file, and S8 and S9 never read each other's. S10 starts at 9:55am, after S8 and S9, and reads both of their pages. Runs have no time limit except the one set in their instructions: take the time the work needs.

## Steps

1. **Pull the repo.** Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the date of the Position Decision your files are for: S3 and S4 run in the evening before D, so D is the day after you run; S6 to S10 run on D.
2. **Check inputs.** For S3, the news summary rules are in the report instructions. For the other steps, the input rules are in their instructions. If a required input is missing (see Status lines in `Design/agentDesign.md`), do what that page says.
3. **Do the step**, following its instruction file. Read only the files that page lists.
4. **Check the output.** Each output file exists and its last line is a status line.
5. **Commit and push your own files only.** If the push is rejected, pull with rebase and push once more; if it still fails, say so in the status line.
6. **End** with one line: the step and the status line of each output file.

## Rules

- A run never touches another run's files and never waits for another run. A missing input is handled as `Design/agentDesign.md` says in its Handoffs table.
- A run that finds its own output file already there is a rerun: replace it only with a complete result or a newer reading.
