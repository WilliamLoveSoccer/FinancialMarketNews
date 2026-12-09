# US Market Report Audit - 2026-12-09

审计对象：`Drafts/2026-12-09/US/US Market Report - Draft.md`（S3，最后一行 `Status: complete`）。审计时间：2026-12-08 约 18:55–19:40 ET（周二晚，D = 12/9 周三）。12/8 美股正常交易，没有休市问题。读过：草稿、`Instructions/US Market Report Instructions.md`、`Instructions/Getting Market Data Instructions.md`、`Instructions/Audit Instructions.md`、`Instructions/Market Run Rules Instructions.md`、`Design/agentDesign.md`、`Drafts/2026-12-09/Data Snapshot.md`、`Drafts/2026-12-09/News Summary.md`、`Drafts/2026-12-09/watchlist.md`（只看今日变化和相关条目）、`Drafts/2026-12-05` 和 `2026-12-08` 的 Data Snapshot（核对周涨跌和前值）、Weekly Report 2026-W49 和 12/8 US 终稿（只核对上周和昨天的概率）。原始来源用英文网页核对，见“来源核对”。

## 结论：修改后通过

草稿的关键数字大多和原始来源对上：FactSet 12/4 版的全部引用（17.5 / 19.7 / 19.1、$427.70、+16.5%、季度增速、56/52、IT 60.5% → 19.6%、$402.64）、Synopsys 8-K 的全部数字、Broadcom 的日期和 9 月指引、9 月 SEP 中值、FRED high yield 利差三天读数、10 年期标售、10 月贸易逆差、CPI 和 PPI 日期。概率模型能复现。没有会推翻“本周震荡为主、略偏下”这个结论的错误。要改的是两处事实性问题：(1) 沙特遇袭被写成“从航运扩到沙特本土能源设施”的新升级，原始报道不支持；(2) “10 年期没动”和两家独立来源冲突，Sheet 的 TNX 很可能没刷新。另有 Broadcom 阈值单一来源、官方数据只用 Jin10、几处遗漏。

## 好的地方

- **结构完整，合规。** 四个部分顺序对；5 个必需驱动因素都有一节和一条结论，另加 Nvidia 一节；市场基本面放第一，四个子部分写满，篇幅最大；每节都有 今天变了什么 / 市场押注什么 / 我的判断 / 我错了，如果 / 下次检验。剩 3 个交易日，本周展望写全版、下周写短版，符合 Direction call。两组概率都加到 100%。今日速览末尾有数据时间说明。
- **概率可复现。** 我复算：σ(3天) = 21.83 × √(3/252) ≈ 2.38%，打 85 折 2.03%；漂移 −0.15% 时 P(>+1.5%) ≈ 20.8%、P(<−1.5%) ≈ 25.3%，即 21 / 54 / 25；挪 3 点到看跌得 21 / 51 / 28，和草稿一致。点位 7,148 / 7,366、周至今 −0.55%、距 10/6 高点 −7.2%、Nasdaq 收复周一跌幅约 55%、旧口径换算 14 / 48 / 38 也都算得对。
- **FactSet 引用一字不差。** forward P/E 17.5（5 年 19.7、10 年 19.1）、CY2027 EPS $427.70、增长 +16.5%、Q4 2026 +29.5%、2027 各季 +20.8 / +4.1 / +20.2 / +21.5、正负指引 56 / 52、IT 60.5% 扣掉半导体 19.6%、高估 5.9% 对应 $402.64（剔除危机年份 0.6%）全部对上原文。17.5 × 7,257.08 / 7,405.98（12/3 收盘）≈ 17.1 的换算也对。“更正昨天写没查到”的做法保留。
- **Synopsys 的处理很好。** 营收 $2.612B、超过 8 月指引上限 $2.58B，non-GAAP EPS $4.42 超过上限 $4.16，backlog 约 $14B 环比多出 $3B 以上，FY2027 指引 $11.1–11.2B、EPS $19.04–19.12、FCF 约 $3.1B，“假设出口管制不再收紧”，都和 8-K 一致。“设计软件离订单取消最远，不能替 Broadcom 回答问题”这个判断有分寸。
- **不确定的东西标得诚实。** Oracle CDS 400 / 420bp 标未确认，退回 12/4 的 384.87bp（Markit，ROIC 12/4 原文一致）；还用“Oracle 股价当天 +2.5%”作旁证，合理。利益声明在 1b 和第 6 节都有。
- **Microsoft 归因的怀疑是对的。** Vista Partners 收盘稿把当天领涨归给软件和网络安全（BUG ETF +5–6%、OKTA 约 +10%），不是 AI 立法框架，支持草稿“不太信监管提案值 4%”的读法。

