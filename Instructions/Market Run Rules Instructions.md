# Market Run Rules — Instructions

Shared by the analysis steps: S3 (US market recap report), S4 (US Market Outlook), S5 (Bullish Research Analyst Report), S6 (Bearish Research Analyst Report), S8 (Position Decision - Gemini) and S9 (Position Decision - Claude). Each is one scheduled run a day. The system covers the US market only. A run is one agent that handles one step. There is no dispatcher, and the run does not start a subagent for the step itself (S8 and S9 are two separate runs of the same decision). It may use a subagent for a narrow helper job, such as a `web-fetch` agent to read a page.

There is no draft or audit step any more (removed 2026-12-13): S3 writes the final report directly. Nothing checks it after publishing while the weekly review is paused.

## The runs

| Step | Model | Follows | Writes | Starts |
| --- | --- | --- | --- | --- |
| S3 US market recap report | Opus | `Instructions/US Market Recap Instructions.md` | `Reports/[D]/US Market Report.md` and `Drafts/[D]/US/US Source Notes.md` | 6:30pm |
| S4 US Market Outlook | Opus | `Instructions/US Market Outlook Instructions.md` | `Reports/[D]/US Market Outlook.md` | 6:50pm |
| S5 Bullish Research Analyst Report | Gemini | `Instructions/Bullish Research Analyst Report Instructions.md` | Drive: `[D] Bullish Research Analyst Report.md` | 7:05pm |
| S6 Bearish Research Analyst Report | Gemini | `Instructions/Bearish Research Analyst Report Instructions.md` | Drive: `[D] Bearish Research Analyst Report.md` | 7:05pm |
| S8 Position Decision - Gemini | Gemini | `Instructions/Position Decision Instructions.md` (Gemini run) | Drive: `[D] Position Decision - Gemini.md` | 10:05am |
| S9 Position Decision - Claude | Opus | `Instructions/Position Decision Instructions.md` (Claude run) | `Reports/[D]/Position Decision - Claude.md` | 10:05am |

## Where files go

Gemini can write only to Google Drive, so S5, S6 and S8 (and the news summary runs S2 and S7, which have their own page) save their file to the Drive folder https://drive.google.com/drive/folders/1oPIrk2ge-KVQy8dsLdb2VnVlCxW4M0SP and never commit or push. The folder is flat; each file is named `[D] <file name>` with `[D]` as `YYYY-MM-DD`. Claude runs (S3, S4, S9) commit and push to the repo as before, and read the Gemini-written files (news summaries, analyst reports) from Drive through the Google Drive connector. A Drive file counts as missing when it is absent or its last line is not `Status: complete`.

Times are ET start times. S3 to S6 run the evening before D, in order; S8 and S9 run on D. S5 and S6 start together, and so do S8 and S9; in each pair the runs never read each other's file. Runs have no time limit except the one set in their instructions: take the time the work needs.

## Steps

1. **Pull the repo** (Gemini runs read the latest repo files from GitHub instead, read-only). Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the date of the Position Decision your files are for: S3 to S6 run in the evening before D, so D is the day after you run; S8 and S9 run on D.
2. **Check inputs.** For S3, the news summary rules are in the report instructions. For the other steps, the input rules are in their instructions. If a required input is missing (see Status lines in `Design/agentDesign.md`), do what that page says.
3. **Do the step**, following its instruction file. Read only the files that page lists.
4. **Check the output.** Each output file exists and its last line is a status line.
5. **Save your own files only.** Claude runs: commit and push; if the push is rejected, pull with rebase and push once more, and if it still fails, say so in the status line. Gemini runs: save the file to the Drive folder (replacing the file of the same name) and do not commit; if the save fails, say so in your reply.
6. **End** with one line: the step and the status line of each output file.

## Rules

- A run never touches another run's files and never waits for another run. A missing input is handled as `Design/agentDesign.md` says in its Handoffs table.
- A run that finds its own output file already there is a rerun: replace it only with a complete result or a newer reading.
