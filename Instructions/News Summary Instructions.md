# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for). One summary covers all markets (US, Canada and Gold) in one file.

Output: `Drafts/[D]/News Summary.md`

## Task

Browse today's financial news and write a summary of what matters for the US, Canada and Gold markets. Use English-language sources only. Write in Chinese, with market terms, tickers and company names in English.

When done, commit the file and push. If the push is rejected, pull with rebase and push once more.

## Format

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

Status: complete
```

- One bullet per news item and a source link.
- 加股 includes PREF holdings. 跨市场 is news that moves more than one market.
- Write each heading even if empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing.
