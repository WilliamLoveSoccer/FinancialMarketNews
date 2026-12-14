# US Source Notes - 2026-12-15

写于 2026-12-14 约 18:35–19:30 ET（S3 run，D = 2026-12-15）。对象：`Reports/2026-12-15/US Market Report.md`。

依据：Data Snapshot 2026-12-15（12/14 18:18 ET 读表，Status: complete）、News Summary 2026-12-15（金十，窗口 12/14 00:08–18:03 ET，Status: complete）、repo 金十文件 `code/data/jin10/2026-12-14.md`、`Reports/2026-12-14/US Market Report.md`，以及本次自己搜索并打开的英文来源。时间均为 ET，除非另注。

## 自查一：数字核对（对快照或来源）

| 数字 | 报告写法 | 核对 | 结果 |
| --- | --- | --- | --- |
| S&P 500 | 6,984.58，−1.15%，−81.6 点 | 快照 6984.58 / −1.15；6,984.58 ÷ 7,066.17 − 1 = −1.155%；CEO Economy −81.59 | 一致 |
| Nasdaq、Dow、IWM、VIX、DXY、GLD、NVDA、ORCL、SOXQ | 见市场总结 | 快照逐行 | 一致 |
| 离 10/6 高点 −10.67% | 6,984.58 ÷ 7,818.93 − 1 = −10.67% | CEO Economy 10.67%；TheStreet、The Company Chronicle 10.7% | 一致 |
| 10 年期约 4.86%，约 −2bp | TNX 48.59，−0.49% → 前值 48.83 → −2.4bp | CEO Economy 4.86%（−2bp）；TheStreet 4.85%（−5bp，基准不同） | 一致（注明口径） |
| Nvidia 前收 $127.53 | 123.62 ÷ (1 − 0.0307) = 127.54 | 上一份日报 $127.53 | 一致 |
| Oracle 前收 $97.18 | 98.60 ÷ 1.0146 = 97.18 | 上一份日报 $97.18 | 一致 |
| VIX 前值 23.25 | 24.61 ÷ 1.0585 = 23.25 | | 一致 |
| VIX 对应一天约 1.55% | 24.61 ÷ √252 = 1.550% | | 一致 |
| 盘中高点到收盘约 −2% | 6,984.58 ÷ 7,127 − 1 = −2.0%；7,127 ÷ 7,066.17 − 1 = +0.86%（TheStreet“as much as 0.9%”） | | 一致 |
| 市值加权比等权多跌约 0.35 点 | −1.15 − (−0.8) | | 一致 |
| forward P/E 约 16.45 | 16.6 × 6,984.58 ÷ 7,046.57 = 16.45 | | 一致 |
| 盈利收益率 6.08%；差 1.22 / 3.3 | 1 ÷ 16.45 = 6.08%；− 4.86 = 1.22；− 2.79（12/11）= 3.29 | | 一致 |
| 利润下调 5% 后约 17.3 倍 | 16.45 ÷ 0.95 = 17.32 | | 一致 |
| bear market 线约 6,255，还要跌约 10.4% | 7,818.93 × 0.8 = 6,255.1；6,255.1 ÷ 6,984.58 − 1 = −10.4% | | 一致 |
| 11/20 低点以上约 1.1% | TheStreet 原文 | 6,984.58 ÷ 1.011 ≈ 6,909（推算，未单独核对） | 沿用原文 |
| 目标价下调 10%–39% | 950/1,550 −38.7%；180/280 −35.7%；1,080/1,200 −10%；1,200/1,400 −14.3% | 金十 | 一致 |
| Oracle 发股价 $116，今天亏约 15% | 98.60 ÷ 116 − 1 = −15.0% | 8-K | 一致 |
| Oracle RPO −$26B | 638 − 664 | 8-K（638）；StockAnalysis（664） | 一致 |
| Oracle 过去四季 FCF 约 −$43B | web-fetch 按 8-K 季度表加总（Q3 FY26–Q2 FY27）：−43.2 | 未逐季手工复算 | 标“我方算术” |
| 收盘 2s10s 约 14bp | 4.86 − 4.72 | 两个来源的收盘价相减 | 标“我方算术” |

