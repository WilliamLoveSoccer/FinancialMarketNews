# US Market Report - 2026-12-11

输入状态：草稿（S3，`Drafts/2026-12-11/US/US Market Report - Draft.md`，Status: complete）和审计（S4，`Drafts/2026-12-11/US/US Market Report Audit.md`，commit cb5d16c，Status: complete，结论“修改后通过”）都在，本稿是终稿。草稿用的 Data Snapshot（12/10 17:02 ET 读表）、News Summary（窗口 12/10 00:30–17:50 ET，只有 Jin10 一个来源）、watchlist（D = 2026-12-11，12/10 18:15 ET）都是 Status: complete。终稿写于 12/10（周四）约 19:15–20:30 ET，D 是 12/11（周五）。12/10 美股正常交易，下面的收盘是 12/10 收盘。标 (Jin10) 的条目没有找到英文来源核对；标“经审计”的是审计读到、我这次打不开的来源。审计的修改怎么处理见文末“审计跟进”，来源核对见 `Drafts/2026-12-11/US/US Source Notes.md`。情景名沿用 Direction call 的 看涨 / 震荡 / 看跌（Language 一条写的是 牛市 / 震荡 / 熊市，两处仍不一致，请 Will 定）。

**利益声明（本稿多处适用）：** 我由 Anthropic 开发。今天的几条主线都直接涉及它：Nscale 停工的园区是给 Anthropic 供算力的；Broadcom 残值担保里有一份的承租方是 Anthropic；第 4 节提到的密码风险，起点之一是 Anthropic 发表的研究；Anthropic 本身是上市公司，也是 OpenAI 的直接竞争对手。这几处请打折读，并用链接自己检验。

## 今日速览

**一句话总结：** S&P 500 周四跌 2.91% 收 7,046.57，本周累计 −3.43%，距 10/6 高点 −9.9%；我认为这天不是“CPI 或 Fed 吓的”（核心 CPI 偏温和，10 年期几乎没动，1 月加息定价还从 73.5% 回到 71.2%），而是 AI 融资从担忧变成停工（Nscale），再叠加一轮几乎不挑资产的减仓（小盘、Dow、黄金、Bitcoin 一起跌，只有美元和国债没被卖）。对 S&P 500 的含义：风险偏下还没结束，周一的 Oracle 是下一个关口；周五本身没有大数据，大概率喘口气，方向不明。

