# US Source Notes - 2026-12-11

写于 2026-12-10 约 22:40–23:59 ET（S5 重跑，D = 2026-12-11）。对象：`Reports/2026-12-11/US Market Report.md`（新版 recap 格式）。本文件替换同日 19:15–20:30 按旧草稿写的 Source Notes；旧版里核对过、本次仍然适用的结论标“沿用 19:22 版”。依据：草稿（S3，commit 97d6620，Status: complete）、审计（S4，commit 7fd89de，Status: complete，“修改后通过”）、Data Snapshot 2026-12-11 / 2026-12-10 / 2026-12-05、News Summary 2026-12-11、watchlist、Weekly Report 2026-W49、`Reports/2026-12-10/US Market Report.md`，以及我这次自己打开或搜索到的来源（标“本次核对”）。时间均为 ET，除非另注。

## 审计逐项处理

| 项 | 审计说法 | 我的核对 | 处理 |
| --- | --- | --- | --- |
| O1 30 年期拍卖 tail | 漏了 1.1bp tail | TokenPost（12/10 20:40）：5.300% vs WI 5.289%，“largest yield tail since June”，BTC 2.572、均值 2.453；Helious（18:03 UTC）：BTC 2.57（均值 2.44）、dealer 8.1%（均值 9.4）；TheStreet 实时稿同数（本次核对） | 采纳 |
| O2 卖方上调加息预测 | 引 Reuters factbox 经 watchlist | factbox（MPA、PrimeXBT 转载）发布于 12/1，是加息前的版本：MS 3 月一次、Barclays 和 UBS 1 月一次、HSBC 不动（本次核对）。加息后的改动（MS 1 月 + 4 月；Barclays、UBS、HSBC 加 3 月）只在 Jin10 | 部分采纳：正文写“改之前”（英文）和“改之后”，后者在 Sources 标 Jin10 |
| O3 霍尔木兹声明 | 地缘一节漏了 | 搜索四篇英文页（Annahar 3/27、Marine Insight 8/7、Nation Thailand 和 Khaleej Times 8/24）都不是这条声明（本次核对） | 部分采纳：写进正文，Sources 标 Jin10，并写明 Brent 没反应 |
| W1 盘中读数只来自 Jin10 | 删数字或换英文来源 | StockTitan（12/10 18:04 更新）SPY：开盘 −0.94%，一度高于前收，11:03 −1.74%，13:02 −2.45%，15:02 −2.61%，收 −2.93%；Reuters 收盘稿：Nebius −9.9%、CoreWeave −6.4%（本次核对） | 采纳：换成 StockTitan（SPY）和 Reuters；IREN 删去 |
| W2 2 年期 | 应为约 4.75%、−4bp | 我没能重开 Longbridge 和 TheStreet 收盘页（搜索没返回）；Babypips 只写“held near 4.78%”；FINA 引 Investing.com 的 4.816% 是 CPI 后盘中（本次核对）。审计两家读数一致 | 采纳，标“经审计” |
| W3 估值两端口径不同 | 周三也用媒体收盘 | 周三媒体收盘：Babypips 隐含 4.96%，Reuters 4.907% + 2.1bp = 4.928%。7,258.07 / 427.70 = 5.893%，差值 0.93–0.96；今天 6.070% − 4.907%/4.92% = 1.15–1.16（Python 复算） | 采纳 |
| W4 Costco | “大多”和 8-K 不一致；共识无来源 | StockAnalysis：“used part of the tariff refunds”；Investing.com（ng）：“plans to reinvest most of those refunds”；FX Leaders：“partial reinvestment”。营收共识 $74.54B（Investing）、$74.98B（Benzinga Pro）、$75.02B（StockAnalysis）；EPS 共识 $4.92–4.94（本次核对） | 采纳：两种说法并列，共识写区间 |
| W5 Nvidia 内控“刚承认” | 12/4 延期时已披露 | StockAnalysis、247wallst（12/5）、Crypto Briefing 等标题：延期 10-Q 并披露 material weakness（本次核对标题） | 采纳；Reuters 收盘稿把 10-Q 里“伙伴融资、土地、电力困难”列为当天抛售原因之一，正文保留这一点 |
| W6 板块有第二来源 | TheStreet 板块指数 | Reuters 收盘稿：Materials −3.9%、Industrials −3.6%、Staples 和 Energy −1.6%、IT −3.8%（本次核对） | 采纳：改用 Reuters 板块指数 |
| W7 Fed 当第二原因 | 当天定价在变温和 | Reuters（12/11 亚洲时段）：1 月加息概率 76%（CME FedWatch）；收盘 2 年期、10 年期都降 | 采纳为“放大因素” |
| W8 多出一节 | 新版结构只要三部分 | Instructions 第 13 行 | 采纳：删去，PPI、Oracle、Micron、Anthropic 解禁、FactSet 分别移入 4、1b、1a |
| W9 1b 缺依据 | 规则 | Instructions 第 19 行 | 采纳 |

