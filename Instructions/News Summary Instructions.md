# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for), as one main agent, which may use subagents if it decides they help (for example to read a page's text). One summary covers all markets (US, Canada and Gold) in one file, grouped under market headings.

Output: `Drafts/[D]/News Summary.md`

## Steps

1. Pull the repo. Work out the date you are running on (ET) yourself, unless the prompt gives a date. D is the day after you run.
2. Fix the window. It is the 24 hours ending at 23:00 ET on the day you run. Do not read earlier output to find it. News after the end belongs to the next run.
3. Search and write the summary, following the Rules, What to keep and How to search sections below.
4. End the file with a status line. Commit the file and push. If the push is rejected, pull with rebase and push once more.

## Rules

- Do not read past reports, audits or earlier summaries.
- Use English-language sources only, by your own search. In order of preference:
    - Official: Fed, BoC, BLS, BEA, StatCan, SEC, company investor relations pages, EIA, OPEC.
    - Wires: Reuters, AP, Bloomberg.
    - Major media: CNBC, WSJ, FT, MarketWatch, The Globe and Mail, Financial Post.
- Do not use social media, forums, or sites that only repost others.
- Group the news under 美股, 加股 (including PREF holdings), 黄金 and 跨市场 (news that moves more than one market).
- Summarize and group. Leave analysis and views to the report steps.
- Do not look up or check prices or index levels; the data snapshot step does that. If an item itself quotes a market move or level, record it as a claim with its source.
- Keep numbers, units, names and dates exactly as the source gives them. Do not convert units or currencies and do not calculate.
- Write in Chinese, with market terms, tickers and company names in English.

## What to keep

Rank by likely effect on the three markets. Keep about 10 claims per group at most, and merge repeats of the same event into one claim (use the earliest time and best source). Look first at:

- Scheduled releases in the window, from the release calendars in the market data file (US and Canada), and how they compared with consensus.
- Fed and BoC decisions, minutes and speeches; fiscal and trade policy.
- Large earnings and company news, especially megacaps, banks and the PREF fund companies (加股).
- Oil and OPEC; geopolitical events that moved markets.
- Gold drivers: dollar, real yields, central bank buying, ETF flows.

Drop crypto, China A-share and other items with no clear link to these three markets, unless they moved a market.

## How to search

Ask: what mattered most for each of the three markets in this window? Search every item in What to keep, then follow what you find. A scheduled item you could not find goes under 没查到 with what you searched for.

## Claim format

One bullet per claim:

- **Claim** — time (ET) · source link · type · support

Fields:

- **time**: publication time in ET. Use the event time instead if the source gives it, and say so.
- **type**: `official`, `wire`, or `media`.
- **support**: `confirmed` (two independent outlets, or one official primary source) or `single source`.

A claim without a source link and time is left out, or listed under 未核实. The Pre-decision update uses the same format.

## File layout

```
# News Summary - [D]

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
- `Status: incomplete - <reason>`: for example the search tool is unavailable, or a group could not be written.