## 审计发现

### 错误

**E1. 沙特遇袭被写成新的、更高一级的升级，原始报道不支持。**
- 原文：重要新闻解读第 5 条“Khamis Mushait 气站遭胡塞无人机袭击、部分作业暂停……尾部风险在变大”；第 6 节“标 🔺，因为袭击从航运扩到沙特本土能源设施，这是比油轮事件更高的一级”。
- 证据：(1) 草稿自己引用的 The National 标题是 “four workers injured as Houthi drone attack causes fire at Saudi **gas station**”，Khamis Mushait 是内陆城市，同一地点 11/30 就有过一次袭击，Sabq 11/30 原文写的是 “civilian gas station……limited fire, with no impact on the station's operational capacity”（[Sabq](https://sabq.org/en/article/coalition-civilian-gas-station-in-khamis-mushait-targeted-in-attempted-drone)），Newsquawk 同日称其为 “gas facility”（[Newsquawk](https://www.newsquawk.com/headlines/saudi-led-coalition-says-attack-caused-limited-fire-with-no-impact-on-operations-and-no-injuries)）。Jin10 的“天然气设施”很可能是 gas station 的误译。(2) 沙特本土能源设施早就挨打了：11/26 Jazan 炼厂遭袭，一名工人死亡、部分作业暂停（[Al Jazeera 11/26](https://www.aljazeera.com/news/2026/11/26/attack-on-saudi-aramcos-jazan-refinery-kills-worker-disrupts-operations)）；同期胡塞宣称袭击 Ras Tanura（[The Defense Post 11/26](https://thedefensepost.com/2026/11/26/houthis-attack-saudi-ras-tanura/)）；12/3 Riyadh 有导弹碎片击中写字楼，胡塞还宣称打了 East-West 管道泵站（[Al Jazeera 12/3](https://www.aljazeera.com/news/2026/12/3/four-hurt-in-saudi-arabia-as-debris-from-houthi-missile-hits-riyadh-tower)）。所以 12/8 不是“从航运扩到沙特本土”，而是两周来的延续，目标还是一个加油站级别的设施。
- 对结论的影响：第 6 节 🔺 的理由站不住，但不必然改标记。当天更像升级的是伊朗袭击卡塔尔 LNG 船 Umm Slal、伊朗称三艘油轮在霍尔木兹以东触雷、Bloomberg 称伊朗几乎每天袭击商船（News Summary 03:07、15:37、09:31，Jin10）。概率不用动，草稿本来就说好坏消息“大致抵消”。
- 修改：重要新闻第 5 条改成“海湾袭击继续：Khamis Mushait 一处加油站遇袭（The National），沙特称拦截射向 Riyadh 的导弹；伊朗袭击卡塔尔 LNG 船”；第 6 节把“比油轮事件更高的一级”删掉，🔺 的理由改为卡塔尔 LNG 船和霍尔木兹几乎每天的袭击，并注明沙特炼厂 11/26 已受袭，12/8 没有新的一级。

