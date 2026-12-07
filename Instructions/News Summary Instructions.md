# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for). One summary covers all markets (US, Canada and Gold) in one file.

Output: `Drafts/[D]/News Summary.md`

## Task

Summarize today's news from the Jin10 file for the day you run, `code/data/jin10/YYYY-MM-DD.md` (the date is the day you run, in ET). Pull the repo first, because the file is updated every 30 minutes. Read the whole file, then write a summary of what matters for the US, Canada and Gold markets. Do not search the web and do not use other news sources. Skip items that have no clear link to these three markets. Write in Chinese, with market terms, tickers and company names in English.

When done, commit the file and push. If the push is rejected, pull with rebase and push once more.

## Format

```
# News Summary - [D]

Window: [time of the earliest item used] to [time of the latest item used] ET

Source: Jin10 (all items)

## 美股
- ...
## 加股
- ...
## 黄金
- ...
## 跨市场
- ...

Status: complete
```

- One bullet per news item. Never combine several items in one bullet. Do not attach a source link to any bullet; the Source line covers all items.
- 跨市场 is news that moves more than one market.
- Write each heading even if empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing, for example the Jin10 file for the day is missing.
