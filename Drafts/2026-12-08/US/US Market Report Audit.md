# US Market Report Audit - 2026-12-08

审计对象：`Drafts/2026-12-08/US/US Market Report - Draft.md`（S3，最后一行 `Status: complete`）。审计时间：2026-12-07 约 19:00–19:30 ET（周一晚，D = 12/8 周二）。12/7 美股正常交易，没有休市问题。读过：草稿、`Instructions/US Market Report Instructions.md`、`Instructions/Getting Market Data Instructions.md`、`Drafts/2026-12-08/Data Snapshot.md`、`Drafts/2026-12-08/News Summary.md`、`Drafts/2026-12-08/watchlist.md`、Weekly Report 2026-W49 和 12/7 US 终稿（只用来核对上周和昨天的概率）、repo 里 12/7 的 Jin10 文件（只用来核对草稿标 (Jin10) 的条目）。原始来源用英文网页核对，见“来源核对”。

## 结论：修改后通过

草稿的主要数字（指数收盘、个股、广度、板块、H.15 利率、FRED 利差、NY Fed 调查、Toll Brothers、JPMorgan 对 GE Vernova、Bloomberg Intelligence 的 capex 下调、F-16 误击）都和原始来源对上了，概率算术也能复现。没有会推翻结论的事实错误。要改的有三类：(1) 本周熊市信号用的 CPI 门槛建立在一个有争议的共识上；(2) Toll Brothers 的 EPS 口径写错；(3) 两个官方发布（消费信贷、3 年期标售）只用了 Jin10，违反取数规则。另有几处小的弱点和遗漏。

## 好的地方

- **结构完整，合规。** 四个部分顺序对；5 个必需驱动因素都有一节，且每节都有 今天变了什么 / 市场押注什么 / 我的判断 / 我错了，如果 / 下次检验；市场基本面放第一，四个子部分写满，篇幅最大。剩 4 个交易日，本周展望写全版、下周写短版，符合 Direction call 规则。概率两组都加到 100%。
- **对昨天判断的自我纠错很干净。** 直接写“这个判断到收盘就错了”，并更正了昨天 Synopsys（$3.09）和 Broadcom（$3.45）的 EPS 共识。保留这种写法。
- **概率有可复现的模型。** 我用 VIX 23.26 复算：四天 σ = 23.26 × √(4/252) ≈ 2.93%；熊市线需再跌 0.48%（7,187.61 / 7,222.54 − 1），牛市线需涨 2.55%。正态下约 熊 43 / 震 37 / 牛 19；σ 打 85 折约 熊 42 / 震 43 / 牛 15，和草稿一致。再加 2 个点的判断调整，理由写清楚了。
- **市场基本面的核心判断有证据。** “花钱的涨、卖铲子的跌”这个分叉被原始数据支持：通信服务 +1.7% 是唯一上涨板块，科技、工业、可选消费各 −2.2%（Unusual Whales 收盘稿），Meta +4.01%、MSFT +1.90% 对 Micron −6.7%、SanDisk −11.35%（FXBrokerTrust、StockTitan）。草稿也主动承认 Meta 当天有自身利好，没有把一天的分叉读过头。
- **不确定的东西标得诚实。** Oracle CDS 约 400bp 两处报道都标“未确认”，并退回到可核实的 12/4 384.87bp（Reuters/The Star 原文核对一致）；Nvidia 权重标“11/10，旧”；Microsoft −11%、Amazon −2% 标“对应年份不清楚”（原文确实没写期间）。
- **利益声明到位。** 1b 对 Anthropic / OpenAI 的利益冲突有明确声明，并给出用 Broadcom、Oracle 检验的办法。

## 审计发现

### 错误

