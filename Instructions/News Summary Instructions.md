# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for). One summary covers the active markets in one file. **Paused:** Canada and Gold are paused since 2026-12-07, so only the US is covered now; see the Paused notes below.

Output: `Drafts/[D]/News Summary.md`

## Task

Summarize today's news from the Jin10 file for the day you run, `code/data/jin10/YYYY-MM-DD.md` (the date is the day you run, in ET). Pull the repo first, because the file is updated every 30 minutes. Read the whole file, then write a summary of what matters for the US market (Paused: not Canada, not Gold). Do not search the web and do not use other news sources. Skip items that have no clear link to the US market. News about other markets belongs only if it moves US stocks, rates or the dollar. Write in Chinese, with market terms, tickers and company names in English.

When done, commit the file and push. If the push is rejected, pull with rebase and push once more.

## Format

```
# News Summary - [D]

Window: [time of the earliest item used] to [time of the latest item used] ET

Source: Jin10 (all items)

## 美股
- ...
## 加股 (paused: leave this heading out)
- ...
## 黄金 (paused: leave this heading out)
- ...
## 跨市场 (paused: leave this heading out)
- ...

Status: complete
```

- One bullet per news item. Never combine several items in one bullet. Do not attach a source link to any bullet; the Source line covers all items.
- 跨市场 is news that moves more than one market. Paused while only one market is active; US-relevant news from other markets goes under 美股.
- Write each active heading even if empty ("无"). Re-enabling Canada or Gold, and 跨市场 with them, means restoring their headings.
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing, for example the Jin10 file for the day is missing.
