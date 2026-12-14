# US Source Notes - 2026-12-14

写于 2026-12-13 约 19:15–20:15 ET（终稿 run，D = 2026-12-14）。对象：`Reports/2026-12-14/US Market Report.md`。

依据：S3 草稿 `Drafts/2026-12-14/US/US Market Report - Draft.md`（commit d79f001，Status: complete，写于系统 18:55 ET 改版之前）、Data Snapshot 2026-12-14、News Summary 2026-12-14、repo 金十文件 `code/data/jin10/2026-12-13.md`（读到 18:50 ET）、`Reports/2026-12-13/US Market Report.md`，以及本次自己搜索并打开的来源（标“本次核对”）。按新版 `Instructions/US Market Recap Instructions.md` 自查。时间均为 ET，除非另注。

## 自查一：数字核对（对快照或来源）

| 数字 | 报告写法 | 核对 | 结果 |
| --- | --- | --- | --- |
| S&P 500 | 7,066.17，+0.28%，本周 −3.16% | 快照 7066.17 / 0.28；7066.17 ÷ 7297.07 − 1 = −3.16% | 一致 |
| Nasdaq、Dow、IWM、VIX、DXY、GLD、NVDA、ORCL、SOXQ | 见市场总结 | 快照逐行 | 一致 |
| VIX 周四 26.23 | 由 −11.36% 反推 | 23.25 ÷ (1 − 0.1136) = 26.23 | 一致 |
| 10 年期 4.88%，当天 −5bp | TNX 48.83（−0.93%） | 48.83 ÷ 0.9907 = 49.29 → −4.6bp；周四 4.93% 另见 FinancialMarkets.com | 一致（取整） |
| correction 线 | 约 7,037，差 29 点，−9.63% | 7,818.93 × 0.9 = 7,037.04；7,066.17 ÷ 7,818.93 − 1 = −9.63% | 一致 |
| +0.5% 后离线约 0.9% | 7,066.17 × 1.005 = 7,101.5；÷ 7,037.04 − 1 = 0.92% | | 一致 |
| VIX 对应一天约 1.46% | 23.25 ÷ √252 = 1.465% | | 一致 |
| forward P/E 换算 16.65 | 16.6 × 7,066.17 ÷ 7,046.57 = 16.65 | | 一致 |
| 盈利收益率差 1.1 / 3.2；一周前 0.8 / 2.9 | 1 ÷ 16.65 = 6.01%；−4.88 = 1.13；−2.79 = 3.22。一周前：17.5 × (1 − 0.0147) = 17.24 → 5.80%；−5.01 = 0.79；−2.90 = 2.90 | | 一致 |
| breakeven 2.13 → 2.09；本周 2.11 → 2.09 | 4.93 − 2.80；4.88 − 2.79；5.01 − 2.90 | | 一致 |
| backlog 占比 45% / 24% / 36% | 300 ÷ 664；138 ÷ 578；200 ÷ 561 | | 一致 |
| CY2027 EPS 约 $427.0 | 427.70 × 1.163 ÷ 1.165 = 426.97 | | 一致 |

