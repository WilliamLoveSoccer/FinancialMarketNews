# News Summary — Instructions

Claude Sonnet runs this at 11:07pm ET every day, the evening before D (the date of the Position Decision the summary is for). One summary covers all markets (US, Canada and Gold) in one file.

Output: `Drafts/[D]/News Summary.md`

## Task

Browse recent news and write a summary of what matters for the US, Canada and Gold markets. The search should be broad and deep, and you are free to explore any area you think matters, such as financial news, policy news, etc. Do not waste tokens, and stop when appropriate. Focus primarily on today's news. Older news is fine as long as you clearly mark its date in the report. Use English-language sources only. Search blind: do not read past reports, audits, earlier summaries or any other file in this repo to decide what to search for; find the news from scratch on the web. Write in Chinese, with market terms, tickers and company names in English.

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

- One bullet per news item, with a source link. Never combine several items in one bullet.
- Bad bullet (several items jumbled in one bullet; write each as its own bullet instead):

    ```
    - 加息预期(2026-12-06 08:12 ET，引 CME FedWatch 周五读数): 12/9 加息 25bp 的概率约 92% 到 97%，加息 50bp 的概率从约 14% 降到约 7%。本周日程: 12/9(周三)14:00 ET Fed 决议，14:30 新闻发布会并公布新经济预测；Broadcom 12/9 收盘后公布财报(指引营收约 $348 亿)；Nvidia 称 10-Q 在 12/9 前提交；12/10(周四)08:30 ET 11 月 CPI；Oracle 12/14 公布财报(文章所述，未经公司官方页面核实)。12/7(周一)只有 consumer credit。[financefeeds](https://financefeeds.com/dow-jones-50760-sunday-futures-reopen-into-fed-hike-week-bull-51257-bear-50183/)
    ```

- Good bullet (illustrative only, not real news):

    ```
    - 美国 11 月 CPI 同比 3.1%，高于预期的 2.9%，核心 CPI 环比 0.3%；交易员下调 12 月降息预期。[Reuters](https://www.reuters.com/...)
    ```

    One item per bullet, kept short (one or two sentences), with the key numbers and units as the source gives them and a link to the specific article. Mark the date if the item is not from today.
- 跨市场 is news that moves more than one market.
- Write each heading even if empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing.
