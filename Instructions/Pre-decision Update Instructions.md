# Pre-decision Update — Instructions

Claude Sonnet runs this at 8:50am ET every day, before the Position Decision (9:20am). One run, one main agent, covers all active markets one at a time. **Paused:** Canada and Gold are paused since 2026-12-07, so only the US is covered now; do not write or read any Canada or Gold file. Their steps below stay for re-enabling.

Output, one file per market: `Drafts/[D]/[Market]/[Market] Pre-decision Update.md` (for example `Drafts/[D]/US/US Pre-decision Update.md`). D is the day of the decision, which is the day you run on.

## Task

Say what changed since the news summary ran: overnight and weekend news, 8:30 releases against consensus and prior, and current prices. Report changes only and give no view. The Position Decision reads this file.

- **News: Jin10 only.** Read the Jin10 files in this repo, `code/data/jin10/YYYY-MM-DD.md` (times are ET). Do not search the web, do not open web pages and do not use any other news source. If Jin10 does not show something, it is not in the update. Never call the Jin10 connector tools.
- **Window.** It starts where `Drafts/[D]/News Summary.md` ended (its Window line) and ends now. Read the D-1 file from that time on and the whole D file. The collector refreshes the files every 30 minutes, so the newest items may be up to 30 minutes old; say the time of the latest item used. If the news summary is missing or incomplete, say so and start the window at the evening close of the day before D (6pm ET), reading the Jin10 files from there.
- **Releases.** For each release out at 8:30 or earlier today, give the figure against consensus and prior as Jin10 states them. For releases still to come today, list the time. Releases due after 9:20 (for example the 10:00 releases) are listed as pending, because the decision does not see them.
- **Prices.** Read the Google Sheet yourself through its connector, following `Instructions/Getting Market Data Instructions.md` (Sheet-tracked data section). Give each price relevant to the market with its tradetime, labelled 盘中 (intraday), never as a close. A row whose tradetime date is not today is shown as stale with its date, never as today's price. USD/CAD has no tradetime: write the time you read it. Never edit the sheet.
- **Market closed.** If the market is closed today, say so in one line and report only the news and prices that still matter.

Write in Chinese, with market terms, tickers and company names in English. Same claim rules as the News Summary Instructions: one bullet per news item, no combining, no source link on a bullet; one Source line names Jin10. Write each fact as Jin10 states it; mark your own conversions (for example Beijing time to ET) as 我方.

## Format

```
# [Market] Pre-decision Update - [D]

写于 [date, time] ET。只报告变化，不给观点。

## 范围和来源
- News Summary: read or missing, its window end
- Jin10 window used and the time of the latest item
- Price source and the time the sheet was read

## 现价（盘中）
table: name, price, tradetime, change %, note

## 新闻和数据
- ...

## 今天还会发布
- time ET, release, consensus and prior

Status: complete
```

- Write each heading even if empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something required could not be done, for example the Sheet could not be read or the Jin10 file for D is missing.

## Run

1. Pull the repo. Work out the date you are running on (ET) yourself, unless the prompt gives a date; that is D. Skip a market whose update for D already ends with `Status: complete`.
2. Do the active markets in the order US, Canada, Gold.
3. After each market, check that its file ends with a status line, then commit and push only that file (pull with rebase and push once more if rejected), so a later failure never loses finished work.
4. If a market fails, write its file as the title and `Status: incomplete - <reason>` and go on to the next.
5. End with one line per market and its status line.
