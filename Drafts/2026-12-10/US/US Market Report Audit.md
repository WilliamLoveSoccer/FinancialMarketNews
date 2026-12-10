# US Market Report Audit - 2026-12-10

审计对象：`Drafts/2026-12-10/US/US Market Report - Draft.md`（Status: complete）。输入：`Drafts/2026-12-10/Data Snapshot.md`（12/9 17:02 ET 读表，complete）、`Drafts/2026-12-10/News Summary.md`（窗口 12/9 00:14–17:50 ET，全部来自 Jin10，complete），以及下面列出的原始来源。审计写于 2026-12-09（周三）约 18:55–19:10 ET，D = 2026-12-10（周四）。12/9 美股正常交易，草稿用的是 12/9 收盘，日期处理正确。本审计没有沿用草稿那一轮的上下文。

**利益声明：** 审计者同样是 Anthropic 开发的模型。下面发现 3 涉及 Anthropic 是 Broadcom 担保结构的客户，请 S5 和 Will 打折读这一条，并自己看原始链接。

## 结论：修改后通过

数字整体可靠：我核对的 20 多个数字和算术里，没有发现收盘价、Fed 决议、Broadcom 财报、信用利差的数字错误。需要改的是三处会影响判断的地方：（1）CPI 共识写成 0.2%，独立来源多数是 0.3%，看涨 +1 的理由站不住；（2）信用一节标 🔺 用的“担保”大半是 10–11 月就公开的旧信息，不是 12/9 的新变化；（3）Broadcom 担保客户之一据报道就是 Anthropic，草稿写“没查到”，应写明并加强利益声明。三处改完，概率最多动 1–2 个点，主情景（震荡）不变。

## 好的地方

