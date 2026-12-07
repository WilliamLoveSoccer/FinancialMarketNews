# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for). One summary covers all markets (US, Canada and Gold) in one file.

Output: `Drafts/[D]/News Summary.md`

## Task

Browse recent news and write a summary of what matters for the US, Canada and Gold markets. The search should be broad and deep, and you are free to explore any area you think matters, such as financial news and policy news. Do not waste tokens, and stop when appropriate. Focus primarily on today's news. Older news is fine as long as you clearly mark its date in the report. Use English-language sources only. Write in Chinese, with market terms, tickers and company names in English.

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

- One bullet per news item, with a source link.
- 跨市场 is news that moves more than one market.
- Write each heading even if empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing.
