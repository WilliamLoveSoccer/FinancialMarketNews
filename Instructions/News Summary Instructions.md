# News Summary — Instructions

Step 1 of `Plan/agentDesign.md`. Runs at 11pm ET on trading day D, twice per market, independently.

Output: `Drafts/[Market]/[D]/[Market] Market Data and News Summary - [D] - [Guided or Blind].md`

Run 1 writes the Guided file. Run 2 writes the Blind file.

## Both runs

- Cover the news since the previous trading day's run. After a weekend or holiday, cover the whole gap.
- Never read the other run's summary.
- Take numbers from `Drafts/Data/Data Snapshot - [D].md`. If the snapshot is missing, or a needed number is not in it, get it as the data sources file says and label it with its source and as-of time.
- Summarize and group. Leave analysis and views to Step 2.
- Write in Chinese, with market terms, tickers and company names in English.

## Run 1: guided

- Read all of `Instructions/Data Sources and News Sources Instructions.md` and follow it.
- Go through the three news layers, then screen, group and validate.

## Run 2: blind

- Read only the General rules and Source language sections of the data sources file. Do not read its source tables or news layers.
- Do not read past reports, audits or the Run 1 summary.
- Ask: what mattered most for this market today? Find it by your own search.

## Claim format

One bullet per claim:

- **Claim** — event time (ET) · source link · official / media / search · 来自金十 if so · confirmed or single source

A claim without a source link and time is left out, or listed under 未核实.

## End of file

- 来源问题: sources that failed or looked wrong, and new sources used.
- 没查到: what you looked for and could not find.
- Last line: `Status: complete` or `Status: incomplete - <reason>`.
