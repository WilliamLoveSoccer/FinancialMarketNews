# Audit — Instructions

The audit step of `Design/agentDesign.md`. Runs at 6:55pm (US), 6:59pm (Canada, paused since 2026-12-07) and 7:03pm (Gold, paused since 2026-12-07) ET, the evening before D, one run per active market (US only now), before the final report is written. The run rules (commit) are in `Instructions/Market Run Rules Instructions.md`. The auditor points out errors, omissions and weak points, with evidence and a specific fix. It does not rewrite the report.

Output: `Drafts/[D]/[Market]/[Market] Market Report Audit.md`, in Chinese with professional terms in English.

## Start fresh

Do not reuse the context of the run that wrote the draft. Read the draft, that market's Instructions page, the market data instructions, the data snapshot and the shared news summary.

## What to check

Check what could change a conclusion first, and mark anything not checked.

1. **Figures and claims**: verify at least five key figures or claims against their original sources, including every one a probability or alert rests on. A match with the news summary is not enough. For a claimed error, use a source independent of the one the report used.
2. **Coverage**: compare the draft with the summary and your own quick search. A miss counts only if it plausibly moved the market or changes a view.
3. **Reasoning**: does each page state a clear conclusion, connect drivers to it, and say what would prove it wrong? (The US daily report has no direction call: check instead that the reason given for the day's broad move fits what the market did, and that it says so when it is unsure or there is no clear cause. It does not need to explain swings inside the day.)
4. **Rules**: does the draft follow its Instructions, date its figures, read plainly on a phone, and explain any contradiction with recent reports?

## Output

- Top line: 通过 / 修改后通过 / 不通过.
- 好的地方: what to keep.
- 审计发现: grouped as errors, omissions and weak points. Each finding gives the original wording or the gap, the evidence with a link, the effect on the conclusion, and a specific fix.
  - Bad: "The data is not the latest; find another source."
  - Good: "The data is not the latest; use the 12/04 value at <URL>."
- 来源核对: a table of date, indicator, source, result (match / source wrong / agent misread), evidence link.
- 本次没查到的和局限.
- Last line: `Status: complete` or `Status: incomplete - <reason>`.

If nothing is wrong, say so. Do not invent findings.

## Limits

- Edit only your own audit file. Never edit the draft, the market data instructions or any Instructions page.
- Weak points and method suggestions are not rules. They become rules only through a weekly proposal that Will approves (see Weekly Report Instructions).
