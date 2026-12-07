# US Market Report Audit - 2026-12-07

审计对象：`Drafts/2026-12-07/US/US Market Report - Draft.md`（Status: complete）。对照材料：`Drafts/2026-12-07/Data Snapshot.md`、`Drafts/2026-12-07/News Summary.md`、`Drafts/2026-12-07/watchlist.md`、`Weekly Reports/Weekly Report - 2026-W49.md`，以及下面列出的英文原始来源。审计于 2026-12-06 21:07 ET 开始（本次是测试运行，按指定的 D = 2026-12-07 审计）。D 是周一，美股正常交易；报告覆盖的最后一次收盘是 12/4（周五），没有休市问题。

## 结论：修改后通过

数字层面基本干净：抽查的 9 项关键数字和日期里，8 项和英文原始来源一致，1 项是熊市线的四舍五入差 0.01 点。问题在一处会改变判断的漏报：草稿说“没查到台湾下跌的原因，也不能把它和 Nvidia 联系起来”，但 Nvidia 自己在 12/4 的文件里披露，它在重新评估台湾的部分管制产品出货是否符合美国出口规定；Bloomberg 12/7 的标题直接把台湾 −5% 归因于此。这会改变“重要新闻”的选择、Nvidia 驱动因素的箭头和本周概率的理由。另外有一处误读：周日 17:03 ET 的 FedWatch 读数是在 CME 期货 18:00 重新开盘之前，不是“周末又升了”。

## 好的地方

- **结构完整，符合 Instructions。** 今日速览五段齐全，末尾有数据时间说明；重要新闻 5 条；市场分析每节都有 今天变了什么 / 市场押注什么 / 我的判断 / 我错了，如果 / 下次检验；市场基本面放第一且写满四部分；五个必需驱动因素在结论里都有一条；本周展望按“五天都还在前面”写全版，下周展望写短版。保留。
- **数字诚实。** 没查到的就写没查到（FactSet 12/4 版、CY2027 美元 EPS、S&P 期货数字），金十条目逐条标 (Jin10)，DXY 一行明确写“实时报价，不是收盘”，Oracle CDS 标“盘中”。保留这个习惯。
- **独立的判断。** “供给端数字仍强、被质疑的是需求端”“Jalapeño 是份额问题，不是 OpenAI 收入问题”“Fed 在看到 CPI 之前做决定，CPI 的冲击出现在 Fed 之后”，这几处都是真正的分析，不是复述新闻。
- **利益声明。** 在 OpenAI 和 NSA 两处主动说明 Anthropic 的利益关系，并给出可检验的替代标准（看 Broadcom 和 Oracle 怎么说）。保留。
- **事件表的阈值大多是数字**（CDS 370/400bp、HY 3.8%、10 年期 4.95%/5.15%、核心 CPI 0.2/0.3%），之后可以直接打分。

## 审计发现

### 错误