## 自查二：关键说法对原始来源（本次核对，7 项）

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 期货 S&P +0.5%、Dow +156 点（+0.3%）；上周 Dow −3.5%、S&P −3.2%、Nasdaq −2.5%、Nvidia 跌超 8% | [KhanList 转 CNBC live blog](https://khanlist.com/story/stock-futures-rise-following-a-losing-week-for-traders-live-17c4b7a1)，发布 2026-12-13 23:10:49Z（18:10 ET）：“Dow Jones Industrial Average futures climbed 156 points, or 0.3%”，S&P 500 “advanced 0.5%”；还写 Oracle “Monday after the bell”、PPI 周二 8:30、Micron 周四 | 一致。草稿写约 18:06 ET，改为约 18:10 |
| 2 | CENTCOM 否认伊朗五艘油轮触雷 | [Middle East Eye](https://www.middleeasteye.net/live-blog/live-blog-update/us-centcom-refutes-irgc-claims-five-tankers-hit-naval-mines-hormuz-today)，12/13 20:25 GMT：CENTCOM “NO ships have ever hit sea mines while transiting internationally recognized traffic lanes in the Strait of Hormuz”，称伊方说法 “FALSE”；[The Company Chronicle](https://thecompanychronicle.com/story/us-says-iran-five-tanker-mine-claim-false-centcom-december-13-2026)，17:37 ET：伊朗从三艘改口到五艘，否认“specific to the internationally recognized lanes”，JMIC 称未证实 | 一致。补了“否认只针对公认航道”。草稿引的 MLQ（AI 生成页）换成这两家 |
| 3 | 芯片抵押债 $232B、约一半在 10 月后；Broadcom 结构；Fitch、KBRA；J.P. Morgan 2031 年四倍 | [Wisevoter](https://wisevoter.com/world/2026/12/13/ai-chip-backed-borrowing-passes-200bn)（12/13 18:41 ET）：“roughly half of it arrived since October”，“$63bn Broadcom-linked structure”，Broadcom “residual value support equal to the first-lien portion”，Fitch “materially alter the credit risk”；[Let's Data Science](https://letsdatascience.com/news/chip-backed-ai-debt-deals-pass-200bn-ft-calculates-98eb2e5d)（12/13 23:22 UTC）：$232B、Broadcom “has helped raise $98 billion”、SpaceX $44B、Meta 在研究、KBRA 循环融资、J.P. Morgan 四倍 | 一致。草稿写 Moody’s 也提了风险，本次读到的两篇只有 Fitch 和 KBRA，删去 Moody’s。草稿引的 Startup Fortune、FourWeekMBA 原页本次打不开，换成这两家 |
| 4 | Trump 说 Fed “absolutely killing the market”、利率应低得多、选举对股市很负面 | [Daily Letter](https://dailyletter.us/story/trump-says-fed-is-killing-market-and-interest-rates-should-be-much-lower)（12/12 18:49 UTC）：12/12 周六在南草坪对记者，“is absolutely killing the market”、“should be much lower”、“the November election had a very negative impact on stocks”（出版方摘要，正文付费） | 基本一致。草稿写“killing the stock market”和“中期选举”，改成摘要用词；Washington Examiner 原页本次打不开 |
| 5 | high yield 利差 3.76%（12/10）、3.65%（12/9）、3.55%（12/4），下次发布 12/14 | [FRED](https://fred.stlouisfed.org/graph?graph_id=1255293)：最新 2026-12-10 3.76，更新于 12/11 8:09 CST，下次发布 12/14；12/9 3.65、12/8 3.60、12/4 3.55 | 一致 |
| 6 | 周五 Brent $84.77（−6.0%，8 月以来最低）、WTI $77.20，本周 −7.5% / −7.2% | [FinanceFeeds](https://financefeeds.com/oil-price-today-brent-84-77-sunday-futures-reopen-lowest-settle-since-august-bull-90-bear-79/)（12/13）：“$84.77 a barrel on Friday 11 December, down 6.0 percent”，WTI $77.20；The Company Chronicle（同上）：本周 −7.5% 和 −7.2% | 一致；补了 WTI 周跌幅 |
| 7 | 周五原因中“10 年期 4.93% → 4.88%”；Oracle 上次收入增长指引 30–34%、RPO $664B | [FinancialMarkets.com](https://www.financialmarkets.com/article/financial-market-news-sunday-outlook-ad2f)（12/13 07:00 ET）：10 年期“ended Thursday at 4.93%”，Oracle 指引 30–34%、backlog $664B；另写周二 Bowman 10:00 作证 | 一致 |

当天原因靠的三样（期货小涨、油价没涨、坏消息没被证实）分别由第 1、2、6 项和金十的 WTI 开盘支持。WTI 开盘只有金十，Brent 开盘没查到，所以报告里写了“我对原因没有把握”。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [CNBC live blog](https://www.cnbc.com/2026/12/13/stock-market-today-live-updates.html) | 期货原页、最新时点 | client error | 用 KhanList 转载 |
| [The Company Chronicle 周末稿](https://thecompanychronicle.com/story/weekend-brief-december-13-2026)、[期货周前瞻](https://thecompanychronicle.com/story/week-ahead-for-futures-traders-december-13-2026) | 日历、correction 线 | client error | correction 线用自己的算术 |
| FRED 的 `.txt` 数据页（DGS10、DGS2、DFII10、T10YIE） | 收益率、real yield | 抓取工具拒绝（不在搜索结果里） | 沿用 H.15、TIPSYield、StockMarketWatch |
| Washington Examiner、MLQ、Startup Fortune、Axios、Motley Fool（草稿引的原页） | 核对 | 抓取工具拒绝 | Trump、CENTCOM、芯片债换成本次读到的来源；Axios 和 Motley Fool 沿用草稿读数 |
| Ratednews（Trump） | 原话 | client error | 用 Daily Letter 摘要 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| [FXLeaders](https://fxleaders.com/news/2026/12/13/brent-and-wti-crude-oil-price-extend-decline-on-iraqs-record-supply-and-middle-east-de-escalation-hopes)（12/13 23:10 UTC） | 写 WTI “below $76”、Brent “toward $84”、都跌超 5%；和金十 18:02 的 WTI $77.01 对不上 | 页面被截断，价格来自抓取工具对后半部分的摘要；“跌超 5%”更像周五的跌幅 | 不用 |
| FinanceFeeds 网址 “brent-crude-oil-price-95-84-sunday...” | 网址写 $95.84，正文是 $84.77 | 本次核对：正文标题 “Oil Price Today: Brent $84.77, Lowest Settle Since August” | 只用正文 |
| Eisenkot “no urgent need to strike Iran” | 只有 FinanceFeeds 一句转述 | [Gulf News](https://gulfnews.com/world/mena/eisenkot-says-no-immediate-threat-from-iran-requiring-military-action-1.500758121) 的原话是 11/23 的（当时他还没当总理） | 正文只当背景，写明是转述 |
| Broadcom 那笔 $63B 还是 $98B | Wisevoter $63B（Bloomberg 称其中银行融资约 $42B）；Let's Data Science 和金十 $98B | 口径不同 | 正文写两笔合计 |
| CoreWeave CDS 约 1,240bp | 独立分析师 Luke Lango 的说法，没有观测日 | Let's Data Science | 写明是估计 |
| Williams 讲话日期 | 金十记周三；FinancialMarkets.com 的日程看起来是周二 | 两边都只读到日程 | 正文两说并列 |
| [Peter Lewis Substack](https://peterlewismoneytalk.substack.com/p/peters-asian-business-and-finance-87e) | 页面截断；油价是周五结算，没有周日开盘 | 本次核对 | 不用；它给的 Nikkei 预计开盘 +1.7% 没进报告 |

## 旧事件，没有采用

- [Gulf News CENTCOM 稿](https://gulfnews.com/world/mena/us-iran-tensions-centcom-rejects-iranian-military-commanders-claims-over-naval-operations-1.500763812)：11/28。
- [Maritime Executive CENTCOM 稿](https://maritime-executive.com/article/centcom-says-iran-attempts-to-intimidate-shipping-with-false-reports)：8/31。
- [Business Recorder 油价](https://www.brecorder.com/news/40453113/oil-prices-higher)：12/10 盘中（Brent $89.94）。

## 新来源（本次首次使用）

Middle East Eye 直播页、The Company Chronicle CENTCOM 稿、Wisevoter、Let's Data Science、Daily Letter、FRED graph 1255293、FinanceFeeds 油价稿、FinancialMarkets.com Sunday Outlook、KhanList。

## 只来自金十（repo 内，已逐条核对链接存在于 `code/data/jin10/`）

WTI $77.01 和黄金 $3,733 开盘（18:02、18:01）；Nasdaq futures +0.45%（18:00）；CME FedWatch 82.7%（17:06）；Trump 今晚见沙特国防大臣（18:44）；墨西哥总统表态（18:29）；日本 Q4 短观大型制造业 27、预期 26、前值 24（18:50）；本周日历（17:08）；越南关税、美加分歧、Azure 故障（周日）；ANT 评级日期（12/11）；NY Fed 购买计划（12/12）。日本短观没找到英文来源。

## 和草稿的主要差别

- 改版后不再读 watchlist：去掉了“watchlist 警戒线”的说法，阈值改写成报告自己的“我错了 / 升级”信号。
- 删去草稿里引的 12/13 Outlook 的油价预测（recap 不读 Outlook）。
- 新增：Eisenkot 背景、Trump 今晚见沙特国防大臣、墨西哥表态、日本短观、本周 Fed 官员讲话、WTI 周跌幅、Oracle 收入指引。
- 改正：期货时点 18:10；芯片债风险机构删去 Moody’s；Trump 原话按来源用词。

Status: complete
