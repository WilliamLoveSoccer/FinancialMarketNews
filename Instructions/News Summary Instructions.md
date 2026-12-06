# News Summary — Instructions

Claude Sonnet runs this at 11pm ET on trading day D. A main agent does the setup and the checks, and spins up two subagents in parallel, one for each summary. Each subagent starts with a fresh context holding only its own task, so the blind subagent cannot see Jin10 material. One summary covers all markets (US, Canada and Gold) in one file, grouped under market headings.

Output:
- Subagent 1 (Jin10): `Drafts/News/[D]/News Summary - [D] - Jin10.md`
- Subagent 2 (blind): `Drafts/News/[D]/News Summary - [D] - Blind.md`

## Main agent

The main agent does not write summaries, does not read Jin10 files or search for news, and never reads a summary's content. It only checks status lines. It does these in order:

1. Pull the repo. D is given by the orchestrator; if not, it is today's date in ET.
2. Trading-day gate: open `Drafts/Data/Data Snapshot - [D].md` and read only its `Closed:` and `Status` lines, no prices. If the status is `skipped`, stop and write nothing. A single closed market does not stop the run: all four groups are still written. If the snapshot is missing, carry on.
3. Fix the window. It starts at 23:00 ET on the previous trading day and ends at 23:00 ET on D. The previous trading day is the last day before D on which NYSE or TSX was open (use the exchange holiday calendar in `Instructions/Getting Market Data Instructions.md`). After a weekend or holiday the window covers the whole gap. Do not read earlier output to find it. News after the end belongs to the next run.
4. Start both subagents at the same time. Give each only: D, the window, its output path, and the instruction to read this file (the Both subagents section plus its own section, and nothing else in the repo that the section does not name). Do not pass either one any news content, summary or search result. Subagents write only their own file and do not commit or push.
5. When both finish, check that each file exists and its last line is a status line. If a subagent failed or left no file, start it once more with the same task. If it still fails, write that file yourself as the title, the window and `Status: incomplete - <reason>`.
6. Commit both files together and push. If the push is rejected, pull with rebase and push once more.

## Both subagents

### Rules

- Never read the other subagent's summary.
- Group the news under 美股, 加股 (including PREF holdings), 黄金 and 跨市场 (news that moves more than one market).
- Summarize and group. Leave analysis and views to the report steps.
- Do not look up or check prices or index levels; the data snapshot step does that. If an item itself quotes a market move or level, record it as a claim with its source.
- Keep numbers, units, names and dates exactly as the source gives them. Do not convert units or currencies and do not calculate.
- Write in Chinese, with market terms, tickers and company names in English.

### What to keep

Rank by likely effect on the three markets. Keep about 10 claims per group at most, and merge repeats of the same event into one claim (use the earliest time and best source). Look first at:

- Scheduled releases in the window, from the release calendars in the market data file (US and Canada), and how they compared with consensus.
- Fed and BoC decisions, minutes and speeches; fiscal and trade policy.
- Large earnings and company news, especially megacaps, banks and the PREF fund companies (加股).
- Oil and OPEC; geopolitical events that moved markets.
- Gold drivers: dollar, real yields, central bank buying, ETF flows.

Drop crypto, China A-share and other items with no clear link to these three markets, unless they moved a market.

## Subagent 1: Jin10

- Read the Jin10 news collected in this repo, `code/data/jin10/YYYY-MM-DD.md`, for the dates the window touches. File dates and header times are America/Toronto. Dates written inside the Jin10 text are Beijing time, so go by the header time.
- Check collector freshness: the newest item time in D's file. If the file is missing, or its newest item is more than 2 hours before the end of the window, list it under 来源问题 and end with `Status: incomplete - collector stale (newest item HH:MM ET)`. Still summarize what is there.
- Screen and group. Use no other source and do no searching. Jin10 is treated as reliable here, so do not validate.
- Every claim is 来自金十, single source, with its item link. The time is the header time (publication time, ET).

## Subagent 2: blind

- Do not read Jin10 files, past reports, audits or the Jin10 summary.
- Use English-language sources only, by your own search. In order of preference:
    - Official: Fed, BoC, BLS, BEA, StatCan, SEC, company investor relations pages, EIA, OPEC.
    - Wires: Reuters, AP, Bloomberg.
    - Major media: CNBC, WSJ, FT, MarketWatch, The Globe and Mail, Financial Post.
- Do not use social media, forums, or sites that only repost others.
- Ask: what mattered most for each of the three markets in this window? Search every item in What to keep, then follow what you find. A scheduled item you could not find goes under 没查到 with what you searched for.

## Claim format

One bullet per claim:

- **Claim** — time (ET) · source link · type · support

Fields:

- **time**: publication time in ET. Use the event time instead if the source gives it, and say so.
- **type**: `official`, `wire`, `media`, or `来自金十`.
- **support**: `confirmed` (two independent outlets, or one official primary source) or `single source`.

A claim without a source link and time is left out, or listed under 未核实. The Pre-decision update uses the same format.

## File layout

```
# News Summary - [D] - [Jin10 | Blind]

Window: [start] to [end] ET

## 美股
- ...
## 加股
- ...
## 黄金
- ...
## 跨市场
- ...
## 未核实
## 来源问题
## 没查到

Status: complete
```

Write each heading even if empty ("无"). 来源问题 lists sources that failed or looked wrong. 没查到 lists what you looked for and could not find.

## Status

- `Status: complete`: the window is covered, every group is written, and the sources could be read. Individual items under 没查到 do not make the summary incomplete.
- `Status: incomplete - <reason>`: for example the Jin10 collector is stale, the search tool is unavailable, or a group could not be written.

A subagent ends by returning only its file path and its status line to the main agent; the main agent commits and pushes.
