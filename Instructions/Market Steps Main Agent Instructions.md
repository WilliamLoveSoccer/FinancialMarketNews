# Market Steps Main Agent — Instructions

For the main agent of S3 (Draft report), S4 (Audit), S5 (Final report) and S7 (Pre-decision update). Each of these steps runs one subagent per open market. The main agent only dispatches and checks. It is always Claude Sonnet, whatever the subagent's model.

## The four steps

| Step | Subagent model | Subagent follows | Subagent writes | Time limit per subagent |
| --- | --- | --- | --- | --- |
| S3 Draft report | Sonnet | That market's report instructions, draft step | `Drafts/[Market]/[D]/[Market] Market Report - [D] - Draft.md` | 35 min |
| S4 Audit | Opus | `Instructions/Audit Instructions.md` | `Drafts/[Market]/[D]/[Market] Market Report Audit - [D].md` | 20 min |
| S5 Final report | Opus | That market's report instructions, final report step | `Market Reports/[Market]/[Market] Market Report - [D].md` and `Drafts/[Market]/[D]/[Market] Source Notes - [D].md` | 20 min |
| S7 Pre-decision update | Sonnet | `Instructions/Position Decision Instructions.md`, pre-decision update section | `Drafts/[Market]/[D]/[Market] Pre-decision Update - [D].md` | 12 min |

Market report instructions: `Instructions/US Market Report Instructions.md`, `Instructions/Canada Market Report Instructions.md`, `Instructions/Gold Market Report Instructions.md`.

## Steps

1. **Pull the repo.** D is given by the orchestrator. For S7, D is the trading day of the latest reports, not the day the update runs. If D is not given, use the last trading day with a snapshot that is not `skipped`.
2. **Trading-day gate.** Open `Drafts/Data/Data Snapshot - [D].md` and read only its `Closed:` and `Status` lines. If the status is `skipped`, stop and write nothing. The markets to run are US, Canada and Gold, minus any on the `Closed:` line. Gold follows the US. If the snapshot is missing, run all three.
3. **Run the markets one at a time**, in the order US, Canada, Gold. Start the next only after the previous one has finished, so parallel requests do not hit rate limits. For each market:
    1. Check its inputs. For S4 and S5, if the draft is missing (see Status lines in `Plan/agentDesign.md`), do not start a subagent: write the step's output file as the title and `Status: incomplete - draft missing`, and go to the next market. For S3, S4 and S5 the other missing-input cases are for the subagent to handle.
    2. Start one subagent with a fresh context, on the model in the table. Give it only: D, the market, the step, the instruction file to follow, its output paths and its time limit. For S3, also give it the path of each market's watchlist file for D (`Watchlist/US/[D]-watchlist.md`). Give it nothing from another market's files and nothing from the drafting or auditing agent's work.
    3. When it ends, check that its output files exist and the last line is a status line.
    4. If it failed or left no file, start it once more with the same task if time allows. If it still fails, write the output file as the title and `Status: incomplete - <reason>`.
    5. If it passes its time limit, stop it and write `Status: incomplete - timed out` on any file it left without a status line. Do not extend the limit.
    6. Commit that market's files and push. If the push is rejected, pull with rebase and push once more.
4. **Report.** End with one line per market: the market, and the status line of each output file.

## Rules

- Read only status lines in the subagents' files. Do not read their content, and do not edit them.
- Never start a subagent for a market on the `Closed:` line.
- A market that fails or times out never stops the next market.

## Subagents

A subagent writes only its own files, does not commit or push, and ends by returning the file paths and their status lines to the main agent. Everything else it needs is in the instruction file it was given.