- **数字干净。** 指数、VIX、10 年期、DXY、个股全部和 snapshot 一致；本周涨跌（S&P −0.53%、Nasdaq −0.51%、SPLV −1.36%）、情景点位（7,367 / 7,149）、VIX 两天 1.85%、P/E 换算 17.1、Broadcom 回款天数 36 → 51 天、free cash flow 占比 37.7% / 41.4%，我重算全部对上。
- **点阵图敏感性算得对。** 18 个点（9 人两次、8 人三次、1 人降息）时 2027 中值 4.625%，只要 1 人从两次改三次，中值变成 4.75%。这是今天最有价值的一个具体数字，保留。
- **没有被 News Summary 的错误带偏。** News Summary 写 GDPNow 1.6%，那是 12/8 的值；草稿用了 12/9 更新的 1.5%，和 [Atlanta Fed](https://www.atlantafed.org/en/research-and-data/data/gdpnow)（Updated: December 09, 2026）一致。News Summary 16:59 写 Nvidia 称“不应依赖 FY2025 年报”，这是误译：不再依赖的是内控结论和 PwC 的内控意见，财报本身没有错（[Stocktwits 引公司原文](https://stocktwits.com/news-articles/markets/equity/nvidia-says-no-issues-in-older-earnings-reports-yet-material-weaknesses-hold-up-q3-filing/cN5JmqOR9sV)：“did not result in a misstatement of NVIDIA's previously issued historical consolidated financial statements”）。草稿写“没有重述”，正确。
- **2027 核心 PCE 前值用对了。** 草稿写 2.5% → 2.7%，和 [9 月 SEP](https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20260916.pdf)（2027 核心 PCE 中值 2.5）一致。
- **回看自己的路标**（昨天 Broadcom 三条检验、40 以上看涨给高了、“Fed 已定价”只对一半）写得诚实具体，这是连续性要求最想看到的。
- **担保的分寸**：写了“敞口不等于会赔出去的钱”“不是眼下的偿付问题，而是估值问题”，没有夸大。
- **结构合规。** 今日速览顺序、3–5 条新闻、五个必需驱动因素都在结论里、基本面四部分写全、本周两天剩余 → 本周全写 / 下周短版，全部符合 Instructions。

## 审计发现

### 错误

**1. CPI 共识写成 0.2%，独立来源多数是 0.3%**

- 原文（第 4 节）：“核心环比共识 0.2%、同比约 2.9%（FinancialJuice、American Business Herald）；WSJ / Dow Jones 调查为 +0.3%”；“预测集中在 0.16–0.26，偏热到 0.4% 的概率很小，更可能的结果是‘让人松口气’”；概率“调整三：CPI 预测偏软，看涨 +1”。
- 证据：
  - Dow Jones / WSJ 调查（12/4 14:15 ET）：核心环比 +0.3%（10 位经济学家），headline −0.1%，核心同比 2.9%（[Morningstar / Dow Jones](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)）。
  - RBC（12/4）：“we forecast a rise of 0.3% m/m”（[RBC](https://www.rbc.com/en/economics/us-week-ahead/us-week-ahead-fed-hike-wont-solve-the-inflation-problem/)）。
  - Continuum Economics（12/9 更新）：“a third straight 0.3% increase”，四舍五入前 0.28%（[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)）。
  - 草稿列的五家两位小数预测（0.16–0.26）只来自 FinancialJuice 一家，我打不开该页，无法复核。Bloomberg 中值 0.2% 只出现在 watchlist 转述里，我没找到原文。
- 对结论的影响：0.3% 在草稿自己的信号表里是 🟡 震荡信号，不是看涨。把“偏软”当主读数，给了看涨 1 个点，也让“更可能让人松口气”的判断偏乐观。概率影响约 1 个点，不改主情景。
- 修改：第 4 节写成“核心环比共识 0.2–0.3%，多数调查 0.3%（DJ/WSJ 0.3%，RBC 0.3%，Continuum 0.28%）；FinancialJuice 列的银行预测 0.16–0.26 偏低”。删去“调整三”里“CPI 预测偏软，看涨 +1”，概率回到约 16 / 64 / 20；或者保留 +1，但要写出为什么不采用多数调查的 0.3%。“我的判断”改成“最可能是 0.3%（连续第四个月），符合预期、不算松口气”。附带：初请共识 DJ 为 19.0 万（同一 Morningstar 页），草稿 19.1 万（Trading Economics），差别可忽略，写“约 19 万”即可。

**2. 信用一节 🔺 的依据大半是旧信息，被写进了“今天变了什么”**

- 原文（第 1b 节“今天变了什么”）：Nvidia“担保上限 $105B 支持 OpenAI 租用的俄亥俄园区；对 neocloud 的承诺 $32B”；第 3 节：“标 🔺 的原因是第 1b 节的两组担保和应收账款：Broadcom 约 $50B、Nvidia 上限 $105B”；今日速览：“新问题也冒出来了”。
- 证据：
  - Nvidia $105B 俄亥俄担保在 7 月季度的 10-Q 就披露了，CNBC 10/24 已报道（[FourWeekMBA](https://fourweekmba.com/ai-nvidias-105b-guarantee-tops-six-months-of-free-cash-flow/)）；担保合计 $118B、neocloud 承诺 $32B、季度营收 $115.8B（+103%）都是 11/18 财报时公开的（[Data Center Knowledge, 11/18](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)）。DCK 还写明这些担保“随每栋楼建成才生效，第一栋预计在 fiscal 2029”。
  - Broadcom 的残值担保也不是 12/9 才出现：10/26 的 8-K（Item 2.03）已披露对一个 SPV 的 residual value support，最大潜在负债约 $43B（未贴现），按“租约未付余额的 72.5% 减去设备变卖价值”计算，公司称发生概率低（[Broadcom 8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000119312526434271/d148323d8k.htm)）。
  - 12/9 真正新的东西是：CFO 给出了敞口路径（11/1 为 $1.5B，FY2027 末约 $50B），并确认共有两份此类协议（[Bullished](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/)，归于 CFO Amie Thuener 在电话会上的发言；[Investing.com 文字稿](https://in.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-5749875)的摘要部分一致，原话段我没读到）；以及 Nvidia 10-Q 里 neocloud 融资延后和更长账期的措辞（来自 News Summary 的 Jin10 条目，10-Q 原文我打不开）。
- 对结论的影响：“风险往卖家资产负债表上挪”这个判断本身成立，但它不是今天冒出来的；市场 10–11 月已经见过这些数字。把旧信息当新变化，会高估今天 🔺 的分量，也让 1b、3 两节显得比实际更“新”。对概率影响小（草稿只给看跌 +2 里的一部分）。
- 修改：1b 和第 3 节把 Nvidia 的 $105B / $118B / $32B 移到“没变的”或“市场押注什么”，注明“11/18 已公开”；Broadcom 写成“10/26 8-K 已披露约 $43B 最大负债；12/9 新增的是敞口路径 $1.5B → 约 $50B 和第二份协议”。今日速览的“新问题也冒出来了”改为“老问题被量化了”。第 3 节的 🔺 要么只靠“Broadcom 敞口路径 + Nvidia 写明 neocloud 延后”这两条新信息来支撑，要么改 ➖。

### 遗漏

**3. 担保客户之一据报道是 Anthropic，草稿写“没查到”**

- 原文（1b 利益声明）：“上面两家受担保客户是谁我没查到，不能排除和 Anthropic 有关。”
- 证据：10/26 Bank of America、Blackstone、Citi、Morgan Stanley 宣布一笔 $63B 融资：SPV 买下 Broadcom 的芯片并“lease them to Anthropic”，“Broadcom is providing residual value support equal to the first lien portion”（[24/7 Wall St., 10/26](https://247wallst.com/cards/bank-of-america-blackstone-citi-and-morgan-stanley-announce-landmark-63-billion-avgo-press-release-01m5xk7f2rg0gbzn97wt189v5f)）。同一天的 8-K 没写客户名。Bullished 另写 Anthropic 预计在 2027 年成为 Broadcom 最大的算力客户（未核实）。
- 对结论的影响：这直接落在草稿自己的主链条上（“模型公司的钱不够快 → 卖家垫钱”）：被担保的是模型公司的租约。也让利益声明从“不能排除”变成“已有报道”，读者需要知道。
- 修改：1b 写“据 24/7 Wall St. 报道，10/26 那笔约 $43B 担保对应的 $63B 融资是租给 Anthropic 的（8-K 未点名；Broadcom 新闻稿未读）；第二份协议的客户没查到”。利益声明改成具体的：“我由 Anthropic 开发，而 Anthropic 据报道是这一担保结构的承租方，这一节对 Broadcom 担保的评价存在直接利益冲突。”S5 最好读一下 Broadcom 10/26 新闻稿（24/7 Wall St. 页上的链接 broadcom.com/company/news/financial-releases/64786），确认客户名。

**4. Broadcom 对 2028 年的“打折”说法没写**

- 原文（1b）：“FY2028 没有给新数字。”
- 证据：Bullished 写 CEO 在电话会上说 2028 年在跟踪约 40 个数据中心站点，假设其中约 60% 当年部署（“haircut”），2027 年站点“well underway, although some have delays”（[Bullished](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/)）。9 月 Q3 电话会给过 FY2028 约 $230B 的 AI 收入展望（[Nasdaq，Q3 电话会要点](https://www.nasdaq.com/articles/broadcom-q3-earnings-call-highlights)）。
- 对结论的影响：草稿说“2027 年需求见顶的说法我现在压低权重”。公司自己给 2028 打了约四成折扣，这是对“见顶”论最直接的一条证据，应该放进来（方向是给 2028 的乐观打折，不是 2027）。
- 修改：1b 加一行“CEO 称 2028 年跟踪约 40 个站点、按约 60% 部署假设（Bullished，单一来源，原话未读）；9 月给的 FY2028 约 $230B 本次没有重申”。

**5. 债务上限和 Cook 听证两条政策信息漏了**

- 原文（第 5 节）只写拨款；“下次检验”写“12/14 Cook 听证”。
- 证据：News Summary 16:00 条：财政部数据显示截至 12/8 距 $41.1 万亿债务上限还剩约 $4,800 亿（Jin10）；07:24 条：Cook 拟缺席 12/14 白宫解职听证（Jin10）。
- 对结论的影响：本周影响小。但债务上限会和拨款纠缠到 2027 年一季度，是 下周展望 之后的政策风险；Cook 不出席会让“12/14 听证”这个检验点可能不出结果。
- 修改：第 5 节加一行“债务上限余额约 $4,800 亿（12/8，Jin10；英文来源可用财政部 Daily Treasury Statement / Debt to the Penny 核对），X-date 估计没查到”；下次检验改为“12/14 Cook 解职听证（Cook 拟缺席，Jin10）”。

### 弱点

**6. 几项只有 Jin10 的数据发布被当成数字使用**

- 原文：EIA 原油 +236 万桶、汽油 +442 万桶、精炼油 +589 万桶；10 月批发销售 +1.1%（预期 +2.4%）；MBA 30 年按揭 7.35%；USD/JPY 161.17；FedWatch 到 3 月的 54.2% / 38.9% / 7%；“2 年期自 2025 年 7 月以来首次高于 5 年期”。
- 依据：Getting Market Data Instructions 写明 Jin10 只能作为数据发布的共识和前值，以及当天油价、金价的初值；官方发布要从官网取。草稿给这些都标了 (Jin10)，是透明的，但仍不合规则。
- 影响：这些数字都不支撑概率或警报，影响小。
- 修改：EIA 数字用 EIA Weekly Petroleum Status Report 官网核对，批发销售用 Census，按揭利率用 MBA 周报；找不到就把句子改成定性描述，或删掉。FedWatch 已有 73.5% 与 InvestmentNews 一致，其余档位写“Jin10 读数，未核对”即可。

**7. 10 年期的时间戳不必再“推断”**

- 原文：“Sheet TNX 49.37，13:59；时区未确认，我推断是美中时间、即决议后的收盘”。
- 证据：Yahoo Finance 收盘后的报价栏显示 10 年期 4.937%，−6.7bp（[Yahoo Finance](https://finance.yahoo.com/economy/policy/article/fed-raises-interest-rates-by-quarter-percentage-point-projects-at-least-2-more-hikes-next-year-205600290.html)，页面抓取于 12/9 16:30 ET）。
- 修改：把“推断”改成“与 Yahoo Finance 收盘报价 4.937%（−6.7bp）一致”，“约 5–9bp”改成“−6.7bp（Yahoo）”。另一篇 TLDR 写收于 4.96%，是 AI 汇编的二手来源，不采用。

**8. 情景命名仍和 Instructions 的 Language 一条不一致（规则问题，不算草稿错误）**

- 草稿已自己说明：按 Direction call 写 看涨 / 震荡 / 看跌，而 Language 一条要求 牛市 / 震荡 / 熊市；周报用的是后者。这是 Instructions 内部矛盾，已经连续第四天。
- 修改：草稿无须改。建议周报把这一条作为待批准的修改写进 `Weekly Reports/Improvement Log.md`，请 Will 定一个写法。

## 来源核对

| 日期 | 指标 | 来源 | 结果 | 证据链接 |
| --- | --- | --- | --- | --- |
| 12/9 | Fed 加息到 4.00–4.25%，全票 | Yahoo Finance | 一致 | [Yahoo](https://finance.yahoo.com/economy/policy/article/fed-raises-interest-rates-by-quarter-percentage-point-projects-at-least-2-more-hikes-next-year-205600290.html) |
| 12/9 | 2027 点阵：9 人两次、8 人三次、1 人降两次；Warsh 未交点 | Yahoo Finance | 一致 | [Yahoo](https://finance.yahoo.com/economy/policy/article/fed-raises-interest-rates-by-quarter-percentage-point-projects-at-least-2-more-hikes-next-year-205600290.html) |
| 12/9 | 2027 核心 PCE 2.7%（前值 2.5%）、2027 失业率 4.2%（前值 4.1%） | Yahoo Finance；Fed 9 月 SEP | 一致 | [Yahoo](https://finance.yahoo.com/economy/policy/article/fed-raises-interest-rates-by-quarter-percentage-point-projects-at-least-2-more-hikes-next-year-205600290.html)、[Fed 9 月 SEP](https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20260916.pdf) |
| 9/16 | 9 月 SEP 利率中值 4.1 / 4.1 / 3.9，长期 3.2；GDP 2026 2.3 | Fed | 一致（12 月的 4.6 / 4.1 / 3.4 只经 Jin10 和 StockAnalysis，后者我打不开） | [Fed 9 月 SEP](https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20260916.pdf) |
| 12/9 | S&P 500 7,258.07（+0.01%）、Nasdaq 24,063.38、Dow 50,735.17、VIX 20.73、10 年期 4.937% | Snapshot；Yahoo 收盘报价栏 | 一致 | [Yahoo](https://finance.yahoo.com/economy/policy/article/fed-raises-interest-rates-by-quarter-percentage-point-projects-at-least-2-more-hikes-next-year-205600290.html) |
| 12/9 | 盘中最多跌约 1.4% | TLDR（AI 汇编，二手） | 一致（7,157 这个点位没有独立核对） | [TLDR](https://tldrdailynews.com/news/business/economy/fed-hikes-rates-to-425percent-signals-two-more-increases-in-2027-kqmglwfyu8) |
| 11/1 季度 | Broadcom 营收 $35.44B（+97%）、AI 半导体 $22.3B、EPS $3.91、Q1 指引 $38.7B / AI $26.0B、operating margin 约 66% | Broadcom 8-K | 一致 | [8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm) |
| 11/1 季度 | Broadcom FCF $13.344B（新闻稿写 38%）、上年同期 $7.466B、FY26 $45.281B；应收 $19.91B（上年 $7.145B） | Broadcom 8-K | 一致（草稿 37.7%、41.4%、回款天数均重算无误） | [8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm) |
| 12/9 | Broadcom FY2027 AI 收入 $115B → $125B；Q4 毛利率 73%、Q1 约 71% | 电话会文字稿（原文段） | 一致 | [Investing.com 文字稿](https://in.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-5749875) |
| 12/9 | Broadcom 担保 $1.5B → 约 $50B、两家客户 | Bullished（归于 CFO）；文字稿摘要 | 一致，但不是原话；10/26 8-K 已披露约 $43B | [Bullished](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/)、[8-K 10/26](https://www.sec.gov/Archives/edgar/data/0001730168/000119312526434271/d148323d8k.htm) |
| 11/18 | Nvidia 季度营收 $115.8B（+103%）、担保 $118B / 俄亥俄 $105B、neocloud $32B | DCK | 数字一致，但发布日期是 11/18，不是 12/9（发现 2） | [DCK](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees) |
| 12/4 | Nvidia 历史财报无误、无重述 | Stocktwits 引公司文件 | 一致；News Summary 的“不应依赖 FY2025 年报”是误译 | [Stocktwits](https://stocktwits.com/news-articles/markets/equity/nvidia-says-no-issues-in-older-earnings-reports-yet-material-weaknesses-hold-up-q3-filing/cN5JmqOR9sV)、[StockAnalysis](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses) |
| 12/8 | high yield OAS 3.60%（12/7 3.63%） | FRED | 一致 | [FRED](https://fred.stlouisfed.org/graph/?g=16RH9) |
| 12/9 | GDPNow Q4 1.5% | Atlanta Fed | 一致（News Summary 的 1.6% 是 12/8 旧值） | [Atlanta Fed](https://www.atlantafed.org/en/research-and-data/data/gdpnow) |
| 12/4–12/9 | 11 月核心 CPI 共识 | DJ/WSJ 调查、RBC、Continuum | 草稿偏差：多数是 0.3%，草稿写 0.2%（发现 1） | [Morningstar/DJ](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)、[RBC](https://www.rbc.com/en/economics/us-week-ahead/us-week-ahead-fed-hike-wont-solve-the-inflation-problem/)、[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm) |
| 12/4 | 初请共识 | DJ/WSJ 调查 19.0 万 | 基本一致（草稿 19.1 万） | [Morningstar/DJ](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead) |
| 12/4 | 11 月成屋销售共识 | DJ/WSJ 调查 360 万 | 不同来源：草稿用 Jin10 的 365 万；实际值 349 万没有找到英文来源核对 | [Morningstar/DJ](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead) |
| 12/7 | Oracle 12/14 盘后公布财报 | Oracle IR | 一致 | [Oracle IR](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx) |
| 12/4–12/9 | 本周涨跌、SPLV、P/E 换算、情景点位、VIX 两天波动、旧口径 9 / 63 / 28 | Snapshots 和我的重算 | 一致（旧口径我算出约 10 / 63 / 27，在简化模型误差内） | `Drafts/2026-12-05/Data Snapshot.md`、`Drafts/2026-12-10/Data Snapshot.md` |

## 本次没查到的和局限

- **打不开的页面：** Nvidia 10-Q 原文（SEC 页无法抓取），所以应收账款 $81.0B / $38.5B、“reasonably possible and could be material”、调查机构名单、neocloud 延后原话都没能用原文核对；StockAnalysis 的 Fed 页、TheStreet 两页、Motley Fool、FinancialJuice、Trading Economics、NAR、BeInCrypto、Adobe（Yahoo）、Forbes、Oninvest、TLDR 拨款页都没打开。
- **没核对的项目：** Adobe 财报和指引；Microsoft 下跌原因；Micron +11%、SpaceX +2.1%；Nvidia 和 Broadcom 盘后价（各来源互相矛盾：Jin10 −5%，Reuters 经 watchlist +1.6%，BeInCrypto $125.87 → $136.00）；12/9 参议院拨款进展（找到的英文页都是 12/1 或更早）；FactSet 12/4 数字；10/6 高点 7,818.93；CME FedWatch 各档；Ciena、Costco 共识；Brent 结算；ECB、BoJ、PPI、零售销售、新屋开工的日期；real yield 2.89%。
- **Broadcom 担保原话：** 文字稿页只读到前约 40%，担保段落来自页面的机器摘要和 Bullished 转述，不是逐字原话。$43B（10/26 8-K，单一 SPV 的最大负债）和 $50B（FY2027 末预计敞口）之间的关系，没有来源说明。
- **Anthropic 是承租方** 只来自 24/7 Wall St. 一家，Broadcom 自己的新闻稿没读到。
- 审计没有做完整的覆盖面搜索，只对照了 News Summary 和上面几次针对性搜索。

Status: complete