**E1. Toll Brothers 的 $4.11 是 GAAP diluted EPS，不是 adjusted EPS。**
- 原文（1a 和 重要新闻解读）：“adjusted EPS $4.11 低于 $4.85” / “adjusted EPS $4.11 对共识 $4.85”。
- 证据：公司 8-K 新闻稿写的是 Q4 “$4.11 per diluted share”（去年同期 $4.58），新闻稿没有单列 adjusted EPS；adjusted 只用于毛利率（25.3% vs 27.1%）。[Toll Brothers 8-K Ex.99.1, 12/7](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm)
- 影响：小。去年 Q4 GAAP 和 adjusted 都是 $4.58，大概率这季也接近，“不及预期”的结论不变。但口径写错会让 S5 的数字核对出错。
- 修改：改成“diluted EPS $4.11（GAAP；去年 $4.58），共识 $4.85（Investing.com）”。其余 Toll 数字都对上了，可以保留：home sales revenue $3.55B、净签约 $2.11B / 2,217 套（去年 $2.53B / 2,598 套）、backlog $4.81B（去年 $5.49B）、FY2027 交付 8,500–9,500 套、均价 $1.00–1.01M、CEO 原话 “a meaningful slowdown in buyer demand as mortgage rates rapidly increased”。盘后跌幅可补 Unusual Whales 的 −7.4%（16:51 ET，$133.98）。