## 自查二：关键说法对原始来源（本次核对，10 项）

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | S&P 500 收 6,984.58 −1.15%，Dow 48,499.55 −1.01%，Nasdaq 23,308.75 −1.18%，Russell 2000 2,620.58 −0.97% | [CEO Economy](https://ceoeconomy.com/article/nyse-market-close-2026-12-14)（17:30 ET）；[The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-sp500-back-in-correction-banks-slide-oracle-december-14-2026)（16:43 ET）；快照 | 一致 |
| 2 | S&P 和 Dow 进 correction：−10.67%（7,818.93，10/6）、−10.76%（54,349.12，8/5） | CEO Economy；TheStreet Pro “10.7% below its Oct 6 record” | 一致 |
| 3 | 早上涨最多约 0.9%（约 7,127），约 11:30 加速下跌，下午守 7,000、尾盘跌破、收在低点附近 | [TheStreet Pro](https://pro.thestreet.com/market-commentary/an-early-rally-fades-and-the-sp-500-extends-its-worst-december-start-since-2018)（17:48 ET）；The Company Chronicle “up nearly 1% at its high”；金十 11:47“标普500指数转跌” | 一致（时间点只有 TheStreet 和金十） |
| 4 | 收益率下降、曲线变平：10 年期 11/5 以来最低、30 年期 8 月下旬以来最低；2s10s 两年最窄 | TheStreet Pro（10Y 4.85% −5bp，30Y 5.23%）；CEO Economy（2Y 4.72%、10Y 4.86%、30Y 5.24%）；[WSJ 经 Yahoo](https://finance.yahoo.com/economy/policy/articles/u-two-10-yield-spread-095000016.html)（2s10s 两年低点 11.2bp，Tradeweb，欧洲中午）；金十 11.7bp | 一致。当天原因“不是怕利率上升”这一点靠它：收益率确实降了，原因说法和市场走势对得上 |
| 5 | 1 月加息约 83%；到 3 月累计 50bp 53.0% | 金十（CME FedWatch 17:05 ET）82.7%；TheStreet Pro 83%（之前 80%）；WSJ 经 Yahoo 写 LSEG 83%、3 月完全定价 | 一致（三个来源，其中两个独立于金十） |
| 6 | Musalem：“a few more rate increases”，“more work through the spring”，“financial conditions are not restrictive”，“persistent and broad-based” | [Reuters 经 Yahoo](https://finance.yahoo.com/economy/policy/articles/feds-musalem-tells-cnbc-interest-144016582.html)（12/14 06:40 PST）；[Quartz](https://qz.com/musalem-st-louis-fed-rate-hikes-spring-121426) | 一致。金十写“核心通胀接近 3.5%”，英文来源只说离 2% 约 1.5 个百分点，报告没写 3.5% |
| 7 | 板块：Utilities +0.8% 领涨，Tech −2.0%，Comm −1.8%，Materials −1.8%，Financials −1.2%；8/11 跌 | TheStreet Pro；The Company Chronicle：“Nine of the 11 SPDR sector funds fell … Utilities rose 0.8%” | Utilities 一致；跌的家数 8 对 9、Consumer Discretionary +0.4% 对 +0.1% 有出入，报告用 TheStreet 并在 Sources 注明 |
| 8 | Oracle：收入 $22,089M +38%，non-GAAP EPS $2.04，GAAP $1.58，OCI $10,037M +146%，RPO $638B，capex $30,825M，FCF −$24,418M，FY27 capex $90–95B，Q3 指引，$20B 融资，$25B/$40B/$45B，负债 $134.9B | [Oracle 8-K Ex 99.1](https://www.sec.gov/Archives/edgar/data/0001341439/000119312526495937/orcl-ex99_1.htm)（12/14）；预期 $21.32B / $1.89 / Q3 $2.02 来自 [StockAnalysis](https://stockanalysis.com/news/orcl-q2-fy2027-earnings-beat) 和 Investing.com；上季 RPO $664B 来自 StockAnalysis 和上一份日报 | 一致 |
| 9 | high yield 利差 3.80%（12/11），3.76%（12/10），3.55%（12/4） | [FRED](https://fred.stlouisfed.org/graph?graph_id=1255293)：最新 2026-12-11 3.80，页面更新于 12/14 9:16 CST，下次发布 12/15 | 一致。11 月下旬 3.77% 沿用上一份日报（本次页面上看不到） |
| 10 | Nvidia −3.07%、2025 年 5 月以来最低收盘；SOX −3.07% 到 8,886.08 | 快照（$123.62，−3.07）；TheStreet Pro（−3.1%，“lowest close since May 2025”）；CEO Economy（SOX） | 一致 |

另核：伊朗称打击科威特 Ali Al Salem 基地（[The Defense Post](https://thedefensepost.com/2026/12/14/iran-hit-us-drone-center/)，[Al Jazeera](https://www.aljazeera.com/news/2026/12/14/why-has-iran-struck-kuwaits-airbase-again)）——科威特只说在应对无人机，美方没回应，一致；油价早盘 +1.2–1.5%（[The National](https://www.thenationalnews.com/business/energy/2026/12/14/oil-prices-today-hormuz-attacks/)、[Quartz](https://qz.com/oil-climbs-four-month-lows-houthi-attacks-saudi-121426)），Brent 结算 $84.78（The Company Chronicle、金十），一致。

## 失败或可疑的来源

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| Fed H.15、TIPSYield、StockMarketWatch bonds | 12/11、12/14 的收益率、real yield | 抓取工具拒绝（PROVENANCE_REQUIRED） | 12/14 real yield 写“没查到”，用 12/11 的 2.79% 并标日期 |
| Treasury 每日收益率曲线（home.treasury.gov） | 官方 12/14 曲线 | 页面靠 JavaScript 加载，读到空壳 | 用快照 TNX 加两篇收盘稿 |
| CNBC（Oracle 财报、Musalem） | 原文 | 客户端错误 | 用 8-K、Reuters 经 Yahoo、Quartz 代替 |
| Swingfolio 12/14 收盘稿 | 收盘细节 | 客户端错误 | 不用 |
| AP（Local10）、WTOP、StockMarketWatch digest | 收盘稿 | 客户端错误 / robots.txt | 用 BNN Bloomberg 的 AP 中午版 |
| Wisevoter 两篇 | 收盘、板块 | 可读但与其他来源冲突（“11 个板块全跌超 1.5%”、Nvidia −1.8%、SOX −1.1%），自称取材 Crypto Briefing | 判定不可靠，不用 |
| Unbiased Headlines | correction、利差 | 聚合站，利差说法只来自 ZeroHedge | 只作为“四大指数都在 correction”的旁证，不单独引用 |
| Investing.com（Oracle） | 盘后涨幅、指引 | 盘后 +0.57% 与 $99.34 自相矛盾；说 EPS 指引“上调”与 8-K 不符 | 盘后取区间；指引用 8-K；RPO 下降原因（出口规定）作为管理层说法引用 |
| 金十 15:39 Blanche “针对 NVIDIA 的多项调查正在进行” | 当日说法 | 英文来源（[Bloomberg Law 12/2](https://news.bgov.com/artificial-intelligence/doj-isnt-investigating-nvidia-over-chip-sales-blanche-says)、[12/6](https://news.bgov.com/us-law-week/dojs-blanche-says-no-evidence-huang-nvidia-committed-crime-1)、Unite.AI 12/6）说的是 Nvidia“不是调查对象”、调查针对其他公司；没找到 12/14 的英文原话 | 判定可疑，不采用，正文说明 |
| Bloomberg Law、IBTimes 的 Musalem 文章 | 今天讲话 | 都是 11/17 的旧讲话 | 只用于说明“和 11/17 说法一致” |
| JKN Nvidia 文章 | 今天的 Nvidia | 是 12/11 的旧稿 | 不用 |
| CryptoBriefing、FourWeekMBA（ANT 解禁） | 解禁规模、价格 | 都是 11 月下旬的旧稿；3.03 亿股一致 | 只用解禁股数（与上一份日报一致） |

## 新来源（本次首次使用）

- CEO Economy（收盘数据，带精确点数和距高点百分比，与快照一致）——可继续用作收盘数据的第二来源。
- The Defense Post、Al Jazeera（中东军事说法，会写明“无法独立核实”）。
- Quartz（Musalem、油价）。
- Oracle 8-K（SEC）——公司财报一律优先用 8-K。

## 只来自金十（repo 内）的内容

卖方目标价（BofA、Morgan Stanley、Wedbush）、J.P. Morgan“近一半新增利润”、Anthropic 至少九家首次覆盖、Cloudflare $86 亿协议、商务部芯片全球许可规则、Warren 等参议员致函、约 80 家政府机构遭攻击、USPTO 入侵、OPEC 月报、沙特 11 月产量、Fed 储备管理购债和 Barclays 预计、First Abu Dhabi Bank 流动性说法、CME FedWatch 82.7% 和 3 月概率、3 个月和 6 个月国库券拍卖、Trump G20 讲话、Cook 听证相关、越南和印度协议细节、WTI 结算 $77.52、现货金和白银、日本短观、加拿大 CPI、Amundi 5y5y、Icahn 债券、巨灾债券、OpenAI 德州数据中心、AWS 新加坡、SK Hynix 日本、Samsung HBM4E、Oracle CFO 关于利润率、预付款、合同移除和 OpenAI 的说法、三巫日规模和 Citadel、明天的数据和讲话日程。

## 匹配情况小结

- 快照与收盘稿：指数、Nvidia、Oracle、VIX、DXY 全部一致。
- 金十与英文来源：Oracle 财报数字、收盘点位、FedWatch、Brent 结算、Musalem 的大意一致；Blanche 一条不一致（见上）。
- 当天原因的四个支点（早盘涨幅和时间、收益率下降和曲线变平、1 月加息概率、板块结构）都有至少一个独立于金十的英文来源；“约 11:30 的网络攻击报道”只来自 TheStreet 转述 Briefing.com，所以正文没把它当成原因，只当成时间上的巧合。

Status: complete
