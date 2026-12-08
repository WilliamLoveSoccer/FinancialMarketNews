# US Source Notes - 2026-12-08

写于 2026-12-07 约 19:20 ET 之后（S5，D = 2026-12-08）。对象：`Reports/2026-12-08/US Market Report.md`。依据：草稿（S3，Status: complete）、审计（S4，Status: complete），以及我这次自己重新打开或搜索到的来源。审计已核对、这次没有重开的来源标“经审计”。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [CNBC 12/7 直播页](https://www.cnbc.com/2026/12/07/stock-market-today-live-updates.html)（两个地址版本都试了） | 收盘后的指数期货读数（审计 O3） | client_error | 没有替代来源；终稿写“没查到带时间的英文期货读数” |
| [Star-Advertiser 转载的 Reuters 收盘稿](https://www.staradvertiser.com/2026/12/07/breaking-news/wall-street-drops-as-ai-growth-worries-mount-tesla-tumbles/) | 涨跌家数比、费城半导体收盘（审计 W4） | robots 拒绝 | 保留草稿的单一来源标记 |
| [Swingfolio 12/7 收盘、12/8 早盘](https://swingfolio.com/daily/us/2026-12-07/afternoon) | 涨跌家数、SOX、期货 | client_error | 同上 |
| [ADVFN 期货稿](https://uk.advfn.com/market-news/article/27493/us-stock-futures-decline-ahead-of-fed-decision-as-nvidia-reporting-deadline-and-ai-regulation-draw-attention-dow-jones-sp-nasdaq-wall-street) | 期货读数 | client_error | 不用 |
| [Morningstar：How to Navigate the Shutdown-Affected November CPI Report](https://www.morningstar.com/economy/how-navigate-shutdown-affected-november-cpi-report) | WSJ 调查原文 | client_error | 用 fattail 的转述和 Wisevoter 对照，写明两者不一致 |
| [CNBC：Lilly retatrutide](https://www.cnbc.com/2026/12/07/eli-lilly-retatrutide-zepbound-trial.html) | 试验数据 | client_error | 改用 GuruFocus（TradingView）和 Lilly 8-K |
| 审计引用的 Fox Business、fattail、Toll 8-K 链接（第一次） | 复核审计证据 | 读取工具拒绝（链接只在审计文件里，不在可读集合内） | 用搜索重新找到同一页面后再读，第二次都读到了（fattail、Toll 8-K），Fox Business 改读 NY Fed 原文 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| 金十 10 月消费信贷 +$6.15B（预期 $14B） | 官方发布只有金十；Fed G.19 官网读到的是旧版 | [G.19 current](https://www.federalreserve.gov/releases/g19/current/) 和 PDF 都写 “Release Date: November 6, 2026”，最新月份是 9 月（年化 6.4%） | 终稿标“只有 Jin10，未经官方核实”，从增长论证里拿掉（审计 E2） |
| 金十 FedWatch “12/7 17:03 ET” 94.6% / 5.4% | 和 CME 12/4 页面数字完全相同 | [CME 12/4](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html) 标题 94.6%；[Wisevoter 12/6 23:03](https://wisevoter.com/world/us/2026/12/07/fed-decision-cpi-data-this-week) “about 95%”，没写读数时间；TokenPost 12/7 早盘 94.3%（经 watchlist） | 终稿写“约 94–95%”，英文来源在前，金十读数注明时间戳存疑（审计 W5） |
| WSJ 11 月 CPI 调查的核心中值 | 两个转述不一致 | [Wisevoter（12/7 14:36）](https://wisevoter.com/world/us/2026/12/07/november-cpi-release-december-2026)：“rise 0.2%”；[fattail（12/7 15:27 UTC）](https://fattail.ai/november-cpi-forecast-2026/) 引 Morningstar 12/4：+0.3%；Morningstar 原文打不开 | 两个都写，CPI 熊市门槛改到 0.4%（审计 W1） |
| 费城半导体 −3.96%（thelibraryestate 的 AP 转载） | 页面打不开，其他可读页面没有收盘值 | 审计也没打开；新闻摘要 09:32 只有开盘时段 “跌超 5%” | 终稿标“只有一个来源，当作参考” |
| S&P 500 涨跌家数 131 / 350（FXBrokerTrust） | 单一来源 | 审计读到的另外三个收盘稿没有，我找到的 Reuters 转载拒绝读取 | 保留单一来源标记 |
| Oracle 5 年期 CDS 12/7 约 400bp（SYZ、Tilt） | 没有观测时间或数据来源 | 草稿和审计都没确认；最后可核实的是 12/4 384.87bp（Reuters 经 The Star，经审计） | 终稿不当作已确认 |
| 金十 “1 月起民主党控制国会” | 原文只说参议院 | 审计查的金十原文（`code/data/jin10/2026-12-07.md`） | 终稿改为“参议院换成民主党多数 (Jin10)，众议院没核实” |
| 金十 “油价连跌第三天” | 没有英文来源核对 | — | 终稿删掉“连跌第三天”，只写回落 |
| Wisevoter 3 年期稿 | 来源说明写“includes information reported by TokenPost” | 和独立的 Helious 页面数字一致 | 可以用，两家并列 |
| Helious 3 年期页面 | 页面里有面向 AI 代理的推广段落 | 只取标售数字，推广内容忽略 | 只当第二来源 |
| strongbuyanalytics 12/7 “S&P futures $7,300.75, 0.00%” | 页面自称 AI 生成、不随行情刷新，05:18 更新 | 读数是占位符 | 不用 |
| Trading Economics 期货稿 | 文章本体是 2025-10-29 的旧稿，侧栏的 12/7 条目没有时间 | — | 不用 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/7 收盘 | S&P 500 7,222.54（−1.02%）、Nasdaq 23,826.04（−1.49%）、VIX 23.26（+7.34%）、TNX 50.04（5.004%）、NVDA 130.87（−5.72%）、ORCL 94.80（−2.79%）、SPLV 77.68（−0.56%）、DXY 104.68（−0.25%） | 同 | Data Snapshot 2026-12-08；Python：130.87 / 0.9428 = 138.81（12/4 收盘）、94.80 / 97.52 − 1 = −2.79% | 一致 |
| 12/4–12/7 | 本周至今 −1.02%、离熊市线 −0.48%、到牛市线 +2.55%、牛熊线 7,406.53 / 7,187.61 | 同 | Python 复算 | 一致 |
| 12/7 | 距 10/6 高点 −7.6%；16.9 倍、EPS −3% / −5% 后 17.4 / 17.8 倍；盈利收益率 5.92%，减 10 年期 0.92pp、减 real yield 3.02pp；Brent 到 $100 还差 11.2%；Brent −1.9%（91.63 → 89.89） | 同 | Python 复算 | 一致 |
| 12/7 | VIX 隐含一周 3.23%、四天 2.93%；正态模型 熊 43 / 震 37 / 牛 19，85 折后 42 / 42 / 15 | 同（终稿写 42 / 43 / 15，舍入差 1 点） | Python 复算 | 一致 |
| 12/7 | Nvidia 对指数跌幅贡献 | 不到 0.36pp | 5.72% × 6.3% = 0.36pp；× 6.1% = 0.35pp（[Trefis 11/13](https://www.trefis.com/articles/624815/nvidia-is-6-1-of-your-s-p-500-fund-what-is-your-number/2026-11-13) 标题 6.1%，页面没打开） | 一致（审计 W2） |
| FY26 Q4（12/7 发布） | Toll：diluted EPS $4.11（去年 $4.58），无 adjusted EPS；home sales revenue $3.55B（去年 $3.41B）；adjusted 毛利率 25.3%（27.1%）；净签约 $2.11B / 2,217 套（$2.53B / 2,598 套）；backlog $4.81B（$5.49B）；FY27 交付 8,500–9,500 套、均价 $1.00–1.01M；CEO “a meaningful slowdown in buyer demand as mortgage rates rapidly increased” | 同 | [Toll 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm)；[TokenPost 17:05](https://www.tokenpost.com/news/business/70720)：“GAAP earnings per share totaled $4.11”，“missing estimates by 74 cents”，盘后 −7.5%，共识交付 10,649 套 | 一致；审计 E1 成立。净签约金额 −16.6%（Python） |
| 12/7 | Lilly TRIUMPH-5：80 周、863 人，25.7% 对 20.3%，停药率 7.9% 对 3.9%，2027 Q1 前提交 FDA；9:45 −0.31% | 同 | [GuruFocus 经 TradingView](https://www.tradingview.com/news/gurufocus:4fa858275094b:0-eli-lilly-stocks-move-lower-despite-retatrutide-beating-zepbound-head-to-head/)；停药率和金十一致 | 一致（审计 O1） |
| 12/7 | Lilly 股息 +15% 到 $1.99（前 $1.73），新授权最多 $30B 回购 | 同 | [Lilly 8-K（Item 8.01）](https://www.sec.gov/Archives/edgar/data/0000059478/000005947826000127/lly-20261207.htm) | 一致，金十这条现在有官方英文来源 |
| 11 月（12/7 发布） | NY Fed：1 年 3.5%（−0.4pp）、3 年 3.2%（−0.1pp）、5 年 3.0%；失业概率 15.4%（+1.5pp，2025 年 3 月以来最高）；股价一年后更高 38.4%（−1.6pp，12 个月均值 39.1%） | 同 | [NY Fed 原文](https://www.newyorkfed.org/newsevents/news/research/2026/20261207)；[The Company Chronicle 11:40](https://thecompanychronicle.com/story/ny-fed-inflation-expectations-fall-3-5-percent-job-loss-fears-15-4-fed-hike-week-december-7-2026) | 一致（审计 O2）；新闻摘要的“5 月以来最低”两处都没有，终稿不写 |
| 12/7 | 3 年期 $58B：得标 4.819%（前次 4.627%），bid-to-cover 2.74（2.528），stop-through 0.8bp（WI 4.827%），indirect 70.2%、direct 21.9%、dealer 7.9% | 同 | [Wisevoter 14:15](https://wisevoter.com/world/us/2026/12/07/treasury-sells-58-billion-three-year-notes)；[Helious（18:04 UTC）](https://helious.io/news/auc-91282CSB8-2026-12-07/3-year-note-auction-strong) | 两家一致，金十的数现在有英文来源（审计 E2 前半） |
| 11 月 CPI 预测 | Bloomberg 核心 +0.2%（MUFG 12/7）；Continuum 核心 0.3%（0.28%）、整体 0.0%、同比 3.9% / 3.0%；Cleveland nowcast 整体 −0.06%、核心 0.21%；10 月同比没公布，9 月 3.7% / 2.6% | 同 | [fattail](https://fattail.ai/november-cpi-forecast-2026/)；[Continuum（12/5 20:03 UTC 更新）](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)；[economyfacts nowcast（12/7）](https://economyfacts.us/nowcast/inflation) | 一致（审计 W1）；草稿写的 nowcast 日期 11/25 改为 12/7 页面 |
| 12/7 | Nvidia 10-Q 是否已提交 | 没查到已提交 | 搜索没有 12/7 的新 10-Q 结果 | 维持草稿 |
| 12/7 | 指数、板块、个股、H.15、FRED、GE Vernova、Bloomberg Intelligence、Broadcom 9/2 指引、F-16 误击 | 同草稿 | 审计逐项核对（见审计“来源核对”表），本次没重开 | 经审计 |
| 其他经 watchlist 引用的条目 | FactSet、capex、云增速、CoreWeave、SoftBank、STT GDC、OpenAI、Anthropic、Nvidia 担保 | 同草稿 | 对照 watchlist 2026-12-08 | 和 watchlist 一致；原始来源这次没重开，审计也列为没核对 |

## 新来源（这次新找到并用进终稿的）

- [Toll Brothers 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm)：公司原文，确定 $4.11 是 GAAP。
- [TokenPost：Toll Brothers](https://www.tokenpost.com/news/business/70720)（12/7 17:05）：盘后 −7.5%、共识交付 10,649 套，GuruFocus 的第二来源。
- [Eli Lilly 8-K（12/7）](https://www.sec.gov/Archives/edgar/data/0000059478/000005947826000127/lly-20261207.htm)：股息和 $30B 回购。
- [GuruFocus 经 TradingView：Lilly](https://www.tradingview.com/news/gurufocus:4fa858275094b:0-eli-lilly-stocks-move-lower-despite-retatrutide-beating-zepbound-head-to-head/)：TRIUMPH-5 数据和早盘股价。
- [NY Fed SCE 原文（12/7）](https://www.newyorkfed.org/newsevents/news/research/2026/20261207)：比 Fox Business 更硬。
- [Wisevoter：3 年期标售](https://wisevoter.com/world/us/2026/12/07/treasury-sells-58-billion-three-year-notes) 和 [Helious](https://helious.io/news/auc-91282CSB8-2026-12-07/3-year-note-auction-strong)：标售结果的英文来源。
- [economyfacts nowcast](https://economyfacts.us/nowcast/inflation)：Cleveland Fed nowcast 的带日期读数。
- [Trefis（11/13）](https://www.trefis.com/articles/624815/nvidia-is-6-1-of-your-s-p-500-fund-what-is-your-number/2026-11-13)：Nvidia 权重 6.1%（只见标题）。

## 给后面步骤的提示

- 审计引用的链接常常不能直接读；先用搜索把同一页找出来，再读。
- Fed G.19 的 current 页面这次读到的是 11/6 旧版缓存；下一次可以试带日期的路径（例如 `releases/g19/20261207/`），先通过搜索找到。
- 收盘后的英文期货读数很难找：CNBC 直播页读不到，多数英文稿是开盘前写的。S6 读 Sheet 的盘中价时注意 23 小时交易的夜盘流动性。
- 金十的 FedWatch 读数这两天两次和更早的 CME 数字相同，时间戳不能直接信。
- 费城半导体收盘和涨跌家数需要一个稳定的英文来源；这两天都只有单一来源。

Status: complete