**重要新闻：** Nvidia 支持的数据中心公司 Nscale 因项目融资没落实，分阶段暂停西弗吉尼亚 Monarch 园区施工；该园区服务 Anthropic 一份约 $45B、6 年的算力合同，融资或交付误期 Anthropic 有权终止受影响的部分（[Yahoo](https://finance.yahoo.com/technology/article/nscale-begins-managed-ramp-down-at-data-center-anthropic-promised-45b-toward-160310846.html)、[Reuters 经 Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)；利益声明见文首）。解读：算力的“已签约收入”不是现金，中间隔着一笔要借得到的钱，市场今天开始按这个打折。

**市场（12/10，ET）：**
- 指数：S&P 500 7,046.57（−2.91%，16:26），Nasdaq 23,334.34（−3.03%，17:02），Dow 49,148.59（−3.13%，16:31），IWM 264.13（−3.05%，16:10）。
- 全天是一路走低，不是数据一出就崩：09:30 开盘 −0.60%，09:39 收窄到 −0.13%，10:26 −1.47%，11:38 约 −2%，13:14 超过 −2.5%，15:29 约 −2.8%（Jin10）。AP 称这是近三周最差的一天（11/5 曾跌 4.4%），S&P 500 距历史高点 −9.9%（[AP 经 Spectrum，16:29](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)）。
- 宽度：近 95% 的 S&P 500 成分股下跌（AP）；TheStreet 收盘稿给出 29 涨 / 474 跌、11 个板块全跌，Materials −3.9%、Tech −3.8%、Industrials −3.6%，Consumer Staples 和 Energy 各 −1.6%，Equal Weight −2.8%，KRE −2.2%（连跌第九天）（[TheStreet](https://pro.thestreet.com/market-commentary/no-fed-put-and-no-relief-from-cpi-sink-stocks-as-ai-worries-mount)，经审计，我打不开）。
- 波动与利率：VIX 26.23（+26.5%，15:15）。10 年期收在约 4.91%–4.92%，比周三持平到低约 5bp：AP 收盘稿写 4.92%、“where it was late Wednesday”，盘中最高 4.99%（[AP 经 BNN Bloomberg，14:12 版](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)、Spectrum 收盘版）；TheStreet 写 4.911%（−5.2bp，经审计）。Sheet TNX 49.29（4.929%）是 13:59 的读数，不是收盘。2 年期约 4.76%（TheStreet 4.757%、−4.6bp，经审计；[Trading Economics](https://tradingeconomics.com/united-states/2-year-note-yield) 下午报价 4.75%–4.78%）。官方 H.15 收盘值还没发布。DXY 105.70（+1.03%，16:46）。
- 板块和个股：SOXQ −4.68%，NVDA $125.57（−5.46%，本周 −9.5%），ORCL $96.76（−2.60%），SPLV 75.48（−2.05%，本周 −3.38%），GLD 338.14（−4.13%；现货金约 $3,681.70，−3.91%，16:51，[Kitco](https://www.kitco.com/news/article/2026-12-10/gold-plunges-nearly-4-silver-drops-8-amid-fed-fears-and-equity-selloff)）。AMD −6.9%、Caterpillar −7.8%、Apple −3.1%、Microsoft −3.6%、JPMorgan −3.0%；Broadcom 逆势 +1.99%；Ciena −11.6%（AP、[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/)、[Vista Partners](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/)）。

**我的看法：** 我昨天写错了一件事：我把周四的信号表押在 CPI 上，结果核心 0.2%、初请 19.3 万，两条都落在我自己标的“看涨”格里，指数却跌了 2.9%。市场现在交易的不是通胀读数，而是“谁出钱建数据中心”和“仓位还要不要拿这么重”。Dow 跌得比 Nasdaq 还多，说明这已经不只是 AI 股的事。我不认为这是衰退或信用危机的开端：整体 high yield 利差到 12/9 只有 3.65%，Costco 的客流还在涨。但在 Oracle 交出现金流和融资的答案之前，我不会说跌够了。

**展望：**
- **本周只剩周五（12/10 收盘 → 12/11 收盘）：** 方向不明、略偏下。🟢 22% / 🟡 54% / 🔴 24%（震荡指 ±1% 以内）。看点：Fed 官员讲话（09:40、14:00、14:15）、参议院拨款表决。
- **下周（12/11 收盘 → 12/18 收盘）：** 风险偏下。🟢 27% / 🟡 39% / 🔴 34%。决定性日期：12/14 Oracle，12/15 PPI，12/16 零售销售，12/17 Micron 和 ECB，12/18 BoJ。

数据时间：指数、VIX、DXY、SPLV、IWM、SOXQ、NVDA、ORCL、GLD 是 12/10 的 Sheet 收盘读数；TNX 是 12/10 13:59 的 Sheet 读数，收盘 10 年期和 2 年期来自 AP、TheStreet 的 12/10 收盘稿；high yield 利差是 12/9（第三方页面，FRED 只到 12/8）；real yield 是 12/8（超过两个工作日，算旧）；Oracle CDS 最后带日期的精确值是 12/4；forward P/E 和 EPS 来自 FactSet 12/4 版；油价是 12/10 结算 (Jin10 初值)。

## 今日重要新闻解读

- **S&P 500 跌 2.91%，VIX 一天从 20.73 到 26.23（12/10 收盘）。** Dow −3.13%、IWM −3.05%、GLD −4.13%（现货金 −3.91%，白银约 −8%，[Kitco](https://www.kitco.com/news/article/2026-12-10/gold-plunges-nearly-4-silver-drops-8-amid-fed-fears-and-equity-selloff)），近 95% 成分股下跌；美元涨 1%，国债没被卖（10 年期收益率持平到 −5bp）。解读：股票、小盘、贵金属、Bitcoin（跌破 $48,000，[AP](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)）一起卖，钱只去了美元和国债，我读成减仓和收现金，而不是单一行业的坏消息。Kitco 也用了“broader portfolio liquidation”的说法。
- **Nscale 分阶段停工（12/9 晚公告，12/10 发酵）。** 公司称“managed ramp-down”，融资预计 2027 Q1 交割；据报道由 Nvidia 做信用担保的过桥贷款谈了很久，条款还没定（[Reuters 经 Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)、[Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)、[TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)）。解读：AI 链上最弱的一环从“借钱变贵”进到“借不到、停工”。
- **11 月 CPI（12/10 8:30）：核心环比 +0.2%（前三个月都是 +0.3%），headline −0.1%，同比 3.7% / 核心 2.9%**（[BLS](https://www.bls.gov/news.release/pdf/cpi.pdf)）。解读：核心比 +0.3% 的共识温和（未四舍五入约 0.245%，TheStreet，经审计），但 shelter 环比从 +0.3% 回到 +0.4%、服务（不含能源）仍是 +0.3%，据 TheStreet 涨价范围是 2023 年 7 月以来最广（经审计），改不了 Fed 的方向，也没能托住股市。
- **Costco Q1（12/10 盘后）：营收 $75.77B（共识 $75.02B），扣除一次性项目 EPS $4.93（与共识持平），不含汽油和汇率的同店销售 +7.7%、客流 +4.5%，盘后 +0.2%**（[StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)、[公司公告经 StockTitan](https://www.stocktitan.net/news/COST/costco-wholesale-corporation-reports-first-quarter-fiscal-year-2027-4f3ih522jjab.html)）。解读：消费端没有裂；注意 GAAP EPS $5.66 里约 $0.73 是税务和关税退款等一次性项目，别当成经营改善。
- **政府资金周五到期：参议院放弃大打包案（45-50 未过 cloture），改对众议院的临时拨款（到 2027-03-19）走程序，周五表决，终票可能拖到周末**（[Roll Call](https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill)）。解读：停摆风险比昨天明显下降，这一项不再是下周的主要变量。

## 市场分析

标记图例（相对 12/10 终稿）：🔺 担忧上升，🔻 担忧缓解，➖ 没变。

### 1. 市场基本面（盈利与指引、AI 支出、估值、波动率与情绪）🔺

指数盈利预期还没被下调，但今天市场在质疑支撑它的现金从哪里来，同时把估值和波动率一起重新定价。

**1a. 盈利与指引**

- **今天变了什么：**
  - Costco 稳（见上）。会员费 $1.41B（+6.2%），营业利润 $2.92B（+18.6%）。
  - Ciena（盘前）：营收 $1.80B、FY2027 指引 $8.6B 高于预期、积压订单 $10.9B（[公司公告](https://www.sec.gov/Archives/edgar/data/0000936395/000162828026078279/ex9912026q4earningspressre.htm)），股价仍收跌 11.6%（AP 收盘稿），EPS 不及预期来自库存减记（[Benzinga](https://www.benzinga.com/markets/earnings/26/12/64049227/ciena-stock-tanks-after-earnings-miss-what-an-128-million-inventory-charge-means-for-investors)）。
  - Broadcom（12/9 盘后超预期并上调 AI 目标）开盘涨超 5% (Jin10)，收盘只剩 +1.99%；多家机构下调目标价（Wells Fargo $545 → $475、HSBC $560 → $500），JPMorgan 上调到 $600 (Jin10)。
  - Adobe（12/9 盘后，FY2027 营收指引低于预期）周四盘前 −5.6% (Jin10)，收盘价没查到。
  - 周五（12/11）没有大公司财报。
- **市场押注什么：** FactSet 12/4 版（最新）：CY2027 EPS $427.70（12/3 的值），增长 +16.5%，Q4 2026 增长 +29.5%（[FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)）。下一版是 12/11。
- **我的判断：** 今天的反应说明门槛变了：Ciena 上调指引照样挨打，Broadcom 的好数字只换来 2%。当“超预期”不再换来上涨，通常是仓位太满、预期太高。这还不是盈利下修；但如果融资问题让一部分 2027 年订单推后，$427.70 里芯片那块会最先动。**我错了，如果：** 12/11 版 FactSet 的 CY2027 EPS 继续持平或上修，且下周 Micron 指引高于预期、股价也涨。
- **下次检验：** 12/11 FactSet；12/14 Oracle（共识 EPS 约 $1.89，只看到 [AlphaStreet](https://news.alphastreet.com/oracle-orcl-q2-2027-preview-eps-est-1-89-reports-on-december-14/) 的标题）；12/16 Lennar；12/17 Micron（盘后，电话会 16:30，[公司公告](https://finviz.com/news/425476/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026)）。

**1b. AI 支出**

- **今天变了什么：**
  - **Nscale 停工。** 除了见上的事实：
    - 规模有两个口径，不能混用：Monarch 全园区“more than $69 billion in planned capital investment”（Reuters 经 [Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)；Forbes 经 [Yahoo](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html) 同样写法；规划总容量最高 8 GW）；完成给 Anthropic 的这一期“at least $30 billion”（Bloomberg 经 [Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)），Telegraph 称建设和装备最高约 $32.5B（经审计）。眼下卡住的是约 $30B 这一笔。
    - 期限：Anthropic 有权在融资或交付误期时终止受影响的部分（Nscale 11/12 S-1，经 Forbes）；Telegraph 称融资须在 2 月前到位（经审计，我打不开）；FT 称董事会在考虑把园区出售作为备选 (Jin10 转述，没找到 FT 原文)。
    - Nscale 的 S-1 显示约 $103B 的已签约未来收入里，8 月时在执行的只有 $2.6B（经 [Yahoo](https://finance.yahoo.com/technology/article/nscale-begins-managed-ramp-down-at-data-center-anthropic-promised-45b-toward-160310846.html)；审计和我都没打开这一页，未核对）；2026 前九个月营收 $307.5M（Factum 引公司披露，单一来源）。
    - 公司同时放弃了 $1.65B 收购 Anyscale 的交易（Reuters 经 Business Standard）。
  - **Nvidia 的 10-Q** 写明部分 neocloud 伙伴出现募资延后或改变，以及土地、电力和施工困难；到 10/25 对部分 neocloud 的云服务协议承诺 $32B（同上）。$32B 本身是 11 月就公开的数。
  - Blue Owl 搁置最高 $25B（含债务）的 Stack Infrastructure 亚太数据中心出售，原因是估值谈不拢（Bloomberg，经同一篇 Reuters 稿）。
  - OpenAI（12/2–12/10 的报道）：11 月底年化收入约 $50B、两个月没增长；本轮目标从 $30B 缩到最多 $20B，约 $11B 已交割（投前 $1.25T）；到 2030 年的算力承诺约 $750B（[Crypto Briefing](https://cryptobriefing.com/guggenheim-openai-commitments-funding-ipo/)、[24/7 Wall St. 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/openai-burning-45-billion-80-142820943.html)）。
  - 卖方担保：今天没有新数字。已知敞口仍是 Broadcom 11/1 约 $1.5B、预计 FY2027 末约 $50B，Nvidia 担保上限约 $118B（经 watchlist）；Nvidia 是否为 Nscale 担保，是下一个直接检验。
  - 内存：没有新价格数据；TrendForce 此前预测 NAND 合约价 2027 年 Q1 环比跌 0–5%（11/19，经 watchlist），Deutsche Bank、Citi 下调 Micron 目标价到 $1000 (Jin10)。
- **没变的：** 没有任何一家大型云公司下调支出。TSMC 11 月营收 NT$561.9B，同比 +63.5%、环比 −4.3%，1–11 月累计 +45.3%（[TSMC 6-K，12/10](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)）：最上游的芯片制造还在高速增长。大厂 10–12 月 capex 指引合计 $242–270B，高于 7–9 月实际的 $228B；7–9 月云增速 Azure +48%、AWS +39%、Google Cloud +103%；Microsoft 7–9 月 free cash flow +$18.6B，Alphabet、Meta、Amazon 为负（以上经 watchlist）。
- **市场押注什么：** SOXQ −4.68% 而 Broadcom +1.99%：市场卖的是“靠别人融资才能提货”的那部分需求，不是芯片需求整体。Lazard 的 Ron Temple 对 Reuters 说，越来越多证据显示对 AI 建设规模和速度的预期过热（经 [Vista Partners](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/)）。
- **我的判断：** 我把需求分三层看：大厂用自己现金流买的（还稳）、大厂借钱买的（还稳但变贵）、neocloud 和模型公司靠融资买的（已经开始断）。今天出事的是第三层。TSMC 的数字说明前两层还在买。危险在于第三层的订单也写在芯片公司和 Oracle 的积压订单里，而且一笔约 $30B 的单期融资就能让一个 $45B 的合同悬空。OpenAI $750B 的承诺对约 $50B 的年化收入是 15 倍（我方算术），这个缺口只能靠不断融资填。**我错了，如果：** Nscale 过桥贷款很快落地，Oracle 证明融资已备齐且客户预付款在到账，neocloud 利差回落。
- **下次检验：** 12/14 Oracle；Nscale 过桥贷款和 Nvidia 担保、出售园区的进展（据报道 2 月是融资期限）；12/18 STT GDC 贷款截止；1 月 TSMC 12 月营收和指引；1 月底大厂 2027 年 capex 数字。

**1c. 估值**

- **今天变了什么：** 指数 −2.91%，利率几乎没变，所以倍数压缩全部来自价格。
- **市场押注什么：** forward 12 个月 P/E：FactSet 17.5（按 12/3 价格；5 年均值 19.7，10 年均值 19.1），换算到 12/10 收盘约 16.7（我方算术）。按 CY2027 EPS $427.70 约 16.5 倍，盈利收益率 6.07%，比 10 年期高 1.14 个百分点（昨天约 0.96）。按 FactSet 提醒的年初预期平均高估打折后（$402.64）约 17.5 倍。
- **我的判断：** 现在是“合理偏低”，不是“便宜到可以无视盈利风险”。16.5 倍的前提是 2027 年增长 16.5% 兑现。下跌 10% 本身不是见底的证据。**我错了，如果：** 盈利预期不动而指数很快收回 7,258，那说明这个价位已经够便宜、有资金在等。
- **下次检验：** 12/11 FactSet 的美元 EPS 对基准 $427.70（低 3%–5%，约 $415–406，才算下修）。

**1d. 波动率与情绪**

- **今天变了什么：** VIX 20.73 → 26.23。宽度极差：近 95% 成分股下跌（AP），TheStreet 计 29 涨 / 474 跌，Equal Weight −2.8%（经审计）；只有 Consumer Staples 和 Energy 跌得少（各 −1.6%，经审计）。低波动的 SPLV 本周 −3.38%，和 S&P 500 的 −3.43% 几乎一样（我方算术）：这周它没有提供保护。大型银行指数 KBW Bank Index 收在比 8 月高点低超过 21% 处，进入 bear market (Jin10，[Unbiased Headlines](https://unbiasedheadlines.com/article/kbw-bank-index-closes-in-bear-market-down-more-than-21-from-august-peak))。
- **市场押注什么：** VIX 26.23 对应一天一个标准差约 1.65%、一周约 3.6%（我方算术）。彭博社访问的 50 名基金经理和策略师里只有 2 人预计全球股市 2027 年收跌（Jin10 转述）。AAII 最新读数没查到。
- **我的判断：** 紧张，但还没到投降：宽度已经像抛售日（95% 下跌），可 VIX 离 30 还有近 4 点，卖方对明年仍几乎一致看涨。一致看涨在下跌初期是风险，不是支撑。**我错了，如果：** 周五或周一 VIX 回到 22 以下、上涨家数明显多于下跌、银行和小盘领涨。
- **下次检验：** VIX（30 是 watchlist 触发线）；12/18 季度期权期货到期。

### 2. 利率与 Fed：不是今天的新冲击，但托底变弱了 ➖

- **今天变了什么：** 1 月再加 25bp 的定价 71.2%（12/9 是 73.5%；CPI 前 75.8%、CPI 后 80.4%）；到 3 月累计加 50bp 45.3%（12/9 54.2%）(Jin10，17:02)。卖方方向相反：Morgan Stanley、Barclays、UBS、HSBC 上调加息预测，Citi 仍认为 1 月是最后一次 (Jin10)。30 年期 $22B 标售得标 5.30%（上次 5.441%），bid-to-cover 2.57（上次 2.36）(Jin10)。白宫继续施压：Trump 称利率政策“INSANE”（[Fox Business](https://www.foxbusiness.com/markets/stocks-12-10-2026)）。
- **市场押注什么：** 2027 年再加约两次，和点阵图（年末中值 4.6%）基本一致。Timiraos 称 18 名官员里 17 人预计 2027 年加两到三次 (Jin10)。
- **我的判断：** 很多标题把大跌归给鹰派 Fed，我只同意一半。利率今天没往上走（10 年期收约 4.91%–4.92%，持平到 −5bp；2 年期约 4.76%，盘中冲到 4.99% 后回落），股市跌的时候加息定价反而回落，所以它是背景，不是扳机。真正的问题是：Fed 正在加息，股市下跌换不来降息预期的快速托底，Trump 的批评只会让 Fed 更不愿显得让步。**我错了，如果：** 周五 Waller 重提 50bp 或把加息节奏说得更快，10 年期重上 5.05% 以上、股市跟跌，那说明利率仍是主因。
- **下次检验：** 12/11 Goolsbee、Barkin（09:40）、Waller（14:00）、Cook（14:15）讲话 (Jin10 日历、[Yahoo](https://finance.yahoo.com/economy/policy/articles/fed-decision-cpi-key-economic-212327801.html))；12/14 Cook 解职听证；1 月 FOMC。

### 3. 信用与资金：压力在 AI 链和银行股价，还没进整体利差 🔺

- **今天变了什么：** Oracle 5 年期 CDS 有二手稿称超过 400bp（[TLDR](https://tldrdailynews.com/news/business/business/oracle-earnings-set-for-dec-14-amid-record-options-volatility-rh1bnzzphz)、[TIKR 经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/oracle-credit-swaps-imply-roughly-123529808.html)），但没有带日期的值，也没有第二个独立来源；最近一个确定值仍是 12/4 的 384.87bp（[Markit 经 Reuters](https://www.marketscreener.com/news/oracle-s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high-ce7851d2dc8bf524)）。所以我只把它当“可能更高”，不当已发生。neocloud：Reuters 盘中稿称 CoreWeave、Nebius、IREN 跌 3%–4%（[Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)）；Forbes 页面的行情快照（时间未标）是 CRWV −7.15%、NBIS −10.44%、IREN −4.48%（[Yahoo](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)），Jin10 初步读数 Nebius 收盘跌近 10%，收盘幅度以后两者为准。Fed 理事会 4-3 通过降低大行资本要求（Jefferson、Cook、Barr 反对；最大银行约 −4.1%，较小银行约 −7.9%，据报道 2028-01-01 生效；Jin10、watchlist，[political.org](https://political.org/2026/12/10/fed-board-votes-4-3-to-finalize-bank-capital-overhaul-handing-wall-street-a-long-sought-win/) 经审计），银行股照样跌。
- **市场押注什么：** 整体 high yield 利差 3.65%（12/9，[Equibles](https://equibles.com/economicdata/bamlh0a0hym2)，第三方页面，FRED 只到 12/8 的 3.60%）；CCC 及以下 13.59%（12/8，[FRED](https://fred.stlouisfed.org/series/BAMLH0A3HYC)）。大跌当天的利差还没发布。Cliffwater 的 private credit 基金本季赎回申请约 15%、仍限赎（经 watchlist）。短期资金市场没查到加息后的读数。地区银行指数周四也跌超 2%（同一篇 [Unbiased Headlines](https://unbiasedheadlines.com/article/kbw-bank-index-closes-in-bear-market-down-more-than-21-from-august-peak)），没查到新的倒闭或存款外流。
- **我的判断：** 标 🔺。可以确定的是 AI 借款人这一块更紧；不能确定的是有没有传染，因为周四的利差还看不到。银行股进入 bear market 同时和 Fed 加息、曲线变平、AI 融资担忧有关，我没查到任何大行披露数据中心贷款损失，所以现在是股价信号，不是信用事件。**我错了，如果：** 周四、周五的 high yield 数据仍在 3.7% 以下且 Oracle 财报后有带日期的 CDS 读数回到 384.87bp（12/4）以下（我过虑了）；或利差直接跳过 3.8%（我低估了传染速度）。
- **下次检验：** 12/10 的 high yield 值；Oracle CDS；12/14 Oracle；1 月中旬银行财报。

### 4. 政策与地缘：停摆风险下降，一个新的慢风险冒头 🔻

- **今天变了什么：**
  - 拨款：见上，周五表决众议院版本。Trump 表示支持 (Jin10)。
  - Nvidia：Huang 向众议院情报委员会闭门作证，会后资深民主党人 Himes 称是“反情报灾难” (Jin10)；Commerce 部长 Lutnick 称会有更多芯片转运起诉 (Jin10)。公司提出保留所售系统所有权、要求云服务商披露最终用户（[Yahoo](https://finance.yahoo.com/technology/article/nvidia-ceo-huang-lays-out-sweeping-export-controls-in-statement-to-house-intelligence-committee-191504873.html)）。
  - 油和中东：Brent $90.18（+0.54%），WTI $81.91 (Jin10 初值)；伊朗称 2027 年起停靠以色列港口的船 24 个月内不得过霍尔木兹；众议院支持限制对伊朗动武的决议 (Jin10)。
  - **密码风险（以前的日报没单列过）：** 12 月初 AI 公司向美国政府通报的发现“影响部分在用密码系统的安全”，NSA、CISA 等联合声明称不构成立即、广泛的威胁；Anthropic 11/30 发表过一篇相关理论研究，称目前没有实际后果；Bitcoin 一个月内大跌（各家说法从约三分之一到约一半）（[Startup Fortune](https://startupfortune.com/house-panel-puts-ai-code-breaking-fears-that-hit-bitcoin-on-the-record-today/)、[Armchair Trader 经 Yahoo](https://uk.finance.yahoo.com/news/encryption-scare-warning-banks-crypto-104004675.html)）。据报道 JPMorgan 的 Dimon 和 Microsoft 的 Smith 在闭门会上向参议员示警 (Jin10 转述 Washington Sun)。利益声明见文首。
  - 其他：USD/JPY 161.65 (Jin10)，没查到实际干预；数据中心监管没查到新规则。
- **市场押注什么：** 油市仍按供应不断定价（Brent 离 $100 约 11%）。密码风险目前主要体现在 Bitcoin，没有可靠证据说明它在推 S&P 500。
- **我的判断：** 对本周指数，政策面是缓和的。密码风险我只当尾部风险记录：如果它从加密货币传到银行（升级成本、安全事件），会和已经走弱的银行股叠加。建议 watchlist 下次复盘考虑加一个观察项。Fed 独立性目前还是噪音，10 年期和美元没有因为 Trump 的话异动。**我错了，如果：** 参议院周五卡死并停摆超过几天；Brent 站上 $100；或出现针对大型金融机构的实际密码攻击。
- **下次检验：** 12/11 参议院表决；12/17 Lutnick 参议院听证；Nvidia 台湾出货复查结论（时间没查到）。

### 5. 通胀与经济数据：核心 CPI 好于共识，但好在汽油和商品，范围在变广 🔻

- **今天变了什么：** 核心 +0.2%（未四舍五入约 0.245%，TheStreet，经审计），低于 WSJ 调查的 +0.3% 共识；按我 12/10 终稿的口径（0.26 左右算噪音、0.34 以上算偏热），这是偏软的一边。CPI 细项：核心商品 −0.1%，服务（不含能源）+0.3%，shelter +0.4%（10 月 +0.3%），能源 −4.6%、汽油 −8.6%，能源同比仍 +13.9%（[BLS](https://www.bls.gov/news.release/pdf/cpi.pdf)）。初请 19.3 万（预期 19.1 万），续请 166.1 万（预期 171.5 万）(Jin10)。30 年按揭 7.23%（[Freddie Mac](https://www.freddiemac.com/pmms?newTab=1)）。
- **市场押注什么：** 单月数据改不了政策路径。
- **我的判断：** 仍标 🔻，但只是轻微缓解：核心降到 0.2% 缓解了“加三次”的担忧，就业没有突然变差。反证也要写清楚：环比下降主要靠汽油，shelter 反弹，核心同比 2.9% 是 5 月以来最高（News Summary），据 TheStreet 涨价范围是 2023 年 7 月以来最广（经审计），AP 的标题是“inflation stays high”。一个月不算趋势。轻度滞胀条件（就业弱且核心 ≥0.3%）这个月不满足。真正的增长风险在利率敏感部分（住房）和股市下跌的财富效应，后者现在还没有数据。**我错了，如果：** 12/15 PPI 明显偏热，或 11 月核心 PCE（约 12/23）月增 0.3% 以上、涨价范围继续扩大。
- **下次检验：** 12/15 PPI；12/16 零售销售、工业生产、flash PMI；12/17 新屋开工、初请。

### 这些驱动因素怎么连起来

链条是这样的：模型公司收入跟不上承诺 → neocloud 要靠项目融资 → 利率高、放贷方挑剔 → 停工（Nscale）→ 芯片和数据中心供应链的 2027 年订单被打折 → 指数里权重最大、仓位最满的股票先卖 → VIX 上升后其他资产跟着减仓。Fed 在这条链里的作用是两头：高利率让融资更难，加息周期又让市场指望不上快速降息。还在的缓冲有三样：整体信用利差不高、消费和就业没有裂、大厂自己的现金流和支出计划没改。三样里任何一样转向，我会把看跌概率明显上调。

### 结论

- **市场基本面 🔺：** 盈利预期没下修，但 AI 融资第一次落到停工；16.5 倍，合理偏低、缓冲有限；VIX 26，紧张未投降。盯 12/11 FactSet、12/14 Oracle、12/17 Micron。
- **利率与 Fed ➖：** 今天利率没动，不是扳机；但 Fed 不会很快来托。盯周五四位官员讲话。
- **信用与资金 🔺：** AI 借款人和银行股承压；整体利差 3.65%（12/9）还没失控。盯 3.8%、Oracle CDS（最近确定值 384.87bp，12/4）。
- **政策与地缘 🔻：** 停摆风险下降；Nvidia 出口管制噪音上升；密码风险记为尾部。盯拨款表决、Brent $100。
- **通胀与经济数据 🔻：** 核心 CPI 0.2% 好于共识，但主要靠汽油和商品，范围在变广，只算轻微缓解。盯 12/15 PPI、12/23 核心 PCE。

## 市场展望

### 本周展望（12/10 收盘 7,046.57 → 12/11 收盘，剩一天）

**判断：方向不明、略偏下，最可能是震荡。🟢 看涨 22% / 🟡 震荡 54% / 🔴 看跌 24%。震荡远远领先；两头只差 2 个点。**

| 情景 | 概率 | 大致幅度（相对 7,046.57） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 22% | 涨 1% 以上，高于约 7,117 | 超跌反弹：拨款通过，Fed 官员不加码，没有新的融资坏消息 |
| 🟡 震荡 | **54%（主情景）** | ±1% 以内，约 6,976–7,117 | 盘中大幅来回，收盘喘口气 |
| 🔴 看跌 | 24% | 跌 1% 以上，低于约 6,976 | Waller 重提更快加息，或又一个项目、贷款出问题，周末前继续减仓 |

- **本周至今：** −3.43%（12/4 收盘 7,297.07 → 12/10 收盘 7,046.57）。
- **周报给本周的概率：** 20 / 45 / 35（W49，起点 12/4 收盘，±1.5%：看涨高于 7,406.5，看跌低于 7,187.6）。按同一口径，今天大约是 0 / 8 / 92：周五要涨超 2.0% 才能回到震荡区间（我方算术和简化模型）。周报的主情景大概率落空。
- **昨天给的：** 16 / 64 / 20（起点 12/9 收盘 7,258.07，±1.5%）。现在要涨约 1.45% 才回到震荡区间，主情景大概率错了。错在两处：我把周四的信号主要挂在 CPI 上；我知道卖家融资的风险，却把它当“慢变量”，它当天就动了。
- **哪个剧本在走：** 看跌里的“AI 到信用”，但只走了一部分：neocloud 融资卡住发生了；Oracle CDS 过 400bp 只有二手说法、没有带日期的值，不算确认；Nvidia 逾期、Broadcom 松口、CPI 偏热、10 年期破 5.15%、霍尔木兹升级都没发生。只靠这一条解释不了黄金（现货 −3.9%）、小盘、Dow 一起跌、95% 成分股下跌；多出来的部分像周报提过的、它地图上没画的东西：更大范围的去杠杆（这是我的推断，没有仓位数据证实）。
- **为什么概率变了：** 起点从 7,258 换到 7,047，窗口只剩一天，VIX 升到 26。普通一天落在 ±1% 内约七成；按 VIX 打 85 折（一天约 1.4%）约五成二，两边各约 24%。大跌次日没有大数据，震荡加 2、看涨减 2。
- **关键时间（12/11）：** 09:40 Goolsbee、Barkin；14:00 Waller；14:15 Cook；参议院拨款表决（午夜到期）；收盘前后 FactSet。

### 下周展望（12/11 收盘 → 12/18 收盘）

**判断：风险偏下，但三种结果都很可能。🟢 看涨 27% / 🟡 震荡 39% / 🔴 看跌 34%。震荡只比看跌高 5 个点，很接近；看跌比看涨高 7 个点。**

| 情景 | 概率 | 大致幅度（相对 12/11 收盘） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 27% | 涨 1.5% 以上 | Oracle 证明钱够用，Micron 强，BoJ 不添乱，超卖反弹 |
| 🟡 震荡 | **39%（主情景）** | ±1.5% 以内（若周五平收约 6,941–7,152） | 好坏消息对冲，大波动、指数原地 |
| 🔴 看跌 | 34% | 跌 1.5% 以上 | Oracle 加码支出或融资出问题，信用利差跳升，日元套利平仓，减仓扩大 |

**事件与信号（美东时间；阈值是我定的）**

| 日期和事件 | 🟢 看涨信号 | 🟡 震荡信号 | 🔴 看跌信号 |
| --- | --- | --- | --- |
| 周末：拨款、AI 融资消息 | 拨款签署；Nscale 过桥或类似融资落地 | 短暂拖延，没有新项目出事 | 停摆；又有数据中心项目或贷款暂停；Nscale 出售园区或 Anthropic 终止合同 |
| 12/14 Oracle（盘后） | 不上调 capex、不需新增融资、预付款到账，带日期的 CDS 读数回到 384.87bp（12/4）以下 | 订单好、现金流继续差 | capex 上调或要新融资，大客户推迟，CDS 有带日期的新高或评级行动 |
| 12/15 PPI；Anthropic 最多 3.03 亿股解禁（[Crypto Briefing](https://cryptobriefing.com/anthropic-lock-up-expiration-december-15/)；利益声明见文首） | 核心 PPI 环比 ≤0.2% | 0.3% | ≥0.4% |
| 12/16 零售销售、flash PMI、Lennar | 零售 0% 到 +0.5%，Lennar 不下调 | 好坏参半 | 零售明显转负，或过热（>+0.8%） |
| 12/17 Micron（盘后）、Lutnick 听证、ECB | 指引高于预期且股价上涨 | 数字好、股价不涨 | 指引不及预期或提到价格松动；新的出货限制 |
| 12/18 BoJ（预计加到 1.5%，[Kyodo 经 investingLive](https://investinglive.com/central-banks/boj-tells-tokyo-it-will-lift-rates-to-1-5-next-week-with-2-in-sight-by-june/)）、季度期权到期 | 照预期，USD/JPY 平稳 | 措辞偏鹰、日元小幅升值 | 暗示加快，日元急升、全球减仓 |
| 全周：VIX | 低于 22 | 22–30 | 高于 30 |
| 全周：high yield 利差 | 低于 3.6% | 3.6%–3.8% | 3.8% 以上 |
| 全周：10 年期 | 4.80%–5.00% 且股市稳 | 5.00%–5.10% | 高于 5.10%；或跌破 4.70% 同时股市大跌（增长恐慌） |

**三种情景的预演**

- **🟡 震荡（39%，主情景）：** Oracle 给出“订单很多、现金流还要几个季度”的答案，股价大幅波动但指数消化；Micron 指引强，把半导体从低点拉回；BoJ 照预期。市场逻辑：融资问题被限定在少数借款人身上，大厂支出照旧。谁强：医疗、必需消费、现金流自给的大公司；谁弱：neocloud、AI 电力和工业、靠发债的借款人。我的看法：周内 ±2% 的来回属于这个情景，不代表趋势。
- **🔴 看跌（34%）：** Oracle 上调支出或承认需要更多融资，CDS 再走阔 → neocloud 和供应商一起下跌 → high yield 开始跟着走阔 → BoJ 偏鹰让日元套利仓位平仓，减仓变成跨资产。谁跌得多：半导体、AI 电力和工业、银行、小盘；相对抗跌：必需消费、医疗；SPLV 的保护要看公用事业这类利率敏感股，不能指望太多。
- **🟢 看涨（27%）：** 拨款通过，Oracle 打消融资疑虑，Micron 超预期且股价认账，PPI 温和，VIX 回落带动机械性回补。谁强：本周跌最多的半导体、小盘、银行。我的看法：从 −10% 附近反弹 1.5% 以上并不罕见，但要 Oracle 先过关。

**为什么是这些概率**

- 起点：普通一周（按年化 16% 波动粗估，没回测），S&P 500 落在 ±1.5% 内约一半，两边各约四分之一。
- 调整一，波动：VIX 26.23 对应一周约 3.6%，打 85 折约 3.1%；±1.5% 内降到约 37%，两边各约 31%（简化正态模型）。
- 调整二，方向：融资担忧没解、动量向下、加息中的 Fed 托底弱 → 看跌 +3、看涨 −3，约 28 / 37 / 35。
- 调整三，缓冲：大跌后 VIX 往往回落、Micron 和 Oracle 的预期门槛已压低（ORCL 今年已跌约一半）→ 震荡 +2、两边各约 −1。得到 27 / 39 / 34。
- 和昨天的 21 / 49 / 30 比：两头都变大，因为波动升了；看跌仍高于看涨。

**什么情况会改概率**

1. Oracle 不需新增融资且有带日期的 CDS 读数回到 384.87bp（12/4 记录）以下：看涨 +10。反过来，上调 capex 或评级行动：看跌 +12。
2. high yield 到 3.8%：看跌 +10。
3. VIX 收盘超过 30：看跌 +5（同时留意超卖反弹，两头都放大）。
4. 又一个大型数据中心项目或贷款暂停：看跌 +5。
5. USD/JPY 一周跌超 3%（日元急升）：看跌 +8。
6. Fed 官员明确暗示 1 月可能暂停：看涨 +6。

**更正：** 12/9、12/10 两版日报和 12/9 的 Source Notes 认为 Sheet 的 10 年期（12/7、12/8 都是 5.004%）没刷新，并用 12/8 表外 5.03% 算日变动。Fed H.15 显示 12/4、12/7、12/8 官方值都是 5.01%（[H.15](https://www.federalreserve.gov/releases/h15/)），Sheet 当时基本是对的。对结论没有影响。

**审计跟进：** 审计 10 项我逐项重新核对：3 项采纳（E2、O1、O3），5 项部分采纳（E1、E3、O2、W1、W3），1 项主体不采纳（W2，只采纳 Bitcoin 那一半），1 项只记录（W4）。E1（利率日变动）部分采纳：13:59 的 Sheet 读数不是收盘、要标出来，这点对；但我能打开的 AP 收盘稿写 10 年期 4.92%、“where it was late Wednesday”，TheStreet 的 −5.2bp 我打不开，所以写成“持平到 −5bp”，主判断“利率不是扳机”不变，“长债也没怎么涨”改成“国债没被卖”，2 年期写约 4.76%。E2（Oracle CDS）采纳：我搜到的带日期值仍只有 12/4 的 384.87bp，所以从“已发生”里删掉，检查点和信号表改成 384.87bp。E3（$69B）部分采纳：Reuters（Business Standard）和 Forbes（Yahoo）两家都写“more than $69 billion in planned capital investment”，不是写错；它是全园区口径，约 $30B 是 Anthropic 这一期要融的钱（Bloomberg 经 Cryptonomist），两个数按口径并列。O1（宽度和板块）采纳：AP 确认近 95% 成分股下跌，和 29 / 474 一致；板块数字来自 TheStreet，我打不开，标“经审计”；但 AP 说这是近三周最差的一天（11/5 曾跌 4.4%），所以不写“今年最差”。O2（Nscale 期限、出售）部分采纳：分阶段暂停和 Anthropic 的终止权我在 Reuters、Forbes 读到了；2 月期限只有 Telegraph（经审计），出售园区只有 Jin10 转述 FT，都标了来源级别后写进 1b 和下周事件表。O3（TSMC）采纳：TSMC 12/10 的 6-K 确认 NT$561.9B、同比 +63.5%、环比 −4.3%，写进 1b“没变的”。W1（CPI 标记）部分采纳：保留 🔻，因为核心确实低于 +0.3% 共识、市场没按通胀交易；但标题和判断改成“轻微缓解”，写出 shelter、核心同比 2.9%、范围变广（经审计）这些反证，“我错了，如果”加 PCE 范围。W2（黄金幅度）不采纳：Kitco 收盘稿现货金 −3.91% 到 $3,681.70（16:51），USA Today 15:00 读数 −3.30%，和 GLD −4.13% 一致；TheStreet 的 −1.5% 可能是早盘或别的合约，所以“黄金一起跌”保留并加上现货数；Bitcoin 采纳 AP 的“跌破 $48,000”。W3（来源升级）部分采纳：当日行情加上 AP、Kitco，Anthropic 解禁我读到 Crypto Briefing（最多 3.03 亿股、12/15），删掉“单一来源”；Fed 资本新规的 political.org 我打不开，细节标“经审计”；AroundPrague、Unbiased Headlines 只在没有替代时保留。W4（情景命名）只记录，请 Will 在 Instructions 里统一。另外我自己补了 neocloud 收盘幅度（Forbes 页面快照 CRWV −7.15%、NBIS −10.44%）和 Monarch 规划 8 GW。数字核对：本周至今 −3.43%、距高点 −9.9%、NVDA 本周 −9.5%、SPLV −3.38%、P/E 换算 16.7、16.5 倍、盈利收益率 6.07% 和对 10 年期 +1.14pp（用 TheStreet 收盘值是 +1.16pp）、$402.64 下 17.5 倍、VIX 隐含一天 1.65% 和一周 3.6%–3.7%、±1% 和 ±1.5% 点位、W49 口径要涨 2.0%、昨天口径要涨 1.45%、正态模型 52% 和 37%、Brent 到 $100 +10.9%、OpenAI 15 倍，我用 Python 复算，全部和正文一致；两组概率都加到 100%。

<details>
<summary>Sources</summary>

- `Drafts/2026-12-11/Data Snapshot.md`（Google Sheet，12/10 17:02 ET）；`Drafts/2026-12-05`、`2026-12-08`、`2026-12-09`、`2026-12-10` 的 Data Snapshot（前几日收盘）
- `Drafts/2026-12-11/News Summary.md`（Jin10，12/10 00:30–17:50 ET）；`code/data/jin10/2026-12-10.md`（盘中时间线、基金经理调查）
- `Drafts/2026-12-11/watchlist.md`（12/10 18:15 ET）：capex、云增速、free cash flow、private credit、Oracle CDS 历史值、触发线
- `Reports/2026-12-10/US Market Report.md` 及其审计、Source Notes；`Reports/2026-12-08`、`2026-12-09` 日报（抽读）；Weekly Report 2026-W49
- 审计：`Drafts/2026-12-11/US/US Market Report Audit.md`；来源核对：`Drafts/2026-12-11/US/US Source Notes.md`
- 当日行情：[AP 经 Spectrum（16:29 收盘版）](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)；[AP 经 BNN Bloomberg（14:12 版）](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)；[TheStreet 收盘稿](https://pro.thestreet.com/market-commentary/no-fed-put-and-no-relief-from-cpi-sink-stocks-as-ai-worries-mount)（经审计）；[Kitco：黄金](https://www.kitco.com/news/article/2026-12-10/gold-plunges-nearly-4-silver-drops-8-amid-fed-fears-and-equity-selloff)；[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/10/stock-market-today-dec-10-stocks-tumble-as-hot-inflation-data-and-ai-spending-doubts-weigh-on-markets/)；[Vista Partners](https://vistapglobal.com/stock-market-today-december-10-2026-dow-falls-1587-points-as-sticky-cpi-a-hawkish-fed-and-ai-funding-worries-rattle-wall-street-aapl-ant-avgo-bmy-cat-cost-eprx-googl-modd-nvda-psky/)；[AroundPrague](https://aroundprague.cz/en/news/us/why-the-stock-market-fell-today-dow-plunges-1-587-points-nasdaq-drops-3-as-fed)；[Fox Business](https://www.foxbusiness.com/markets/stocks-12-10-2026)
- AI 融资：[Cryptonomist：Nscale](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)；[Forbes 经 Yahoo：neocloud 融资](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)；[Factum](https://thefactum.ai/articles/e6e1b05f-1bc5-4397-b7da-53304484f50f)（自动生成新闻，单一来源，只用营收数）；[TSMC 11 月营收 6-K](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)；[Crypto Briefing：Anthropic 解禁](https://cryptobriefing.com/anthropic-lock-up-expiration-december-15/)；[TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)；[Business Standard（Reuters）](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)；[Yahoo：Nscale](https://finance.yahoo.com/technology/article/nscale-begins-managed-ramp-down-at-data-center-anthropic-promised-45b-toward-160310846.html)；[Crypto Briefing：OpenAI](https://cryptobriefing.com/guggenheim-openai-commitments-funding-ipo/)；[24/7 Wall St. 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/openai-burning-45-billion-80-142820943.html)；[TLDR：Oracle 预览](https://tldrdailynews.com/news/business/business/oracle-earnings-set-for-dec-14-amid-record-options-volatility-rh1bnzzphz)（AI 辅助汇编，二手）
- 财报：[Costco（StockAnalysis）](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)、[StockTitan](https://www.stocktitan.net/news/COST/costco-wholesale-corporation-reports-first-quarter-fiscal-year-2027-4f3ih522jjab.html)；[Ciena 公告](https://www.sec.gov/Archives/edgar/data/0000936395/000162828026078279/ex9912026q4earningspressre.htm)；[Benzinga](https://www.benzinga.com/markets/earnings/26/12/64049227/ciena-stock-tanks-after-earnings-miss-what-an-128-million-inventory-charge-means-for-investors)；[Micron 财报日期](https://finviz.com/news/425476/micron-technology-to-report-fiscal-first-quarter-results-on-december-17-2026)；[FactSet 12/4](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)
- 数据和利率：[BLS CPI](https://www.bls.gov/news.release/pdf/cpi.pdf)；[Fed H.15](https://www.federalreserve.gov/releases/h15/)（到 12/8；10 年期 TIPS 2.88%，12/8，旧）；[Trading Economics 2 年期](https://tradingeconomics.com/united-states/2-year-note-yield)；[Equibles high yield](https://equibles.com/economicdata/bamlh0a0hym2)；[FRED CCC](https://fred.stlouisfed.org/series/BAMLH0A3HYC)；[Freddie Mac](https://www.freddiemac.com/pmms?newTab=1)
- 政策和日历：[Roll Call](https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill)；[Yahoo：本周日历](https://finance.yahoo.com/economy/policy/articles/fed-decision-cpi-key-economic-212327801.html)；[下周日历](https://letterstoayounginvestor.substack.com/p/weekly-economic-calendar-december)；[investingLive：BoJ](https://investinglive.com/central-banks/boj-tells-tokyo-it-will-lift-rates-to-1-5-next-week-with-2-in-sight-by-june/)；[Startup Fortune：密码风险](https://startupfortune.com/house-panel-puts-ai-code-breaking-fears-that-hit-bitcoin-on-the-record-today/)；[Armchair Trader 经 Yahoo](https://uk.finance.yahoo.com/news/encryption-scare-warning-banks-crypto-104004675.html)；[Unbiased Headlines：银行指数](https://unbiasedheadlines.com/article/kbw-bank-index-closes-in-bear-market-down-more-than-21-from-august-peak)
- 自己算的：本周涨跌、距高点、P/E 换算、盈利收益率、情景点位、VIX 隐含波动、概率模型、周报口径换算、OpenAI 承诺对收入的倍数

没查到：我自己能打开的收盘板块表（只有经审计的 TheStreet）；12/10 的 high yield 利差；12/9、12/10 的官方 10 年期和 2 年期收盘（H.15 未更新）；Telegraph 的 2 月期限原文和 FT 的出售园区原文；Oracle CDS 带日期的新值；盘中下跌的单一触发点；AAII 最新读数；参议院终票结果；12/10 众议院密码风险听证的内容；Micron 本季共识。

</details>

Status: complete