**E2. “10 年期没动”和两家独立来源冲突；Sheet 的 TNX 很可能没刷新。**
- 原文：1c“10 年期没动”；市场一栏“10 年期 5.004%（TNX 50.04，13:59；尾盘另一来源 5.028%）”；重要新闻第 3 条“长端失控的风险暂时小，这是本周股市最实在的缓冲”。
- 证据：12/8 的 TNX 行是 50.04、tradetime 13:59、changepct 0，和 12/7 那行（50.04、13:59）完全一样，像是没更新的读数。Eurasia Business News 收盘稿写 10 年期 5.03%（+3bp）、2 年期 4.84%（+5bp）、30 年期 5.39%（+4bp）（[Eurasia](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/)）；草稿自己引的 Beinsure 尾盘 5.028%。两家互不转载，都指向约 5.03%、上行约 3bp。2 年期 4.84% 也和 H.15 12/7 的 4.79% 相差 5bp，对得上。只有 Vista Partners 表格写 5.00%、0.00（[Vista](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/)），像是取整。Jin10 13:04 的 4.979% 是标售后盘中读数。
- 对结论的影响：小，但方向值得写。标售后一度回落到 4.98%，收盘却比前一天高约 3bp，2 年期 +5bp：说明强劲的标售没能压住 Fed 前的收益率上行，前端在往鹰派方向定价。“长端最实在的缓冲”要降一级。不影响概率（加 3bp 和“略偏下”一致）。
- 修改：按规则 Sheet 值可以保留，但要写明“Sheet TNX 50.04 与 12/7 相同、changepct 0，疑似未刷新；两家独立来源给收盘约 5.03%（+3bp）、2 年期 4.84%（+5bp）”；1c 把“10 年期没动”改为“10 年期约 +3bp 到 5.03%（表外，两家来源）”；重要新闻第 3 条加一句“但收盘收益率仍比周一高约 3bp，前端 +5bp”。终稿可再用 Treasury Daily Par Yield Curve 或 FRED DGS10（12/9 更新）的 12/8 值定案，并在 Source Notes 里记下 Sheet TNX 的问题。

### 遗漏

**O1. SpaceX 解禁没有提。** News Summary 15:53：周二收盘后最多 7.976 亿股解禁（按周一收盘约 $102.2B），当天 SpaceX +5.4%。这是周三开盘就落地的供给事件，规模在近年少见。分析师认为实际抛售有限，但草稿至少应在 1d（情绪与资金面）提一句，说明为什么不影响判断，或在事件表里列为周三的一个看跌信号（例如 SPCX 跌超 10%）。

**O2. Anthropic 纳入指数的资金流没有提。** News Summary 16:36：Anthropic 预计本周五（12/11）收盘后纳入 FTSE Russell，一周后纳入 Nasdaq 100；五个州的财政官员要求重审快速纳入规则。这正好落在本周和下周的窗口里，和 12/18 季度到期叠在一起，会带来被动资金的卖出和买入。草稿已有利益声明，这条更该写清楚：在 1d 或下周关键日期里加一行“12/11 收盘 FTSE Russell 纳入 Anthropic；12/18 前后 Nasdaq 100 纳入 + 季度到期”，并沿用利益声明。

**O3. 下周关键日期漏了 ECB。** News Summary 03:07：ECB 首席经济学家 Lane 说 12 月再加息“仍属适度”，市场普遍预期 ECB 下周加息。下周展望的看跌剧本写了 BoJ 和日元套利，却没写 ECB；全球同时收紧是同一条逻辑。修改：在下周关键日期加上 ECB 决议（日期请按 ECB 官网核对），并在第 2 节的“下次检验”里列出。

**O4.（小）RBC 的门槛可以直接用。** News Summary 08:20：RBC 的 Calvasina 担心市场预期的加息次数从约三次升到六到八次。这和草稿“2027 年中值 ≥4.875% 是坏消息”是同一件事的另一种表述，可以作为第 2 节的旁证，不强制。

### 弱点

