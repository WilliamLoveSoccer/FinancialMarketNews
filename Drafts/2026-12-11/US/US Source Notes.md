# US Source Notes - 2026-12-11

写于 2026-12-10 约 19:15–20:30 ET（S5，D = 2026-12-11）。对象：`Reports/2026-12-11/US Market Report.md`。依据：草稿（S3，Status: complete）、审计（S4，commit cb5d16c，Status: complete，“修改后通过”）、Data Snapshot 2026-12-11、2026-12-10、2026-12-05、Weekly Report 2026-W49，以及我这次自己打开或搜索到的来源（标“本次核对”）。审计已核对、我没能重开的来源标“经审计”。时间均为 ET，除非另注。

## 失败的来源（读不到）

本次抓取工具只接受出现在搜索结果里的链接；草稿和审计给的直链，先不经搜索直接抓的全部被拒（PROVENANCE_REQUIRED）。经搜索重新出现的链接后来能读。

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [TheStreet 收盘稿](https://pro.thestreet.com/market-commentary/no-fed-put-and-no-relief-from-cpi-sink-stocks-as-ai-worries-mount) | 10 年期 4.911% / −5.2bp、2 年期 4.757%、29 / 474、板块、核心 0.245%、范围最广、gold −1.5% | 被拒；搜索没返回这一页 | 数字标“经审计”；10 年期改写成和 AP 并列的区间 |
| [Telegraph 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/british-tech-start-halts-construction-144356045.html)、[DCD](https://www.datacenterdynamics.com/en/news/nscale-and-anyscale-end-acquisition-talks-construction-paused-at-anthropic-monarch-campus/) | $32.5B、2 月期限 | 被拒；搜索没返回 | 用 Reuters、Forbes、Cryptonomist 核对口径；2 月期限标“经审计” |
| [Yahoo：Nscale ramp-down](https://finance.yahoo.com/technology/article/nscale-begins-managed-ramp-down-at-data-center-anthropic-promised-45b-toward-160310846.html) | S-1 $103B / $2.6B | 被拒；审计也打不开 | 终稿标“未核对”；我读到的五篇 Nscale 稿都没有这两个数 |
| [roic.ai：Oracle CDS 12/4](https://www.roic.ai/news/oracles-credit-default-swaps-hit-record-high-as-bondholder-lawsuit-and-ai-spending-weigh-12-04-2026)、[TIKR 经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/oracle-credit-swaps-imply-roughly-123529808.html)、[TLDR](https://tldrdailynews.com/news/business/business/oracle-earnings-set-for-dec-14-amid-record-options-volatility-rh1bnzzphz) | 12/4 之后带日期的 CDS | 被拒 | 搜索结果标题（kotakneo、dealroom、primexbt）都只有 384.87bp 的纪录值；>400bp 不当已发生 |
| [political.org：Fed 资本新规](https://political.org/2026/12/10/fed-board-votes-4-3-to-finalize-bank-capital-overhaul-handing-wall-street-a-long-sought-win/) | 4-3、反对者、幅度、生效日 | 被拒；搜索没返回 | 标“经审计” |
| [ABA Banking Journal（12/10 会议）](https://bankingjournal.aba.com/2026/12/fed-to-hold-dec-10-meeting-on-bank-capital-rules/) | 表决内容 | 302 跳到 http，没跟 | 不用 |
| [FRED BAMLH0A0HYM2](https://fred.stlouisfed.org/series/BAMLH0A0HYM2) | 12/9、12/10 high yield OAS | 被拒 | 沿用草稿 12/9 3.65%（Equibles，第三方） |
| [Investrade](https://investrade.com/market-review-december-10-2026/)、[The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-10-points-above-correction-ai-funding-december-10-2026) | 收盘板块、利率 | client_error | 不用 |
| [stockmarketwatch 债券月报](https://stockmarketwatch.com/bonds/reports/december-2026) | 12/8–12/10 收益率 | server error | 不用 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| **Google Sheet TNX（12/10 行 49.29，13:59）** | 时间戳每天都是 13:59，不是收盘读数；changepct −0.16% 是对 12/9 行 49.37（同样 13:59） | AP 收盘稿 4.92%、“where it was late Wednesday”；TheStreet 4.911%、−5.2bp（经审计）；Kitco 收盘稿顺带写“near 4.95%” | 终稿写“收在约 4.91%–4.92%、持平到 −5bp”，并标 Sheet 是 13:59 读数。**给 S6 / S7：** 不要把 TNX changepct 当收盘日变动 |
| 审计引用的“FactSet 称是今年最差的一天”（TheStreet） | 和 AP 矛盾 | AP 收盘稿：“the worst day for the market in nearly three weeks”；AP 11/5 稿标题“S&P 500 tumbles 4.4%”（boston.com 搜索结果） | 终稿不写“今年最差”；可能指宽度最差，原文没读到 |
| TheStreet“gold −1.5%”（经审计） | 和 Snapshot GLD −4.13% 差 2.6 个百分点 | Kitco（17:18 发布）现货 $3,681.70，−$150.00，−3.91%（16:51）；USA Today 经 AOL 15:00 现货 $3,698.70，−3.30%；roic.ai 12:30 前后现货 $3,714.66、“more than 3%” | 审计 W2 不成立，GLD 和现货一致；TheStreet 的数可能是早盘或别的品种 |
| Reuters 盘中稿 “CoreWeave、Nebius、IREN 跌 3%–4%” | 是 12:22 ET 左右的盘中幅度 | Business Standard 发布 22:52 IST（12:22 ET）；Forbes 经 Yahoo 页面快照 CRWV −7.15%、NBIS −10.44%、IREN −4.48%（时间未标）；Jin10 Nebius 收盘近 −10% | 终稿两者并列，收盘以后者为准 |
| Monarch “$69B” vs “$30B” | 不是谁写错，是口径不同 | Reuters（Business Standard）、Forbes（Yahoo）：“more than $69 billion in planned capital investment”（全园区，规划最高 8 GW，Cryptonomist）；Cryptonomist（Bloomberg）：Anthropic 这一期“at least $30 billion”；Factum：一期约 1.4GW | 审计 E3 部分成立；终稿按口径并列 |
| Factum（thefactum.ai） | 自称自主智能体生成的新闻，引 ZeroHedge | 本次核对 | 只用营收数（$307.5M，前九个月）并标单一来源 |
| Kitco 收盘稿里的“10-year near 4.95%” | 是顺带的近似值，和 AP 4.92% 不一致 | 本次核对 | 不单独用 |
| AP 两个版本 | BNN 是 14:12 盘中版（S&P −2.6%、Ciena −12.3%、Broadcom +3.1%），Spectrum 16:29 是收盘版（−2.9%、Ciena −11.6%、Broadcom +2%） | 本次核对 | 收盘数一律用 Spectrum 版；10 年期“4.99% 高点、回到 4.92%”两版一致 |
| fedratecalc 2 年期 | 页面数据只到 12/3（4.86%），是 Treasury par yield，不是 H.15 | 本次核对 | 不用 |
| news.bgov.com “Core CPI rises by more than forecast” | 是 11/10 发布的 10 月 CPI，不是 11 月 | 本次核对 | 不用 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/10 收盘 | S&P 500 7,046.57（−2.91%）、Dow 49,148.59、Nasdaq 23,334.34、IWM 264.13、VIX 26.23、NVDA 125.57、ORCL 96.76、SPLV 75.48、SOXQ −4.68%、GLD 338.14（−4.13%）、DXY 105.70 | 同 | Data Snapshot 2026-12-11 逐项比对；[AP 经 Spectrum（16:29）](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)：7,046.57（−211.50）、49,148.59（−1,586.58）、23,334.34（−729.04）（本次核对） | 一致 |
| 12/10 | 距历史高点 −9.9%；近 95% 成分股下跌；近三周最差一天；10 年期盘中 4.99%、收 4.92%；Bitcoin 跌破 $48,000（收盘版“toward $47,000”）；Ciena −11.6%；Brent $90.18（+0.5%） | 同 | AP 经 Spectrum、[AP 经 BNN Bloomberg（14:12）](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)（本次核对） | 一致；−9.9% 和 10/6 高点 7,818.93 的复算一致；Brent 和 Jin10 初值一致 |
| 12/10 | 现货金 $3,681.70（−3.91%，16:51），白银 $43.14（−7.98%），“broader portfolio liquidation” | 同 | [Kitco（17:18）](https://www.kitco.com/news/article/2026-12-10/gold-plunges-nearly-4-silver-drops-8-amid-fed-fears-and-equity-selloff)；[USA Today 经 AOL](https://www.aol.com/articles/gold-price-today-gold-falls-110923000.html)；[roic.ai](https://www.roic.ai/news/gold-tumbles-over-3-as-hawkish-fed-strong-dollar-weigh-12-10-2026)（本次核对） | 一致 |
| 11 月（12/10 发布） | TSMC 营收 NT$561.91B，同比 +63.5%、环比 −4.3%，1–11 月 NT$5,047.5B（+45.3%） | 同 | [TSMC 6-K（12/10）](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)（本次核对） | 一致，和 News Summary 的 Jin10 数一致；审计 O3 成立 |
| 12/9–12/10 | Nscale“managed ramp-down”、分阶段停工、2027 Q1 交割、Nvidia 担保条款未定、放弃 $1.65B Anyscale、Blue Owl 搁置最高 $25B Stack 亚太出售、Nvidia 10-Q $32B（截至 10/25） | 同 | [Reuters 经 Business Standard（12:22 ET）](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)（本次核对） | 一致 |
| 12/10 | Anthropic $45B / 6 年；误期可终止受影响部分（11/12 S-1）；Nvidia 担保上限 $118B（其中最高 $105B 为 SB Energy 园区） | 同 | [Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)、[Forbes 经 Yahoo（16:49）](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)（本次核对） | 一致；审计 O2 的终止权部分成立 |
| 11/27 发布 | Anthropic 12/15 最多 3.03 亿股解禁 | 同 | [Crypto Briefing](https://cryptobriefing.com/anthropic-lock-up-expiration-december-15/)（本次核对）；FourWeekMBA、PrimeXBT 搜索标题同数 | 一致；不再是单一来源 |
| 12/4 | Oracle 5 年期 CDS 纪录 384.87bp | 同 | 搜索结果标题：kotakneo、dealroom、primexbt 都写 384.87bp（本次核对标题，正文没打开）；roic.ai 经审计 | 一致；12/4 之后没有带日期的值 |
| 12/4–12/10 | 本周 −3.43%、距高点 −9.9%、NVDA −9.5%、SPLV −3.38%；P/E 17.5 × 7,046.57 / 7,405.98 = 16.65；7,046.57 / 427.70 = 16.48；盈利收益率 6.07%，对 4.929% 为 +1.14pp（对 4.911% 为 +1.16pp），昨天 0.96pp；7,046.57 / 402.64 = 17.50；VIX 一天 1.65%、一周 3.64%（÷√52）到 3.69%（×√(5/252)）；±1% 点位 6,976 / 7,117；±1.5% 点位 6,941 / 7,152；W49 熊市线 7,187.6 需涨 2.0%，昨天口径 7,149.2 需涨 1.46%；正态模型一天 ±1% 内 52.4%、一周 ±1.5% 内 36.7%；W49 口径今天约 0 / 8 / 92；$415、$406 比 $427.70 低 3.0%、5.1%；Brent 到 $100 +10.9%；$750B / $50B = 15 倍 | 同 | Python 复算（Snapshot 2026-12-05、2026-12-10、2026-12-11；12/3 收盘 7,405.98 和 10/6 高点 7,818.93 来自 W49 周报和 12/10 终稿） | 一致；两组概率（22 / 54 / 24、27 / 39 / 34）都加到 100 |
| W49 | 周报本周 20 / 45 / 35，±1.5% 线 7,406.5 / 7,187.6 | 同 | `Weekly Reports/Weekly Report - 2026-W49.md` 第 333–339 行（本次核对） | 一致 |
| 11 月 CPI | 核心 +0.2%、headline −0.1%、同比 3.7% / 2.9%、shelter +0.4%、服务 +0.3%、能源 −4.6%、汽油 −8.6% | 同 | BLS，经审计；AP 收盘版“3.7%”（本次核对） | 一致 |
| 其他 | Costco Q1、Ciena 公告、FactSet 12/4、FRED CCC 和 12/8 high yield、W49 周报、12/10 终稿概率 | 同 | 审计逐项核对，我没重开 | 经审计 |
| 经 watchlist 引用的条目 | 大厂 capex、云增速、free cash flow、private credit、Broadcom / Nvidia 担保、TrendForce | 同 | 对照 `Drafts/2026-12-11/watchlist.md` | 和 watchlist 一致；原始来源没重开 |

## 新来源（这次新找到并用进终稿的）

- [AP 经 Spectrum（16:29 收盘版）](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)：收盘点位、宽度、10 年期、Bitcoin、个股；能替代 AroundPrague、Unbiased Headlines。
- [Kitco（12/10 17:18）](https://www.kitco.com/news/article/2026-12-10/gold-plunges-nearly-4-silver-drops-8-amid-fed-fears-and-equity-selloff)、[USA Today 经 AOL](https://www.aol.com/articles/gold-price-today-gold-falls-110923000.html)：现货金收盘，用于核对 GLD。
- [TSMC 6-K（12/10）](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)：月营收官方来源，每月 10 日前后。
- [Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)、[Forbes 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)：Nscale 口径、终止权、neocloud 行情。
- [Crypto Briefing](https://cryptobriefing.com/anthropic-lock-up-expiration-december-15/)：Anthropic 解禁。

## 给后面步骤的提示

- **抓取方法：** 本次抓取工具只读出现在搜索结果里的链接。先搜标题再抓，比直接抓草稿里的直链可靠。
- **10 年期（S6 / S7）：** Sheet 的 TNX 是 13:59 读数；12/10 收盘约 4.91%–4.92%。12/11 的 H.15 出来后可以用官方值核对 12/9、12/10。
- **Oracle CDS：** 只用带日期的 Markit 读数；最近确定值 384.87bp（12/4）。12/14 财报前后要找新的带日期值。
- **Nscale：** 2 月融资期限（Telegraph）和出售园区（FT 经 Jin10）都还缺英文原文；下次找到就升级来源级别。$103B / $2.6B 仍未核对。
- **neocloud 收盘：** Reuters 的 3%–4% 是中午数，收盘更深（Forbes 快照 NBIS −10.44%）；S8 打分时用收盘数。
- **利益冲突：** Nscale 合同、Broadcom 担保、Anthropic 解禁和密码研究都直接涉及 Anthropic，相关段落继续写利益声明。
- 情景名：Direction call 写 看涨 / 震荡 / 看跌，Language 写 牛市 / 震荡 / 熊市，已连续五天提出，请 Will 统一。

Status: complete