**E1. 周末 FedWatch 读数被当成“周末又升”（影响本周概率的理由）**
- 原文：“Fed 加息预期周末又升了一点（12/6 17:03 ET，(Jin10) 引 CME FedWatch）。12/9 加 25bp 的概率 96.6%……12/4 当天英文来源（CME 视频标题）是 94.6%。”以及本周概率“为什么变了”第（2）条：“Fed 12/9 加息概率 96.6%、1 月再加约 65%，比周五更鹰”。
- 证据：CME 利率期货周日 18:00 ET 才重新开盘，17:03 ET 的 FedWatch 只能反映周五收盘时的定价，不是周末的新交易。94.6% 是 CME 12/4 当天视频标题里的读数（盘中某时），二者的差是“周五盘中 vs 周五收盘”，不是周末变化。第二个独立来源：Kalshi 12/4 14:00 UTC 读数 97%（[FourWeekMBA](https://fourweekmba.com/ai-kalshi-puts-a-25bp-fed-hike-at-97-after-weak-jobs-data/)），和 96.6% 一致，说明市场在周五就已经是这个水平。
- 影响：本周熊市 +3 的四条理由里有一条不成立。不会单独翻转结论，但理由要换（见 O1，有更强的理由可替换）。
- 修改：把“周末又升了一点”改为“周五收盘定价 96.6%（Jin10 引 CME，12/6 17:03 ET 读数，早于 18:00 期货开盘，所以反映的是周五收盘）；Kalshi 12/4 为 97%”。从“为什么变了”里删除第（2）条，利率与 Fed 的 🔺 改为 ➖（周末没有新的利率信息），或说明 🔺 只相对于 12/5 周报写的 92.6%（数据后读数）。

**E2. Blanche 的表态被写成“第一个缓和信号”**
- 原文：“Nvidia 的治理问题周末出现了第一个缓和信号。”以及“英文来源我只核实到 Blanche 11/24 的类似表态，12/6 原话没核实。”
- 证据：12/2–12/3 Blanche 已经在 Fox News《America Reports》上说 “These do not include investigations in Nvidia… they're not a target of an investigation”，并说 “we have multiple investigations into the illegal sale of chips”、“Nvidia is cooperating”（[RealClearPolitics 文字稿，12/3](https://www.realclearpolitics.com/technology/video/ag-blanche-nvidia-is-a-good-corporate-citizen-and-not-a-target-of-doj-investigation-2026-12-03)；[Let's Data Science，12/2](https://letsdatascience.com/news/blanche-says-nvidia-is-not-target-of-doj-chip-probes-fd864ffd)）。12/6 ABC 的“没有证据”原话，我也没有在英文来源里找到。
- 影响：12/6 的话是重复，不是新的缓和；周五 Nvidia 跌 7.81% 时这个表态已经存在，市场并没有因此放过 Nvidia。把它当作“重要新闻”，并据此把 Nvidia 驱动因素标 🔻，都高估了它。
- 修改：改为“Blanche 12/6 重申（12/2–3 已在 Fox 说过 Nvidia 不是调查对象），不是新信息”，引用上面两个英文链接；12/6 ABC 原话继续标 (Jin10)、未核实。重要新闻换成 O1 的出口合规审查。

**E3. 熊市线四舍五入差 0.01 点（小）**
- 原文：“熊市线 7,187.62（−1.5%）”，表格同。
- 证据：7,297.07 × 0.985 = 7,187.614，应为 7,187.61。牛市线 7,297.07 × 1.015 = 7,406.526 → 7,406.53，正确。
- 影响：打分边界差 0.01 点，几乎不会影响结果，但打分是按收盘价机械判断的，最好一致。
- 修改：三处 7,187.62 改为 7,187.61。

### 漏报

**O1. Nvidia 的台湾出货出口合规审查，以及它和周日晚台湾 −5% 的关系（最重要，影响结论）**
- 原文：“我没有查到台湾下跌的原因，也不能把它和 Nvidia 或 TSMC 联系起来”；“这是政策风险，不是账务风险”；Nvidia 驱动因素标 🔻。
- 证据：
  - Nvidia 在 12/4 的监管文件里披露：“NVIDIA is re-evaluating certain shipments of controlled products in Taiwan for compliance with US rules and regulations”，同一份文件里宣布 10-Q 因 material weakness 延交（[Taipei Times / Bloomberg，12/6 头版](https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960)；[Investing.com，12/5](https://www.investing.com/news/company-news/nvidia-reviews-taiwan-chip-shipments-amid-us-export-compliance-concerns-5068711)；[Bloomberg 12/5 标题](https://www.bloomberg.com/news/articles/2026-12-05/nvidia-flags-taiwan-chip-shipments-in-us-compliance-review)）。Taipei Times 同文：台湾经济部在考虑扩大先进芯片出口管制。
  - 12/7 的台湾下跌：[Bloomberg 标题](https://www.bloomberg.com/news/articles/2026-12-07/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments) “Taiwan Stocks Tumble 5% as Nvidia Reviews Chip Shipments”（正文被拦，只有标题）；[investingLive，2026-12-07 01:17 UTC](https://investinglive.com/stock-market-update/asian-stocks-slide-as-friday-s-ai-rout-and-surprise-us-jobs-drop-spill-over-taiwan-down-4/) 写 “Taiwan was also weighed down by a pause in AI server shipments under new US export rules”；[Global Eye 24](https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433) 写 Taiex 跌 5% 到 38,911.07，并归因于周五费城半导体指数 −6.4%。
  - 背景：11 月底起 Nvidia 已要求服务器伙伴暂停向东南亚等地出货（[TrendForce 引 FT，11/26](https://www.trendforce.com/news/2026-11-26/news-nvidia-reportedly-suspends-ai-server-shipments-to-four-southeast-asian-countries-as-u-s-targets-chinese-ai-access/)）。新闻摘要 19:57 条目里华硕和仁宝否认“Nvidia 要求暂停出货”，草稿没用这一条；它和英文报道相互矛盾，两边都应写出来。
- 影响：
  1. 周日晚亚洲下跌有一个具体的、和 Nvidia 直接相关的原因，草稿“原因没查到、不能联系 Nvidia”的说法不成立。
  2. “这是政策风险，不是账务风险”的区分站不住：出口合规审查和内控缺陷写在同一份文件里，12/9 的 10-Q 很可能包含出口合规的披露。12/9 的检验因此不只是“能不能按时交”，还有“10-Q 里出口审查写了什么”。
  3. Nvidia 驱动因素的 🔻 不合适：刑事“不是调查对象”的说法是旧的（E2），新增的是公司自己披露的出口审查，加上台湾市场 −5% 的反应，应为 🔺 或至少 ➖。
  4. 本周熊市上调的理由应换成这条（替代 E1 删掉的那条），38% 的数字本身可以保留或再议，但理由要写对。
- 修改：
  - 重要新闻换成“Nvidia 在 12/4 文件中披露重新评估台湾管制产品出货；周一台湾 −5%”，附上面的英文链接；Blanche 降为次要条目。
  - 第 2 节“Nvidia 治理与监管”加一段“出口合规审查”，箭头改为 🔺，“我错了，如果”加一条：12/9 的 10-Q 对台湾出货审查的结论是“未发现违规”或金额很小。
  - 12/9 事件表的熊市信号加一项：“10-Q 披露出口违规发现、向 BIS 自愿披露，或出货暂停延长到下季”；牛市信号加“10-Q 说审查结论是无违规”。
  - 删去“我没有查到台湾下跌的原因，也不能把它和 Nvidia 或 TSMC 联系起来”，改写为上面的归因，并注明 Bloomberg 正文没读到、只有标题。

**O2. 周日晚 S&P 500 期货有英文数字可用**
- 原文：“S&P 和 Dow 期货的数字原文没给”；概率调整用的是“假设 S&P 跟 Nasdaq −1% 的约 −0.7%”。
- 证据：[investingLive，12/7 01:17 UTC（12/6 20:17 ET）](https://investinglive.com/stock-market-update/asian-stocks-slide-as-friday-s-ai-rout-and-surprise-us-jobs-drop-spill-over-taiwan-down-4/)：“Nasdaq futures down 1.1%, with S&P 500 futures down 0.5%”。在草稿 1:07am 写作之前已经发布。
- 影响：起点是约 −0.5%，不是假设的 −0.7%；熊市上调的幅度应该略小。
- 修改：用 −0.5%（investingLive，12/6 约 20:17 ET，盘中）替换假设值，并按 W1 的方法重算。

**O3. US 2 年期收益率没有写（必需的宏观项）**
- 原文：“2 年期美债收益率和 10 年期 TIPS real yield 这次没有读到新数字……所以不写。”
- 证据：[Newsquawk Treasury wrap，12/4 20:50 UTC](https://www.newsquawk.com/headlines/treasury-wrap-t-note-futures-h7-settles-12-ticks-higher-at-105-28) 给出结算时 2 年期 4.858%；[Finimize，12/4](https://finimize.com/content/treasury-yields-slid-after-a-surprise-november-jobs-dip) 写盘中 2 年期跌 4.9bp 到 4.813%。两个来源时点不同、数字不一致。同一份 Newsquawk 写 10 年期 5.076%，和 Sheet 的 TNX 5.022%（13:59）也有差距。
- 影响：不改变结论（没有概率依赖 2 年期），但“没读到”不准确：数字存在，只是两个来源冲突。
- 修改：写“2 年期 12/4 结算约 4.858%（Newsquawk）；Finimize 盘中 4.813%，两者时点不同”。10 年期继续以 Sheet 的 5.022% 为准（规则），但在 Source Notes 里记下 Newsquawk 5.076% 这个冲突，供 S5 处理。

**O4. 周一 12/7 有没有重要财报，没有交代（小）**
- 原文：事件表从周二 12/8 开始；Key earnings 要求检查“下一个交易日”的大公司财报。
- 证据：草稿没有一句话说明 12/7 有没有 S&P 权重股或 AI 链公司发财报。我没有核实 12/7 的名单。
- 修改：加一行“12/7（周一）：没有 S&P 权重股或 AI 链财报（来源：Stocktitan 本周日历）”，或列出有的公司。

### 弱点

**W1. 概率调整的算术和自己写的方法对不上**
- 原文：“起点就比 12/4 收盘低 0.7%……按一周 3% 的标准差粗算，熊市约 39%、牛市约 23%。但……我只取一半的调整：熊市 +3、牛市 −1、震荡 −2。”
- 证据（按草稿自己的假设计算）：σ = 3% 时，不偏移的基准是 牛 30.9 / 震 38.3 / 熊 30.9；起点 −0.7% 后是 牛 23.2 / 震 37.4 / 熊 39.5。变化是牛 −7.7、熊 +8.6。“一半的调整”应该是牛约 −4、熊约 +4。草稿拿 39/23 直接和周报的 35/20 比，而 23 > 20 意味着牛市要上调，方向反了；最后写的 “牛市 −1” 两种算法都得不出来。用 O2 的 −0.5% 重算：牛 25.2 / 熊 36.9，变化 −5.7 / +6.0，一半约 −3 / +3，从 20/45/35 得到约 17/45/38。
- 影响：熊市 38% 恰好没变，但牛市应在 17% 左右而不是 19%，震荡不必下调。差 2 个点，主情景不变。
- 修改：要么把这一段改成一致的算法（基准和偏移都用同一个 σ 模型，再把“一半”的变化加到周报的 20/45/35 上），要么明说这是判断，不写看似计算出来的 39%/23%。

**W2. 金十数字直接承载概率理由**
- 原文：本周概率“为什么变了”第（1）条全部来自金十（Nasdaq 期货 −1%、台湾 −5%、KOSPI −2%）。
- 证据：`Getting Market Data Instructions.md` 规定金十条目只能作为数据发布的预期和前值、以及当天的金价油价初值；概率依赖的数字要有第二个独立来源。英文来源已经存在：investingLive（Nasdaq 期货 −1.1%、S&P 期货 −0.5%、KOSPI −2%）、Global Eye 24（Taiex −5% 到 38,911.07）。
- 修改：第（1）条改用上面两个英文来源，金十只作补充。

**W3. Nvidia“盘外涨超 5.5%”被当作反向缓冲**
- 原文：概率理由（4）把它当作抵消因素。
- 证据：周日 09:24 ET 没有常规的隔夜交易时段（Nasdaq 23 小时交易从周日 21:00 才开始），基准价和交易场所都不明。周日晚的英文报道里 Nasdaq 期货在跌，台湾因 Nvidia 出货审查大跌（O1）。
- 修改：注明“交易场所和基准价不明，周日晚期货已转跌”，不作为概率的抵消项；或在路标 1 里只用周一常规时段的 Nvidia 表现来判断。

**W4. 小的表述问题**
- HY 利差：“12/4 的值这次没读到”。FRED 页面写最新观测是 12/3 的 3.48，下一次更新在 12/7（[FRED](https://fred.stlouisfed.org/graph?graph_id=1073044)）。改为“12/4 值 FRED 尚未发布（12/7 更新）”，不是读取失败。
- Adobe 日期：草稿写“需要在审计时核对”。已核实：12/9（周三）收盘后，电话会 2pm PT / 5pm ET（[Investing News Network，11/30](https://investingnews.com/adobe-to-announce-q4-fy2026-earnings-results-on-dec-9-2026/)）。删去这句提示，加上这个来源；12/5 周报写的 12/8 是错的。
- 非农预期：草稿写“约 +9 万”，Dow Jones 共识是 +8.6 万（[StockAnalysis，12/4](https://stockanalysis.com/news/us-jobs-report-november-2026/)），Newsquawk 是 +9 万。写成“+8.6–9 万”或注明口径。
- 手机阅读：事件与信号表有 4 列，每格都是长句，在手机上要横向拖动。可以把“🟡 震荡信号”一列并入说明，或把长格子拆成要点。这只是建议，不是规则。

## 来源核对

| 数据日期 | 指标 | 草稿用的来源 | 结果 | 证据链接 |
| --- | --- | --- | --- | --- |
| 12/9 | Broadcom Q4 FY2026 财报日期、电话会 5pm ET | Stocktitan、周报 | 一致 | [Broadcom 新闻稿（Finviz 转载，11/9）](https://finviz.com/news/418980/broadcom-inc-to-announce-fourth-quarter-and-fiscal-year-2026-financial-results-on-wednesday-december-9-2026) |
| 9 月给出 | Broadcom 本季营收指引约 $34.8B（AI $21.7B） | watchlist、周报 | 一致（发布日 9/2 没核实） | [Motley Fool，12/2](https://fool.com/investing/2026/12/02/what-to-watch-when-broadcom-reports-on-dec-9) |
| 12/9 | Adobe 财报日期（盘后） | Stocktitan | 一致；周报写 12/8 是错的 | [Investing News Network，11/30](https://investingnews.com/adobe-to-announce-q4-fy2026-earnings-results-on-dec-9-2026/) |
| 12/10 | 11 月 CPI 发布时间 8:30 ET | 周报 | 一致（PPI 12/15） | [BLS 12 月日程](https://www.bls.gov/schedule/2026/12_sched_list.htm) |
| 12/4 | Oracle 5 年期 CDS 384.87bp（+21.27）、2031 债 8.47%、2036 债 8.91% | watchlist（Reuters） | 一致；来源没给时刻，草稿标“盘中”是谨慎做法 | [Reuters（The Star 转载）](https://www.thestar.com.my/tech/tech-news/2026/12/05/oracle039s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high) |
| 12/4 | WTI 结算 83.15、Brent 结算 91.63 | Newsquawk 标题 | 一致（独立来源 Xinhua） | [The Star / Xinhua](https://www.thestar.com.my/news/world/2026/12/05/crude-futures-settle-lower) |
| 11 月（12/4 发布） | 非农 −6,000、失业率 4.0%、时薪 +0.2% | 周报（BLS） | 一致；预期口径 8.6 万 vs 9 万 | [StockAnalysis，12/4](https://stockanalysis.com/news/us-jobs-report-november-2026/) |
| 12/3 | HY OAS 3.48% | watchlist（FRED） | 一致；12/4 值尚未发布 | [FRED](https://fred.stlouisfed.org/graph?graph_id=1073044) |
| 12/4 收盘定价 | FedWatch 12/9 加 25bp 96.6% | 新闻摘要（Jin10） | 数字一致（Kalshi 97%）；草稿把它读成周末变化，是误读（E1） | [FourWeekMBA / Kalshi，12/4](https://fourweekmba.com/ai-kalshi-puts-a-25bp-fed-hike-at-97-after-weak-jobs-data/) |
| 12/2–12/6 | Blanche：Nvidia 不是调查对象 | 新闻摘要（Jin10，12/6 ABC） | 草稿没找全：12/2–3 已有同样表态（E2）；12/6 ABC“没有证据”原话英文没找到 | [RealClearPolitics，12/3](https://www.realclearpolitics.com/technology/video/ag-blanche-nvidia-is-a-good-corporate-citizen-and-not-a-target-of-doj-investigation-2026-12-03) |
| 12/7 亚洲盘 | 台湾 −5%、Nasdaq 期货 −1.1%、S&P 期货 −0.5%、KOSPI −2% | 新闻摘要（Jin10） | 数字一致；原因草稿没查到，实际有（O1） | [investingLive](https://investinglive.com/stock-market-update/asian-stocks-slide-as-friday-s-ai-rout-and-surprise-us-jobs-drop-spill-over-taiwan-down-4/)，[Global Eye 24](https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433) |
| 12/4 | Nvidia 文件：台湾出货出口合规审查 | 草稿没写 | 漏报（O1） | [Taipei Times / Bloomberg](https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960) |
| 12/4 | 2 年期收益率 | 草稿写没读到 | 有数字，两个来源冲突（O3） | [Newsquawk](https://www.newsquawk.com/headlines/treasury-wrap-t-note-futures-h7-settles-12-ticks-higher-at-105-28)，[Finimize](https://finimize.com/content/treasury-yields-slid-after-a-surprise-november-jobs-dip) |
| 12/4 | S&P 500 收盘 7,297.07 / 牛熊线 | Data Snapshot | Sheet 为准，一致；熊市线差 0.01（E3）。新闻摘要（Jin10）写 7,297.03，按规则不用 | Data Snapshot 2026-12-07 |

## 本次没查到的和局限

- Bloomberg 两篇（12/5、12/7）正文被拦，只读到标题；台湾 −5% 和 Nvidia 出货审查的因果关系，依据是 Bloomberg 标题加 investingLive 的正文，没有读到 Bloomberg 的原文。
- 12/6 Blanche 在 ABC 上“没有证据”的原话，英文来源没找到。
- 没有核实：Broadcom 下季营收共识 $37.3B（周报引用）、Adobe 和 Synopsys 等的 EPS 共识、劳动参与率 61.8%、密歇根 12 月初值 3.5%、ISM 价格分项、10 月核心 PCE 3.3%、forward P/E 17 倍（Reuters 12/1）、联邦基金区间 3.75–4.00%、S&P 对 Nvidia 的 CreditWatch、12/7 当天的财报名单、Oracle 12/14 财报日期（Reuters 只说“mid-December”）。
- FactSet 12/4 版 Earnings Insight，我也没找到（搜索只见到 11/20 版），所以草稿写“没查到”是对的。
- 10 年期：Newsquawk 结算 5.076% 和 Sheet TNX 5.022%（13:59）之间有约 5bp 的差，我没有查清原因，交给 S5 写入 Source Notes。
- 本次审计在周日 21:07 ET 后进行，周一亚洲盘还在进行中，台湾和期货的数字是写作时的盘中读数，不是收盘。

Status: complete