## 失败的来源（读不到）

本次抓取工具只接受出现在本次搜索结果里的链接；草稿和审计给的直链，先不经搜索直接抓的全部被拒（PROVENANCE_REQUIRED）。

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [RTTNews 拍卖稿](https://www.rttnews.com/3722336/thirty-year-bond-auction-attracts-above-average-demand.aspx)、[Longbridge 收盘稿](https://longbridge.com/en/news/308399915) | 拍卖、2 年期收盘 | 被拒；搜索没返回 | 拍卖改用 TokenPost、Helious；2 年期标“经审计” |
| [RH 股东信（SEC）](https://www.sec.gov/Archives/edgar/data/0001528849/000110465926136259/rh-ex99d2.htm)、[Benzinga：RH](https://www.benzinga.com/markets/earnings/26/12/64062722/rh-stock-falls-further-after-q3-results-slashed-guidance-disappoint) | RH 数字和“按房市不会复苏做计划”的原话 | 被拒 | 数字改用 AP 经 Yahoo 和 Wisevoter；“不会复苏”那句删去，改用 Wisevoter 引的房贷利率原话 |
| [Costco 8-K](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000181/costex9918-k121026.htm)、[Investing.com Costco（com 版）](https://www.investing.com/news/company-news/costco-q1-fy2027-slides-sales-surge-127-eps-beats-on-tax-gains-93CH-5080698) | 退款用途原文 | 被拒 | 改读 ng.investing.com 版和 StockAnalysis；8-K 原文沿用审计读数 |
| [Investing.com：RH shares sink 11%](https://www.investing.com/news/earnings/rh-shares-sink-11-on-earnings-miss-and-weak-adjusted-ebitda-guidance-5080440) | RH 盘后 | client error | 不用 |
| [Zacks：Costco 关税退款](https://www.zacks.com/stock/news/2996925/how-tariff-refunds-could-shape-costco-s-earnings-in-fiscal-2027) | 退款用途 | 只返回 robots 标签 | 不用 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| Portfolio Terminal 的 10 年期“4.929%，−0.8bp” | 和 Sheet 的 TNX 13:59 读数完全相同，很可能抄的是同一个盘中报价 | Reuters 4.907%（−2.1bp）、Babypips 4.92%（−4.0bp）、AP 4.92%（本次核对） | 不用 |
| Portfolio Terminal 板块（Tech −4.15%） | ETF 口径，和 Reuters 板块指数 −3.8% 不同 | 本次核对 | 正文用 Reuters |
| Portfolio Terminal 五大股票点数 | 按 10/31 VOO 权重估算，不是官方归因 | 页面自己写明（本次核对） | 正文写“第三方估算”；我方加总 74.4 点，占 211.5 点的 35% |
| Babypips“S&P 500 −3.3%” | 和收盘 −2.91% 不符 | Reuters、AP、Snapshot 都是 −2.91% | Babypips 只用它的利率、汇率、金价 |
| Yahoo 页面顶栏行情（NVDA −6.20%、NBIS −12.42%、CRWV −9.18%，金、Bitcoin、原油） | 没有时间戳，和正文收盘数不符 | 本次核对 | 不用 |
| RH 盘后跌幅 | Wisevoter −9.69%（到 $75.22），GuruFocus −12.68%，都没写读数时间 | 本次核对 | 正文写“约 10%–13%” |
| 30 年期上次 bid-to-cover | TokenPost 2.401，TheStreet 和 FINA 2.36 | 本次核对 | 正文只写本次 2.57 和均值 |
| FINA 引的 2 年期 4.816%、10 年期 4.96% | 是 CPI 后的盘中值，不是收盘 | 本次核对 | 不用 |
| Helious 页面 | 结尾有写给 AI 智能体的推广文字 | 本次核对 | 只用拍卖数字，并有 TokenPost、TheStreet 交叉核对 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/10 收盘 | S&P 500 7,046.57（−2.91%，−211.50）、Dow 49,148.59（−3.13%）、Nasdaq 23,334.34（−3.03%）、IWM、VIX 26.23、NVDA 125.57（−5.46%）、ORCL −2.60%、SPLV 75.48、SOXQ −4.68%、GLD −4.13%、DXY 105.70 | 同 | Data Snapshot 逐项比对；[Reuters 经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/wall-st-futures-slip-nvidia-121628923.html)：“lost 211.50 points, or 2.91%, to close at 7,046.57”（本次核对） | 一致 |
| 12/10 | 板块、NYSE 4.9 比 1、Nasdaq 956 / 3,974、Adobe 约 −2%、Ciena −11.6%、Broadcom +2%、Nebius −9.9%、CoreWeave −6.4%、Caterpillar −7.8%、tax-loss selling、Nscale 和 Nvidia 10-Q 作为原因 | 同 | Reuters 收盘稿（13:45 PST）；StockTitan：ADBE −1.96%、CIEN −11.61%、AVGO +1.99%（本次核对） | 一致 |
| 12/10 | SPY 盘中路径 | 同 | [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-10-2026)（本次核对） | 一致；是 ETF 不是指数，正文已写明 |
| 12/10 | 10 年期 4.907%（−2.1bp）、Nikkei 和 KOSPI 约 −3%、台股近 −4%、Nasdaq 期货 −0.6%、1 月加息 76%、2027 年约 48bp、yen 161.49 | 同 | [Reuters 全球市场稿经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/stocks-slide-ai-financing-worries-013122665.html)（17:31 PST）（本次核对） | 一致 |
| 12/10 | 10 年期 4.92%（−4.0bp，前收 4.96%）、盘中 4.99%、金 $3,694（−3.41%）、USD/JPY 161.71 | 同 | [Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)（22:47 UTC）（本次核对） | 一致 |
| 12/10 | 30 年期拍卖 | 同 | TokenPost、Helious、TheStreet 实时稿、FINA（本次核对） | 一致（上次 BTC 有分歧，见上） |
| 12/10 | RH：营收 $909.1M（Zacks 预期 $932.4M）、调整后每股亏 $0.16（预期赚 $0.67 / $0.66）、Q4 指引 $901.61M–918.46M（预期 $978.47M）、正常时段 −7.34%、房贷利率原话 | 同（指引写成 $902M–918M；草稿的 $919M 上限有误） | [AP 经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/rh-fiscal-q3-earnings-snapshot-213015637.html)、[Wisevoter](https://wisevoter.com/world/us/2026/12/11/rh-misses-q3-estimates-lowers-outlook)（本次核对） | 一致 |
| 12/10 | Costco：营收 $75.77B、net sales $74.36B、EPS $5.66、一次性 $0.73（含关税退款 $0.26）、扣除后 $4.93、同店不含汽油和汇率 +7.7%、客流 +4.5%、盘后 +0.2% 到 +0.89% | 同 | [StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)、[Benzinga](https://www.benzinga.com/markets/earnings/26/12/64062205/costco-posts-q1-double-beat-as-comparable-sales-jump-11)、[Investing.com（ng）](https://ng.investing.com/news/stock-market-news/costco-q1-fy2027-slides-sales-surge-127-eps-beats-on-tax-gains-93CH-2855700)、[FX Leaders](https://www.fxleaders.com/news/2026/12/10/cost-stock-rebounds-as-costco-revenue-and-earnings-beat-forecasts/)（本次核对） | 一致 |
| 12/4–12/10 | 本周 S&P −3.43%、Nasdaq −3.52%、距高点 −9.88%、到 −10% 还差 0.135%、NVDA 本周 −9.54%、SPLV −3.38%；16.48 倍、16.65、17.50；盈利收益率 6.07%；VIX 一天 1.65%、一周 3.64%；Brent 到 $100 +10.9%；五大股票 74.4 点占 35% | 同 | Python 复算（Snapshot 2026-12-05、2026-12-10、2026-12-11；12/3 收盘 7,405.98 和 10/6 高点 7,818.93 来自 W49 周报和 12/10 终稿） | 一致 |
| 11 月 CPI、FactSet 12/4、FRED high yield、NAR、TSMC 6-K、DXY | 见终稿 | 同 | 本次审计逐项核对；TradingEconomics 12/10 侧栏也写核心 +0.2% / 2.9%、整体 −0.1% / 3.7%（本次核对） | 一致 |
| Nscale 合同、$69B vs $30B、2 月期限、Blue Owl、Nvidia $32B、Anthropic 解禁、Oracle CDS 384.87bp、Ciena、Fed 资本新规 | 见终稿 | 同 | 沿用 19:22 版和 12/10 19:01 审计 | 一致 |

## 新来源（这次新找到并用进终稿的）

- [Reuters 美股收盘稿经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/wall-st-futures-slip-nvidia-121628923.html)：板块指数、涨跌家数、个股收盘，比 AP 更全。
- [Reuters 全球市场稿经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/stocks-slide-ai-financing-worries-013122665.html)：10 年期、FedWatch 概率、亚洲开盘。
- [StockTitan 实时稿](https://www.stocktitan.net/articles/stock-market-today-live-december-10-2026)：英文的盘中路径（SPY），可以替代 Jin10 的盘中指数读数。
- [TokenPost](https://www.tokenpost.com/news/investing/72879)、[Helious](https://helious.io/news/auc-912810UY2-2026-12-10/30-year-bond-auction-in-line)：国债拍卖的 tail、认购倍数和分配。
- [Wisevoter](https://wisevoter.com/world/us/2026/12/11/rh-misses-q3-estimates-lowers-outlook)、[AP 经 Yahoo：RH](https://finance.yahoo.com/markets/stocks/articles/rh-fiscal-q3-earnings-snapshot-213015637.html)：RH 结果和共识。
- [Benzinga：Costco](https://www.benzinga.com/markets/earnings/26/12/64062205/costco-posts-q1-double-beat-as-comparable-sales-jump-11)：Costco 共识（Benzinga Pro）。

## 给后面步骤的提示

- **抓取方法：** 抓取工具只读出现在本次搜索结果里的链接。先搜标题再抓。
- **10 年期（S6 / S7）：** Sheet 的 TNX 和 Portfolio Terminal 都是 13:59 的 4.929%，不是收盘。12/10 收盘约 4.91%–4.92%；12/11 的 H.15 出来后用官方值核对。
- **1 月加息概率：** Jin10 17:02 为 71.2%，Reuters 12/11 亚洲时段为 76%；两者时间不同。S6 要用就重新读 CME FedWatch 并写时间。
- **卖方预测：** 加息后的 Reuters factbox 新版还没找到英文原文；找到后替换 Jin10。
- **Oracle CDS：** 只用带日期的 Markit 读数；最近确定值 384.87bp（12/4）。12/14 财报前后找新值。
- **利益冲突：** Nscale 合同、Broadcom 担保、Anthropic 解禁都直接涉及 Anthropic，相关段落继续写利益声明。

Status: complete
