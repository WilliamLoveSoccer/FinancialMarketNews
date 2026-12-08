# US Source Notes - 2026-12-08

重写版，写于 2026-12-07 约 21:35–22:30 ET（S5，D = 2026-12-08）。对象：重写后的 `Reports/2026-12-08/US Market Report.md`。19:20 ET 那一版终稿按 Will 的要求删掉，按更新后的 Instructions（commit 4c6a4c9）重写。依据：草稿（S3，Status: complete）、审计（S4，Status: complete）、19:20 ET 那次 S5 的核对记录（本文件的上一版，标“19:20 核对”），以及这次我自己重新打开或搜索到的来源（标“本次核对”）。审计已核对、两次 S5 都没重开的来源标“经审计”。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [CNBC 12/7 直播页](https://www.cnbc.com/2026/12/07/stock-market-today-live-updates.html) | 晚间指数期货读数（审计 O3） | client_error（19:20 和这次都失败） | 用 Crypto Briefing 20:23 ET 引 CNBC 的文字描述 |
| [The Company Chronicle：The Nightcap 12/7](https://thecompanychronicle.com/story/the-nightcap-december-7-2026) | 晚间期货、FedWatch、Toll 盘后 | client_error | 只见搜索标题（“futures flat… priced 96% for a hike, Toll Brothers off 10%”），标题数字不进终稿 |
| [Morningstar：How to Navigate the Shutdown-Affected November CPI Report](https://www.morningstar.com/economy/how-navigate-shutdown-affected-november-cpi-report) | WSJ 调查 | client_error（两次都失败） | 改读 Morningstar 转载的 Dow Jones 调查原文，读到了 |
| fattail、Wisevoter 3 年期稿、NY Fed 12/7 新闻稿（本次） | 复核 19:20 那次的证据 | 抓取工具拒绝（URL 不在可读集合内），搜索也没再找到这几页 | 沿用 19:20 核对结果，终稿注明“这次没重开” |
| [Star-Advertiser 转载的 Reuters 收盘稿](https://www.staradvertiser.com/2026/12/07/breaking-news/wall-street-drops-as-ai-growth-worries-mount-tesla-tumbles/)（19:20 核对） | 涨跌家数、费城半导体收盘（审计 W4） | robots 拒绝 | 保留单一来源标记 |
| [CNBC：Lilly retatrutide](https://www.cnbc.com/2026/12/07/eli-lilly-retatrutide-zepbound-trial.html)（19:20 核对） | 试验数据 | client_error | 改用 GuruFocus（TradingView）和 Lilly 8-K |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| [Wisevoter：WSJ 调查核心 CPI +0.2%（12/7 14:36）](https://wisevoter.com/world/us/2026/12/07/november-cpi-release-december-2026) | **转述错误**（本次核对） | [Dow Jones 原文经 Morningstar（12/4 14:15 ET）](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)：整体 −0.1%（11 人）、核心 **+0.3%**（10 人）、同比 3.7%（5 人）/ 2.9%（4 人） | 终稿以原文为准，核心 0.3% 当共识；Wisevoter 以后引 CPI 共识要先对原文 |
| 金十 10 月消费信贷 +$6.15B（预期 $14B） | 官方发布只有金十 | [G.19 current PDF](https://www.federalreserve.gov/Releases/G19/current/g19.pdf) 本次抓到的是 12/7 06:48 ET 的缓存，“Release Date: November 6, 2026”，最新月份 9 月（年化 6.4%，年化流量 $334.1B） | 终稿标“只有 Jin10，未经官方核实”，不让论证依赖它（审计 E2 后半） |
| 金十 FedWatch “12/7 17:03 ET” 94.6% / 5.4% | 和 CME 12/4 页面数字完全相同 | [CME 12/4](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html)；TokenPost 12/7 早盘 94.3%（经 watchlist）；Reuters 经 Kitco 早盘稿：1 月再加约 65%（CME FedWatch，没写读数时间） | 终稿写“约 94–95%”，金十读数注明时间戳存疑（审计 W5） |
| 费城半导体 −3.96%（thelibraryestate 的 AP 转载） | 页面打不开 | 本次读到的 Reuters 经 Kitco 是早盘稿，没有收盘值 | 终稿标“只有一个来源，当作参考” |
| S&P 500 涨跌家数 131 / 350（FXBrokerTrust） | 单一来源 | 两次 S5 都没找到第二来源 | 保留单一来源标记 |
| Oracle 5 年期 CDS 12/7 约 400bp（SYZ、Tilt） | 没有观测时间或数据来源 | 最后可核实的是 12/4 384.87bp（Reuters 经 The Star，经审计） | 终稿不当作已确认 |
| [Crypto Briefing（12/7 20:23 ET）](https://cryptobriefing.com/sp-500-futures-flat-nvidia-tech-selloff/) | 二手转述 CNBC，没有点位；侧栏行情没有时间戳 | 正文：S&P 500 期货 “essentially unchanged Monday evening, CNBC reported”；收盘 “approximately 7,222.56”（和 Snapshot 7,222.54 差 0.02） | 只用文字描述，不用它的数字 |
| 金十 “1 月起民主党控制国会” | 原文只说参议院 | 审计查的金十原文（`code/data/jin10/2026-12-07.md`） | 终稿写“参议院换成民主党多数 (Jin10)，众议院没核实” |
| Helious 3 年期页面（19:20 核对） | 页面里有面向 AI 代理的推广段落 | 只取标售数字 | 只当第二来源 |
| strongbuyanalytics、Trading Economics 期货稿（19:20 核对） | 占位符读数 / 旧稿 | — | 不用 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/7 收盘 | S&P 500 7,222.54（−1.02%）、Nasdaq 23,826.04（−1.49%）、VIX 23.26（+7.34%）、TNX 50.04（5.004%）、NVDA 130.87（−5.72%）、ORCL 94.80（−2.79%）、SPLV 77.68（−0.56%）、DXY 104.68（−0.25%） | 同 | Data Snapshot 2026-12-08；本次逐项比对；130.87 / 0.9428 = 138.81（12/4 收盘） | 一致 |
| 12/4–12/7 | 本周至今 −1.02%；两天累计 −2.47%（终稿写约 2.5%） | 同 | Python 复算 | 一致 |
| 12/7 → 12/11 | 新口径界线：7,222.54 × 0.985 = 7,114.2，× 1.015 = 7,330.9（终稿写约 7,114 / 约 7,330）；7,114 相对 12/4 收盘 −2.51%；7,150 相对 12/7 收盘 −1.00% | 同 | Python 复算 | 一致 |
| 12/7 | 本周概率模型：VIX 23.26 → 四天 σ 2.93%，85 折 2.49%；漂移 0 时 ±1.5% 内 45.3%、两边各 27.4%；漂移 −0.2% 时 看涨 24.7 / 震荡 45.2 / 看跌 30.1；同一分布换回旧口径（12/4 起算）看跌 45.5、看涨 13.5；判断调整后 24 / 43 / 33，加起来 100 | 同 | Python 复算 | 一致 |
| 下周 | VIX 20 时一周 σ 约 2.39%（85 折），±1.5% 内约 46.9%；21 / 47 / 32 加起来 100 | 同 | Python 复算 | 一致 |
| 12/7 | 距 10/6 高点 −7.6%；16.9 倍、EPS −3% / −5% 后 17.4 / 17.8 倍；盈利收益率 5.92%；Brent 到 $100 还差 11.2%；Nvidia 贡献 5.72% × 6.3% = 0.36pp、× 6.1% = 0.35pp | 同 | Python 复算 | 一致 |
| FY26 Q4（12/7 发布） | Toll：diluted EPS $4.11（去年 $4.58），全文无 adjusted EPS；net income $381.4M（$446.7M）；home sales revenue $3.55B（$3.41B）；adjusted 毛利率 25.3%（27.1%），GAAP 23.0%（25.5%）；净签约 $2.11B / 2,217 套（$2.53B / 2,598 套）；backlog $4.81B / 4,097 套（$5.49B / 4,647 套）；FY27 交付 8,500–9,500 套、均价 $1.00–1.01M；CEO “a meaningful slowdown in buyer demand as mortgage rates rapidly increased” | 同 | [Toll 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm)（本次重读）；TokenPost 17:05（19:20 核对） | 一致；审计 E1 成立 |
| 11 月 CPI 预测 | WSJ 调查（原文）整体 −0.1%、核心 +0.3%、同比 3.7% / 2.9%；Continuum 整体 0.0%（0.04%）、核心 0.3%（0.28%）、同比 3.9% / 3.0%、shelter +0.26%（12/5 20:03 UTC 更新）；10 月同比没公布 | 同 | [Morningstar / Dow Jones](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)、[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)（本次核对）；Bloomberg 核心 +0.2%（fattail 经 MUFG）和 Cleveland nowcast 0.21% 是 19:20 核对 | 一致（审计 W1）；WSJ 原文让审计里“两个转述不一致”有了答案 |
| 12/7 | Nvidia 10-Q 截至晚间没提交；期限周三 | 同 | 本次搜索无新 10-Q；[Reuters 经 Kitco（08:54 ET）](https://www.kitco.com/news/off-the-wire/2026-12-07/stocks-fall-nvidia-earnings-fed-meeting)：“has until Wednesday to file its 10-Q” | 一致 |
| 12/7 | Lilly TRIUMPH-5 和股息、回购 | 同 | [GuruFocus 经 TradingView](https://www.tradingview.com/news/gurufocus:4fa858275094b:0-eli-lilly-stocks-move-lower-despite-retatrutide-beating-zepbound-head-to-head/)、[Lilly 8-K](https://www.sec.gov/Archives/edgar/data/0000059478/000005947826000127/lly-20261207.htm)（19:20 核对，本次没重开） | 一致（审计 O1） |
| 11 月（12/7 发布） | NY Fed：1 年 3.5%、3 年 3.2%、5 年 3.0%；失业概率 15.4%；股价一年后更高 38.4%（−1.6pp，均值 39.1%） | 同 | [NY Fed 原文](https://www.newyorkfed.org/newsevents/news/research/2026/20261207)（19:20 核对，本次没重开） | 一致（审计 O2） |
| 12/7 | 3 年期 $58B：4.819%（前次 4.627%）、bid-to-cover 2.74（2.528）、stop-through 0.8bp、indirect 70.2% | 同 | [Wisevoter 14:15](https://wisevoter.com/world/us/2026/12/07/treasury-sells-58-billion-three-year-notes)、[Helious](https://helious.io/news/auc-91282CSB8-2026-12-07/3-year-note-auction-strong)（19:20 核对）；前次 4.627% 本次搜索再见 [investingLive](https://investinglive.com/news/u-s-treasury-sells-58-billion-of-3-year-notes-at-a-high-yield-of-4-627/) 标题 | 一致（审计 E2 前半） |
| 12/7 | 指数、板块、个股、H.15、FRED、GE Vernova、Bloomberg Intelligence、Broadcom 9/2 指引、F-16 误击 | 同草稿 | 审计逐项核对，两次 S5 都没重开 | 经审计 |
| 其他经 watchlist 引用的条目 | FactSet、capex、云增速、CoreWeave、SoftBank、STT GDC、OpenAI、Anthropic、Nvidia 担保 | 同草稿 | 对照 watchlist 2026-12-08 | 和 watchlist 一致；原始来源没重开，审计也列为没核对 |

## 新来源（这次新找到并用进终稿的）

- [Morningstar 转载 Dow Jones：Consumer Price Index Seen Down 0.1% Over Month（12/4 14:15 ET）](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)：WSJ 调查原文，核心 +0.3%，推翻 Wisevoter 的 +0.2% 转述。
- [Crypto Briefing（12/7 20:23 ET）](https://cryptobriefing.com/sp-500-futures-flat-nvidia-tech-selloff/)：晚间期货“基本没变”（引 CNBC）。
- [Reuters 经 Kitco（12/7 08:54 ET）](https://www.kitco.com/news/off-the-wire/2026-12-07/stocks-fall-nvidia-earnings-fed-meeting)：早盘期货 S&P −0.15%、Nasdaq −0.70%；Nvidia 10-Q 期限周三；FedWatch 1 月再加约 65%。
- 19:20 那次新找到的来源（Toll 8-K、TokenPost、Lilly 8-K、GuruFocus、NY Fed 原文、Wisevoter / Helious 标售、economyfacts nowcast、Trefis）继续使用。

## 市场展望换算的依据

- 新规则（commit 4c6a4c9）：本周窗口从最新收盘起算，没有固定界线，表里要写每个情景大致多大幅度，每部分先写加粗的趋势判断。
- 草稿和审计是按旧规则写的（12/4 收盘起算，固定 ±1.5%）。终稿用同一个波动模型在 12/7 收盘上重算，界线按本周波动判断为 ±1.5%，计算见上面“核对一致的来源”里的概率模型一行。换回旧口径约 14 / 41 / 45，和草稿的 15 / 41 / 44 一致到 1 个点左右，说明看法没变，只是换了表达。
- 周报给本周打分时要注意：W49（20 / 45 / 35）和 12/7 终稿（19 / 45 / 36）是旧口径，今天的 24 / 43 / 33 是新口径，不能直接比。

## 给后面步骤的提示

- 引 CPI 等数据的共识时，先找 Dow Jones / WSJ 调查原文（Morningstar 的 dow-jones 新闻栏目能读到），不要用二手转述。
- 审计和上一版 Source Notes 里的链接常常不能直接读；先用搜索把同一页找出来，再读。
- Fed G.19 的 current 页面抓到的是早上的缓存；10 月数字要等能读到 12/7 版再用。
- 收盘后的英文期货读数仍然难找：CNBC 直播页和 Company Chronicle 都读不到。S6 读 Sheet 的盘中价时注意 23 小时交易的夜盘流动性。
- 情景名：Direction call 已改成 看涨 / 震荡 / 看跌，但 Language 一条仍写 牛市 / 震荡 / 熊市，后续步骤（watchlist、S7、周报）引用时注意对应关系。

Status: complete