**E2. 违反取数规则：两个官方发布只用了 Jin10。**
- 原文：“10 月消费信贷 +$6.15B，远低于预期 $14B (Jin10)”（重要新闻解读、第 5 节）；“3 年期国债标售……得标 4.819%，bid-to-cover 2.74 (Jin10)”（第 3 节）。
- 规则：`Getting Market Data Instructions.md` 写明官方发布从官网取，Jin10 只能用作发布的 consensus 和 prior，或同日金价、油价的初值。
- 证据：消费信贷 12/7 15:00 由 Fed G.19 发布；我读到的 G.19 current 是 11/6 的旧缓存（9 月数据），没拿到 10 月原文，所以无法确认 $6.15B。3 年期上次标售 4.627% / 2.53 倍与 Jin10 给的前值 4.63% / 2.53 一致（[investingLive](https://investinglive.com/news/u-s-treasury-sells-58-billion-of-3-year-notes-at-a-high-yield-of-4-627/)），本次结果没有核对到英文原文。
- 影响：中低。消费信贷是第 5 节“增长端变弱”的三条证据之一，也被用来呼应 Toll 的需求变弱。
- 修改：消费信贷用 [Fed G.19](https://www.federalreserve.gov/Releases/G19/current/g19.pdf) 12/7 版的 10 月数字。注意 G.19 表里是年化流量，$6.15B 若是月度变化约等于年化 $74B、约 1.4%，要用同一口径写；Jin10 的 $14B 只能当 consensus。3 年期用 TreasuryDirect 的 12/7 结果公告（或 investingLive 当天的标售稿）。拿不到就标“只有 Jin10，未经官方核实”，并且不让论证依赖它。

### 遗漏

**O1. 礼来（LLY）的大新闻没提。** 新闻摘要有两条：retatrutide III 期头对头试验减重效果优于 Zepbound（停药率 7.9% vs 3.9%），季度股息上调 15%，授权 $30B 回购。LLY 是 S&P 500 权重前十的公司，医疗板块当天持平（Unusual Whales），而草稿在熊市剧本里把“医疗”列为相对抗跌。影响：不改结论，但市场基本面的“盈利与指引”应该提一句非 AI 权重股的支撑。修改：在 1a 加一行，说明 LLY 的数据和回购，以及它为什么没能带动医疗板块（停药率更高）。

**O2. 情绪部分可以用当天的新读数。** 1d 用的是 AAII（12/2，下跌前），并说“散户情绪的最新读数是下跌前的，证明不了已经出清”。12/7 的 NY Fed 调查就有一个新读数：一年后股价更高的平均概率降到 38.4%（−1.6pp，低于 12 个月均值 39.1%），新闻摘要写“降到 5 月以来最低”。[Fox Business, 12/7 16:04 ET](https://www.foxbusiness.com/economy/consumers-expect-inflation-ease-another-concern-growing)。修改：把它加进 1d，作为家庭层面情绪在变差、但还不是投降的证据。这对“还没出清”的判断是加强，不是推翻。

**O3. 隔夜盘读数。** 草稿写“今晚指数期货读数没查到”。12/7 起 NYSE / Nasdaq 开始约 23 小时交易（新闻摘要 04:39；Vista Partners 收盘稿标题），而且新闻摘要提到隔夜流动性很薄（NVDA 夜盘价差是白天的四倍）。修改：S5 在 19:15 后补一个 ES 期货或隔夜盘的读数和时间；如果引用隔夜盘价格，要注明流动性薄，不能当信号。

### 弱点

**W1. CPI 的熊市门槛建立在一个有争议的共识上（直接影响本周概率）。**
- 原文：“WSJ 经济学家调查中值是整体环比 −0.1%、核心 +0.2%，同比 3.7% / 2.9%（经 Wisevoter 转述）”；“核心 0.2% 已经在价格里，所以意外的不对称偏向下行”；事件表里熊市信号是“核心 ≥0.3%”。
- 证据：来源之间对共识说法不一致。
  - Wisevoter（12/7）：WSJ 调查核心 +0.2%。
  - fattail.ai（12/7）引 Dow Jones/WSJ 调查（经 Morningstar 12/4）：核心 **+0.3%**；Bloomberg 调查（经 MUFG 12/7）：核心 +0.2%；两者整体都是 −0.1%。[fattail.ai](https://fattail.ai/november-cpi-forecast-2026/)
  - Continuum Economics（11/20，12/5 更新）：核心 +0.3%（未四舍五入约 0.28%），整体 0.0%。[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)
  - CME（12/4）：consensus 整体持平、核心 +0.2%，没写调查方。[CME](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html)
  - 另外：fattail 和 Morningstar 都说 BLS 没有公布 10 月的同比数（受停摆影响），所以草稿写的“同比 3.7% / 2.9%”是预测值，前值只能用 9 月（整体 3.7%、核心 2.6%）。
- 影响：中。CPI 是本周四个决定性事件之一。如果主流预测分布在 0.2–0.3% 之间，那么核心 0.3% 只是“偏高的符合预期”，不该和 50bp 加息、10-Q 违规放在同一档熊市信号里。草稿“0.3% 的伤害大于 0.1% 的帮助”的不对称论证仍然成立，但幅度被高估了。
- 修改：在第 5 节写明共识分歧（Bloomberg 0.2%、WSJ 0.2% 或 0.3%（两个转述不一致）、Continuum 0.28%），数据标日期；把事件表的熊市信号改成“核心 ≥0.4%，或 0.3% 且 shelter / supercore 加速”，或者至少把 0.3% 改成震荡偏熊。“什么情况会改概率”第 3 条的熊市 65% 以上也只在核心 ≥0.4% 或和 Broadcom 双坏时才成立。WSJ 调查如果能找到原文，以原文为准。

**W2. Nvidia 对指数跌幅的贡献用了旧权重，结论偏高。**
- 原文：“Nvidia 按约 6.3% 的权重（11/10 的读数，旧）只解释指数跌幅里约 0.36 个百分点，大约三分之一。”
- 证据：算术对（5.72% × 6.3% ≈ 0.36pp，约占 −1.02% 的 35%），但 11/10 之后 NVDA 已经大跌（12/4 一天 −7.81%，12/7 收 130.87），权重低于 6.3%。
- 影响：小，方向是让“下跌已经不只是 Nvidia”的结论更强，所以不改结论。
- 修改：用 12/4 收盘的市值或 SPY 最新持仓重算，或者写“不到 0.36pp（权重已低于 11/10 的 6.3%）”。

**W3. 昨天路标的检查用错了时间窗。**
- 原文：“‘NVDA 再跌 5% 以上并带着 Nasdaq 跌超 1.5%，熊市 +5’几乎触发（NVDA −5.72%，Nasdaq −1.49%，差 0.01 个百分点）”。
- 证据：12/7 终稿那条路标写的是“周一常规时段**第一小时**”。第一小时 NVDA 已跌超 6%（新闻摘要 09:32），Nasdaq 上午约 −1.2% 到 −1.3%（Dimsum Daily 上午稿）。按第一小时算也没触发，但理由不同。
- 影响：小，结论（没触发）不变。
- 修改：改成按第一小时检查：“NVDA 条件满足，Nasdaq 约 −1.3%，未触发；收盘 −1.49% 也差 0.01pp。”周报会用这些路标打分，时间窗要对。

**W4. 两个单一来源的数字和低质量站点。**
- 涨跌家数“131 涨、350 跌”只有 FXBrokerTrust 一处，我读到的另外三个收盘稿都没写；费城半导体 −3.96% 来自 thelibraryestate.com（AP 转载），我打不开，其他能读的页面没给收盘值（Dimsum 上午稿是 −5%）。
- 影响：小，草稿已经标了单一来源。这两个数字都不是概率的依据。
- 修改：S5 尽量用 Reuters / AP 原文（例如 Reuters 收盘稿里的 “.AD.SPX” 比例）替换；找不到就保留“单一来源”标记。

**W5. FedWatch 的“12/7 17:03”读数和 CME 12/4 的数字完全相同。**
- 原文：“CME FedWatch（12/7 17:03 ET，(Jin10)）：周三加 25bp 94.6%、加 50bp 5.4%”。
- 证据：CME 12/4 的视频页标题就是 94.6%，正文写 25bp 94.6%、50bp 5.4%（[CME](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html)）。12/7 终稿却写 12/6 17:03 的读数是 96.6% / 3.4%。三个数里至少有一个时间戳不可靠。
- 影响：很小，25bp 加息在任何读数下都约 95%，草稿也有 TokenPost 早盘 94.3% 做交叉。
- 修改：S5 标成“约 94–97%（Jin10 12/7 17:03 与 CME 12/4 页面同为 94.6%，时间戳待确认）”，把规则要求的页面更新时间写出来。

## 来源核对

| 数据日期 | 指标 | 草稿用的来源 | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12/7 | S&P 500 7,222.54（−1.02%）、Nasdaq 23,826.04（−1.49%）、Dow −0.67% | Snapshot / Jin10 | 一致 | [Vista Partners 收盘稿](https://vistapglobal.com/wall-street-falls-fear-rises-as-23-hour-five-day-trading-on-nasdaq-nyse-begins-ahead-of-fed-rate-decision-daily-market-summary-for-monday-december-7-2026-avgo-eprx-googl-lly-meta-mo/)；FXBrokerTrust 写 S&P 7,223.90（−1.00%），差在收盘竞价前后，以 Snapshot 为准 |
| 12/7 | Russell 2000 −1.7% 到 −1.8% | Company Chronicle 等 | 一致 | FXBrokerTrust −1.66%，Vista −1.81% |
| 12/7 | 板块：科技、工业、可选消费约 −2.2%，通信服务 +1.7% | Company Chronicle | 一致 | [Unusual Whales 收盘稿](https://unusualwhales.com/news/stock-market-close-tesla-spacex-talks-end-nvidia-2026-12-07) |
| 12/7 | 涨跌家数 131 / 350 | FXBrokerTrust | 一致（仍为单一来源） | [FXBrokerTrust](https://www.fxbrokertrust.com/insights/us-stocks-fall-monday-nasdaq-down-149-teslaspacex-merger-talks-end) |
| 12/7 | TSLA −10.4%、MU −6.7%、SNDK −11.4%、CRWV −5.7%、META +4.0%、MSFT +1.9%、AAPL +1.0%、GOOGL +0.8%、AMZN +0.3% | StockTitan / FXBrokerTrust | 一致 | [StockTitan](https://www.stocktitan.net/articles/stock-market-today-live-december-7-2026)；FXBrokerTrust |
| 12/7 | 费城半导体 −3.96% | thelibraryestate（AP） | 没查到（页面打不开，其他来源无收盘值） | — |
| 12/4 | 2 年期 4.79%、10 年期 5.01%、10 年期 TIPS 2.90% | Fed H.15 | 一致 | [Fed H.15（12/7 发布）](https://www.federalreserve.gov/releases/h15/) |
| 12/4 | HY OAS 3.55%（12/3 为 3.48%） | FRED | 一致 | [FRED BAMLH0A0HYM2](https://fred.stlouisfed.org/graph/?g=16RH9) |
| 12/4 | Oracle 5 年期 CDS 384.87bp | Markit（经 watchlist） | 一致 | [Reuters / The Star](https://www.thestar.com.my/tech/tech-news/2026/12/05/oracle039s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high) |
| 11 月（12/7 发布） | NY Fed 1 年期 3.5%、3 年期 3.2%、5 年期 3.0%，失业概率 15.4%（2025 年 3 月以来最高） | NY Fed / Jin10 | 一致 | [Fox Business](https://www.foxbusiness.com/economy/consumers-expect-inflation-ease-another-concern-growing) |
| FY26 Q4（12/7 发布） | Toll：EPS $4.11、净签约 $2.11B、backlog $4.81B、FY27 交付 8,500–9,500 | Investing.com / GuruFocus | 数字一致；**agent 误读**：$4.11 是 GAAP，不是 adjusted（E1） | [Toll 8-K](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm) |
| 12/7 | JPMorgan 把 GE Vernova 从 Overweight 降到 Neutral，目标价 $1,000 → $950；10 大 AI capex 支出方 3 家暗示两年内见顶；GEV 12:30 ET −8.1% | Unusual Whales | 一致 | [Unusual Whales](https://unusualwhales.com/news/ge-vernova-stock-falls-jpmorgan-downgrade-power-orders-peak-2026-12-07)；[TipRanks / The Fly](https://www.tipranks.com/news/the-fly/ge-vernova-downgraded-to-neutral-from-overweight-at-jpmorgan-thefly-news)；[Seeking Alpha](https://seekingalpha.com/news/4680097-ge-vernova-cut-at-j-p-morgan-as-ai-capex-seen-peaking)（收盘约 −7.7%） |
| 12/7 | Bloomberg Intelligence：neocloud 2027–30 capex $1.27T → $754.8B（约 −40%）；增速从 2027 年约 40% 降到 2028 年高个位数 | StockAnalysis（经 watchlist） | 一致 | [Startup Fortune](https://startupfortune.com/bloomberg-intelligence-cuts-its-neocloud-spending-forecast-by-about-40-through-2030/)；[Yahoo Finance](https://finance.yahoo.com/markets/article/coreweave-nebius-and-iren-stocks-sink-as-analyst-cuts-neocloud-spending-forecast-155017936.html) |
| 9/2 指引 | Broadcom FQ4 营收约 $34.8B、AI 半导体 $21.7B | SEC 8-K | 一致 | [Broadcom 8-K Ex.99](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000076/avgo-08022026x8kxex99.htm) |
| 12/4–12/7 | F-16 初步判断为美机误击；Vance：“not in a stage of major combat operations” | Reuters / Al-Monitor | 一致 | [Reuters / Korea Times](https://www.koreatimes.co.kr/world/20261208/vance-us-not-in-major-combat-with-iran-after-jet-downed-near-hormuz) |
| 12/7 | FedWatch 25bp 94.6% / 50bp 5.4% | Jin10 | 数字和 CME 12/4 页面一致，时间戳存疑（W5） | [CME 12/4](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html) |
| 11 月 CPI 共识 | 整体 −0.1%、核心 +0.2%（WSJ） | Wisevoter | 来源之间有冲突（W1） | [fattail.ai](https://fattail.ai/november-cpi-forecast-2026/)；[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm) |
| 10 月 | 消费信贷 +$6.15B | Jin10 | 没查到官方原文（E2） | G.19 缓存只到 9 月 |
| 12/7 | Schumer 议程含 AI 和数据中心约束 | Jin10 | 和 repo 里的 Jin10 原文一致（Jin10 12/8 06:53 北京时间） | `code/data/jin10/2026-12-07.md` |

另外核对了草稿里的算术，都对：净签约 −16.6%；距 10/6 高点 −7.6%；7,222.54 / 427.70 = 16.9 倍，EPS 下调 3–5% 后 17.4–17.8 倍；盈利收益率减 10 年期约 0.9pp，减 real yield 约 3.0pp；Brent 到 $100 还差 11.2%；VIX 隐含 σ 一周 3.2%、四天 2.9%；本周、下周概率分别加到 100%；本周和下周的周报及昨天概率（20/45/35、19/45/36、22/48/30）和原文件一致。

## 本次没查到的和局限

- 没核对：FactSet CY2027 EPS $427.70 和 Q4 / CY2026 的上调幅度；Broadcom 本季共识营收 $34.9B、EPS $3.82–3.83 和下季 $37.3B；AutoZone / Synopsys / Lululemon 共识；S&P 对 Nvidia 的 AA 评级 CreditWatch；CoreWeave 融资细节和 2032 年债约 17%；SoftBank CDS 585bp；AAII；12/8 的 Q3 生产率修正值是否在日程上；“1 月起民主党控制国会”里众议院的部分（Jin10 原文只说参议院“新当选的民主党多数派”）。
- 打不开（工具拒绝或站点错误）：CNBC 12/7 直播页、Wisevoter CPI 页、Al-Monitor、thisnewsroom、GuruFocus、Investing.com 的 Toll 页、Morningstar 11 月 CPI 预测页；Fed G.19 只拿到旧缓存。
- 本次审计没有读到 12/7 收盘后的指数期货或隔夜盘读数。

Status: complete