**W1. Broadcom 的阈值有一半只有单一来源。** 规则要求概率或警报依赖的数字要有第二个独立来源。核对结果：FY2027 AI 收入约 $115B、FY2028 约 $230B 有第二来源（Earnings Whispers 12/1：“targets of roughly $115 billion in AI revenue for fiscal 2027 and $230 billion for fiscal 2028”，[Finviz](https://finviz.com/news/428866/broadcom-must-prove-its-217-billion-ai-quarter-as-margins-thin-and-sentiment-sours)）；本季共识 $34.86B / $3.82 和草稿的 $34.9B / $3.83 基本一致。但事件表和“我错了，如果”里最关键的“下季营收共识约 $37B”和“options 隐含 ±10%”只有 Narrowit 一家，我在 Morningstar、Earnings Whispers、TIKR 都没找到。修改：给这两个数找第二来源；找不到就标“单一来源”，并把看涨 / 看跌门槛改成相对公司自己的说法来写（例如“下季 AI 半导体指引高于本季的 $21.7B 且重申 $115B”），这样不依赖一个没核实的共识。

**W2. 几个官方数据和市场定价只用了 Jin10，违反取数规则。** `Getting Market Data Instructions` 写明官方发布要从官方网站取，Jin10 只能作为共识和前值，或当天的油价、金价初值。草稿用 Jin10 作实际值的有：Q3 生产率终值和单位劳动力成本、NFIB、10 月贸易逆差、Redbook、API 库存、FedWatch。根源在 News Summary 只有 Jin10 一个来源，但终稿应补上。我已核到的可以直接替换：10 月贸易逆差 $120.3B、9 月修正为 $104.5B、共识 $119.0B（Jin10 写 $119.3B）（[Yahoo / ADVFN 12/8](https://finance.yahoo.com/economy/policy/articles/us-trade-deficit-widens-120-141014122.html)）；NFIB 95.2，共识 98.5（Jin10 写 98.2），为 2024 年 10 月以来最低（[Finexus 12/8](https://api.finexus.net/api/news/earnings/135057/html)）；FedWatch 12 月加 25bp 约 95%（[TokenPost 12/8](https://www.tokenpost.com/news/investing/71013)）。生产率终值我没找到 BLS 修正稿的可读版本（BLS 页面仍显示 11/5 初值 +3.6% / −0.7%，即 Jin10 写的“前值”），终稿请直接读 BLS 12/8 的修正稿；读不到就保留 (Jin10) 标签并写明是初读数。

**W3. DOJ 那条可以写得更准。** DOJ 3/19 的原起诉书被告是 Liaw、Chang、Sun，指控把“一家美国上市制造商”的含 GPU 服务器转运到中国，没有点名 Nvidia（[DOJ 3/19](https://www.justice.gov/opa/pr/three-charged-conspiring-unlawfully-divert-cutting-edge-us-artificial-intelligence)）。12/8 公开的是新的起诉书（The National 标题列 Liaw、Chang、Shao），和草稿“三名被告，其中两人 3 月已被起诉”一致。但起诉书里的制造商是服务器厂，同一天 Super Micro 盘中跌超 8%、盘后公布独立调查结果后涨超 5%（News Summary 11:41、16:02）。草稿只把这条连到 Nvidia 的 10-Q。修改：加半句“起诉书涉及的是服务器制造商，同日 SMCI 的独立调查结果可一并看”，避免读者把它当成 Nvidia 的直接风险。

**W4.（规则冲突，不是草稿的错）情景名。** Direction call 写 看涨 / 震荡 / 看跌，Language 一条写 牛市 / 震荡 / 熊市。草稿按前者写并在开头说明了，这已经是连续第二天提出。建议 Will 统一，或由周报写进 Improvement Log；终稿照草稿写即可。

**W5.（小）个股数字有出入。** Alphabet 草稿写 −1.1%（Motley Fool），Eurasia 写 −1.4%；Motley Fool 原页我打不开。修改：写“约 −1% 到 −1.4%（两家不一）”或只给一个能核对的来源。

## 来源核对

| 数据日期 | 指标 | 草稿用的来源 | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12/4 | FactSet forward P/E 17.5，5 年 19.7，10 年 19.1；CY2027 EPS $427.70，+16.5%；Q4 2026 +29.5%；2027 各季 +20.8 / +4.1 / +20.2 / +21.5；指引 56 正 52 负；IT 60.5% → 19.6% | FactSet Earnings Insight 12/4 | 相符 | [FactSet PDF](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf) |
| 12/4 | 年初预期平均高估 5.9%（剔除危机年 0.6%），$402.64 | FactSet Insight | 相符 | [FactSet Insight](https://insight.factset.com/are-industry-analysts-overestimating-sp-500-eps-for-2027) |
| 12/8 | Synopsys 营收 $2.612B、non-GAAP EPS $4.42、backlog 约 $14B、Q1 和 FY2027 指引、FCF 约 $3.1B | 公司 8-K | 相符 | [8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0000883241/000119312526491035/d165275dex991.htm) |
| 8/26 | Synopsys Q4 指引上限 $2.58B / $4.16 | 公司 8-K | 相符 | [8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0000883241/000119312526368620/d157153dex991.htm) |
| 12/3、12/4、12/7 | high yield OAS 3.48% / 3.55% / 3.63%（12/8 尚未发布） | FRED | 相符 | [FRED](https://fred.stlouisfed.org/graph/?g=16RH9) |
| 9/16 | SEP 联邦基金利率中值 2026 4.1%、2027 4.1%、2028 3.9% | FRED Blog | 相符（用 Fed 原表核对） | [Fed SEP 表](https://federalreserve.gov/monetarypolicy/fomcprojtabl20260916.htm) |
| 12/8 | 10 年期标售 $39B，4.977%，bid-to-cover 2.64，低于 WI 0.9bp | investingLive | 相符（前次 2.46 没核到，页面只给均值 2.60） | [Helious](https://helious.io/news/auc-91282CRX1-2026-12-08/10-year-note-auction-in-line) |
| 12/8 | 10 年期收盘 | Sheet TNX 50.04（5.004%） | 疑似来源问题：Sheet 值与 12/7 相同、changepct 0；两家独立来源约 5.03%（+3bp） | [Eurasia](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/) |
| 12/8 | 2 年期 4.84% | Eurasia | 相符（与 H.15 12/7 4.79% +5bp 一致；H.15 原页没打开） | 同上 |
| 12/8 | 指数收盘 S&P 7,257.08、Nasdaq 24,026.11、Dow 50,738.80；Russell 2000 −0.32%；KRE 连跌七天后企稳 | Snapshot、Vista | 相符 | [Vista](https://vistapglobal.com/wall-street-closes-higher-as-tech-rebounds-ahead-of-wednesdays-fed-decision-daily-market-summary-for-tuesday-december-8-2026-amzn-ant-bug-eprx-gs-googl-modd-nvda-okta-panw-sail-ser/) |
| 12/8 | Microsoft 约 +4%，Micron −1.9% | Motley Fool、Eurasia | 相符 | [Eurasia](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82/) |
| 12/8 | Alphabet −1.1% | Motley Fool | 两家不一（Eurasia −1.4%） | 同上 |
| 12/8 | 10 月贸易逆差 $120.3B，前值修正 $104.5B | Jin10 | 相符；共识应为 $119.0B（Jin10 写 $119.3B） | [Yahoo / ADVFN](https://finance.yahoo.com/economy/policy/articles/us-trade-deficit-widens-120-141014122.html) |
| 12/8 | NFIB 95.2 | Jin10 | 相符；共识 98.5（Jin10 写 98.2） | [Finexus](https://api.finexus.net/api/news/earnings/135057/html) |
| 12/8 | FedWatch 12 月加 25bp 94.9% | Jin10 | 相符（约 95%） | [TokenPost](https://www.tokenpost.com/news/investing/71013) |
| 12/9 | Broadcom 盘后公布、电话会 17:00 ET；本季指引营收约 $34.8B、AI 半导体 $21.7B | Narrowit、Broadcom 9/2 8-K | 相符 | [Broadcom IR](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announce-fourth-quarter-and-fiscal-year-2026)；[8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000076/avgo-08022026x8kxex99.htm) |
| 12/1 | Broadcom 本季共识 $34.9B / $3.83；FY2027 AI 约 $115B、FY2028 约 $230B | Narrowit | 相符（EW：$34.86B / $3.82） | [Finviz / Earnings Whispers](https://finviz.com/news/428866/broadcom-must-prove-its-217-billion-ai-quarter-as-margins-thin-and-sentiment-sours) |
| 12/6 | Broadcom 下季共识约 $37B、options ±10% | Narrowit | 没核到第二来源 | 见 W1 |
| 12/4 | Oracle 5 年 CDS 384.87bp（Markit） | Reuters（经 watchlist） | 相符 | [ROIC 12/4](https://www.roic.ai/news/oracles-credit-default-swaps-hit-record-high-as-bondholder-lawsuit-and-ai-spending-weigh-12-04-2026) |
| 日程 | CPI 12/10 8:30、PPI 12/15 8:30、生产率修正稿 12/8 8:30 | 多处 | 相符 | [BLS 12 月日程](https://www.bls.gov/schedule/2026/12_sched_list.htm) |
| 11/5 | Q3 生产率初值 +3.6%、单位劳动力成本 −0.7%（Jin10 的“前值”） | Jin10 | 相符；终值 +4.9% / −2.0% 没核到 | [BLS](https://www.bls.gov/news.release/prod2.nr0.htm) |
| 12/8 | Khamis Mushait 遇袭是“沙特本土能源设施”的新升级 | The National、Jin10 | Agent 读错 + Jin10 疑似误译：目标是加油站，沙特炼厂 11/26 已受袭 | [Sabq 11/30](https://sabq.org/en/article/coalition-civilian-gas-station-in-khamis-mushait-targeted-in-attempted-drone)；[Al Jazeera 11/26](https://www.aljazeera.com/news/2026/11/26/attack-on-saudi-aramcos-jazan-refinery-kills-worker-disrupts-operations) |
| 3/19 | DOJ 原起诉书三名被告，未点名 Nvidia | The National | 相符 | [DOJ](https://www.justice.gov/opa/pr/three-charged-conspiring-unlawfully-divert-cutting-edge-us-artificial-intelligence) |

## 本次没查到的和局限

- 以下网页本次读不到（抓取工具拒绝或站点报错），对应数字没有独立核对：Beinsure（广度 1.25 比 1、成交量 168 亿股、IT +1.4%）、Motley Fool 12/8 收盘稿、The National 两篇原文、Political.org（临时拨款）、Narrowit、Kiplinger 和 Admirals（CPI 两位小数预测和 Bloomberg 中值）、Morningstar 的 WSJ 调查、RSM、ActionForex、ROIC 点阵图预览、Fed H.15 原页、BLS 11 月就业报告、Nvidia NT 10-Q 和 Semafor 转述。
- Q3 生产率终值（+4.9% / −2.0%）没找到 BLS 修正稿的可读版本。
- 截至约 19:40 ET 没查到 Nvidia 是否已提交 10-Q；没查到晚间指数期货。
- 12/8 的 high yield 利差 FRED 要 12/9 才发布。
- Khamis Mushait 12/8 的目标性质我是根据 The National 的标题、11/30 同地点的报道和 Saudi Gazette 的标题判断的；Saudi Gazette 原文没能打开。
- 没查 S&P 500 是否包含 SpaceX、Anthropic 以及解禁和纳入的权重影响；O1、O2 只要求草稿提及并说明判断。

Status: complete
