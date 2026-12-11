# US Market Report Audit - 2026-12-11

审计对象：`Drafts/2026-12-11/US/US Market Report - Draft.md`（S3 重写版，commit 97d6620，12/10 约 22:15–22:30 ET，按新版 `Instructions/US Market Recap Instructions.md` 写）。审计时间：2026-12-10 约 22:30–23:30 ET。D = 2026-12-11（周五）；12/10（周四）美股正常交易。

输入：Data Snapshot（12/10 17:02 ET 读表，Status: complete）、News Summary（Jin10，12/10 00:30–17:50 ET，Status: complete）、watchlist（Status: complete）、`Reports/2026-12-10/US Market Report.md`、Weekly Report 2026-W49，以及下面列出的原始来源。

本文件替换同日 19:01 的审计（commit cb5d16c）。那份审计针对的是旧格式草稿（commit 0a26310），草稿已被重写，所以这是对新草稿的完整重审。旧审计里已经核对过、这次仍然适用的结论，我标“沿用 12/10 19:01 审计”。

利益声明：审计者同样由 Anthropic 开发。草稿里涉及 Anthropic 的条目（Nscale 合同、Broadcom 担保的承租方、12/15 解禁）我只核对事实，不对 Anthropic 本身做判断。

## 结论：修改后通过

主判断站得住：这天是一轮大范围减仓，导火索是 AI 融资（Nscale 停工），不是 CPI 和利率。原始来源支持这一点：10 年期和 2 年期收盘都下行约 4bp，美元和国债被买，黄金、Bitcoin 被卖，约 95% 成分股下跌；Reuters 的亚洲早盘稿也把 Nscale 写成这轮抛售的起点。

这次没有找到会改变结论的事实错误。要改的是几处精度和来源问题：2 年期收盘、30 年期拍卖漏了 tail、Costco 关税退款的说法、Nvidia 内控写成“刚承认”。另外有两条规则问题：当天原因里的盘中指数读数只来自 Jin10，1b 没有 依据 标签。改完不影响任何 driver 的状态。

## 好的地方

- **当天原因写得对，也写得诚实。** 它没有跟 AP 标题说“通胀吓跌了股市”，而是用收益率下行来反驳，这正是 Instructions 要的检查（“if rates are blamed, did yields rise?”）。它也写明了“减仓是从价格推出来的，不是直接看到的”。这两点要保留。
- **算术全部复核通过**（用 Snapshot 原始数字重算）：本周 S&P 500 −3.43%（7,297.07 → 7,046.57）、Nasdaq −3.52%（24,186.78 → 23,334.34）；当天跌 211.50 点；距 10/6 高点 7,818.93 −9.88%，再跌 0.135% 即 −10%；NVDA 本周 −9.54%；SPLV 本周 −3.38%、当天 −2.05%；VIX 26.23 对应一天 1.65%、一周 3.64%；7,046.57 / $427.70 = 16.48 倍，盈利收益率 6.07%；17.5 × 7,046.57 / 7,405.98 = 16.65；7,046.57 / $402.64 = 17.50；$750B / $50B = 15；Brent 到 $100 还差 10.9%；VIX 离 30 差 3.77。
- **FactSet 引用准确，包括价格日期。** 17.5 倍、5 年均值 19.7、10 年均值 19.1、CY2027 EPS $427.70（12/3 值）、增长 16.5%、Q4 2026 增长 29.5%、打折后 $402.64 都和 FactSet 12/4 版一致；FactSet 用的收盘价 7,405.98 就是 12/3 收盘，草稿“按 12/3 价格”写对了。
- **吸收了旧审计的修正。** 10 年期不再用 Sheet 13:59 读数当收盘；Oracle CDS 只写 12/4 的 384.87bp、>400bp 标为未确认；Monarch 金额按口径并列（$69B 全园区 vs 至少 $30B 这一期）；涨跌家数、TSMC 都补上了。
- **结构合规。** 三部分加折叠 Sources；一句话总结是完整段落；重要新闻 5 条，每条都有粗体标题和一句 解读；五个必需 driver 都在，市场基本面排第一、四部分各有状态和标记、篇幅最长；其他 driver 按当天重要性排序；有图例；文首只有利益声明。
- **连续性写清楚了。** 直接承认 12/10 日报把重点放在 CPI、把“卖家垫钱”当慢变量是错的；也写明本周已跌出 W49 主情景的 ±1.5% 区间。

## 审计发现

### 错误

没有发现会改变结论的事实错误。下面“薄弱点”里有几处数字精度问题，影响都很小。

### 遗漏

**O1. 30 年期拍卖漏了 tail，“需求正常偏好”只说了一半。**
- 原文（第 3 节）：“30 年期国债拍卖需求正常偏好”；依据只列了 5.30%、bid-to-cover 2.57、近六次平均约 2.45。
- 证据：得标 5.300%，when-issued 5.289%，**tail 1.1bp，是 6 月以来最大**；同时 bid-to-cover 2.57 高于均值、indirect 70.8%、dealer 8.1% 低于均值 9.4%（[TokenPost 12/10](https://www.tokenpost.com/news/investing/72879)、[RTTNews 12/10 13:10 ET](https://www.rttnews.com/3722336/thirty-year-bond-auction-attracts-above-average-demand.aspx)、[Helious](https://helious.io/news/auc-912810UY2-2026-12-10/30-year-bond-auction-in-line)，三家数字一致，只是标题各取一面）。
- 对结论的影响：不改“利率不是扳机”，但“需求偏好”应该写成“需求不差，但定价偏弱”。
- 修改：改成“30 年期 $22B 标售：得标 5.300%，比 when-issued 高 1.1bp（6 月以来最大 tail），但 bid-to-cover 2.57 高于均值约 2.45，dealer 只接 8%。需求不差，投资者要了更高的收益率”。来源换成 TokenPost 或 RTTNews，Company Chronicle 可以留作第二来源。

**O2. 卖方当天集体上调加息预测，没写进 Fed 一节。**
- 证据：News Summary 01:58–10:11：Morgan Stanley 改为 2027 年 1 月和 4 月各加 25bp，Barclays、UBS、HSBC 都把 3 月加息加进预测（Jin10）；watchlist 第 46 行引 [Reuters factbox](https://srnnews.com/factbox-wall-st-brokerages-expect-fed-to-raise-rates-in-2027-as-inflation-persists/)。市场定价方向相反：1 月加息概率从 CPI 后约 80% 回到 17:02 的 71.2%（Jin10）。
- 对结论的影响：这条支持第 3 节的“托底的指望变弱”，也说明“利率与 Fed ➖”背后有两个相反的力量：卖方更鹰、市场定价略退。
- 修改：第 3 节依据加一行“卖方预测上调：MS、Barclays、UBS、HSBC 把 2027 年加息预测往前或往多改（Reuters factbox，经 watchlist）；市场定价同日略退”。

**O3. 伊朗关于霍尔木兹的新声明没有出现在“政策与地缘”。**
- 证据：News Summary 16:06：伊朗称从 2027-01-01 起，停靠以色列港口的船舶 24 个月内不得通过霍尔木兹海峡（Jin10，我没找到英文原文）。
- 对结论的影响：当天油价没动（Brent +0.5%），不改 ➖。但第 5 节要说明“查了什么、为什么没动”，这条是最直接的油价风险。
- 修改：第 5 节“中东和油”加一句，并写明当天 Brent 没有反应；没有英文来源就标 Jin10。

### 薄弱点

**W1. 当天原因里的盘中指数读数只来自 Jin10，不符合 Market Data 规则。**
- 原文：“开盘跌约 0.6%，半小时内几乎收复，之后一路走低”；Sources 也写明“盘中走势……只来自 Jin10”，“‘主要原因’里的盘中形态依赖上面这几个读数”。
- 证据：`Instructions/Getting Market Data Instructions.md` 规定 Jin10 只能用作数据发布的共识和前值、以及当天金价和油价的初步读数；指数价格不在其中。Nebius “收盘约 −10%” 同样只来自 Jin10。
- 对结论的影响：这段是用来说明“不是一条消息砸出来的”。结论本身有别的证据（宽度、跨资产、收益率），不靠这几个数。
- 修改：删掉 −0.60% 和半小时收复这两个数字，保留定性的一句“盘中没有找到单一触发点，跌幅是全天逐步扩大的”；或者用英文来源替换：AP 的 13:57 ET 读数是 S&P 500 −2.6%、Dow −1,418 点（[AP 经 BNN Bloomberg，14:12 ET 更新](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)），能说明下午还在扩大。Nebius 改写成“Nebius 大跌（Jin10 称近 10%）”放进 Sources，正文用 Forbes 快照并标“未标时间”。

**W2. 2 年期写成“约 4.78%”，漏了它也下行。**
- 原文：今日速览和第 3 节“2 年期约 4.78%”。
- 证据：两家收盘读数是 4.7523%（−3.77bp，[Longbridge / Wallstreetcn 收盘稿，12/10 23:09 UTC](https://longbridge.com/en/news/308399915)）和 4.757%（−4.6bp，TheStreet，沿用 12/10 19:01 审计）；Babypips 只写“held near 4.78%”（[Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)）。另外，Goodman Macro 的 4.78% 是 12/9 的收盘，不是 12/10（[Goodman Macro](https://www.goodman-macro.com/en/articles/20261210-main/)）。
- 对结论的影响：**加强**草稿的判断。CPI 后短端先升，收盘反而降了约 4bp，说明 Fed 路径当天没有被重新定价得更鹰。
- 修改：写成“2 年期约 4.75%，较周三降约 4bp（Longbridge 收盘稿；TheStreet 4.757%）”。10 年期写法不用改：Longbridge 4.9112%（−4.01bp）、Babypips 4.92%（−4.0bp）、AP“4.92%, where it was late Wednesday”，“持平到低约 4bp”正好覆盖。

**W3. 估值一节两端用了不同口径的 10 年期。**
- 原文（1c）：盈利收益率差“约 1.15 个百分点，周三约 0.96”；第 3 节“本周从 5.01%（12/4，H.15）回落约 9bp”。
- 证据：今天用的是媒体收盘 4.92%；周三的 0.96 是用 Sheet TNX 13:59 读数 4.937% 算出来的（7,258.07 / 427.70 → 5.893% − 4.937%）；12/4 用的是 H.15。Market Data 规则要求一次计算两端用同一个口径。
- 对结论的影响：很小（几个 bp）。
- 修改：周三也用媒体收盘（各家 4.92%–4.95%，所以差值约 0.94–0.97），或者只写今天的 1.15、去掉对比；“本周回落约 9bp”改成“12/4 的 H.15 是 5.01%，今天的 H.15 要 12/11 才发布；媒体收盘口径本周回落约 8–9bp”。

**W4. Costco：关税退款“大多”用来降价，和公司公告的说法不一致；营收共识没有来源。**
- 原文（1a）：“公司说关税退款大多会用来降价”；重要新闻 4：“营收 $75.77B，高于共识约 $75.02B”。
- 证据：公告原文是 IEEPA 关税退款带来每股 $0.26 收益，“less partial investment of those refunds in increased member values”（[Costco 8-K，12/10](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000181/costex9918-k121026.htm)）。“大多”来自 Investing.com 对电话会的转述（[Investing.com](https://www.investing.com/news/company-news/costco-q1-fy2027-slides-sales-surge-127-eps-beats-on-tax-gains-93CH-5080698)）。营收共识：Investing.com 的写法隐含约 $74.54B，草稿写约 $75.02B，草稿没给来源，我也没找到 $75.02B 的出处。其余数字都对：营收 $75,767M、GAAP EPS $5.66、一次性项目合计 $0.73、扣除后约 $4.93（共识 $4.92）、不含汽油和汇率的同店 +7.7%、客流 +4.5%、盘后 +0.22%。
- 对结论的影响：不改“扎实但没有惊喜”的判断。
- 修改：改成“公司说会把部分关税退款用于降价（8-K）；电话会上管理层说大部分会让利给会员（Investing.com 转述）”；营收共识写“各家共识约 $74.5B–$75.0B”并标来源，或者删掉共识只留 EPS 对比。

**W5. Nvidia 的内控写成“周三刚承认”，夸大了新意。**
- 原文（当天原因第三条）：“它周三刚承认财务内控失效”；1b：“同一天的旁证：Nvidia 的季报写明……”。
- 证据：12/9 16:41 交的 10-Q 写的是 disclosure controls 无效，而且这一点在延期通知时已经披露；12/10 日报自己写“财务数字本身不是新消息”，watchlist 第 22 项写“已知事项不变：disclosure controls 无效”。10-Q 是 12/9（周三）交的，不是“同一天”（12/10）。
- 对结论的影响：“Nvidia 自己的问题”这一条的主要依据是周四的听证，不是 10-Q，所以不改结论。
- 修改：改成“它周三交的 10-Q 确认 disclosure controls 无效（之前已披露），周四又……”；1b 的“同一天的旁证”改成“前一天（12/9）的旁证”。

**W6. 板块数据写成“没有第二个来源”，其实有。**
- 原文（Sources）：“板块涨跌……来自 Portfolio Terminal……没有第二个来源核对”。
- 证据：TheStreet 收盘稿给的是 S&P 板块指数：Materials −3.9%、Tech −3.8%、Industrials −3.6%，Staples 和 Energy 各 −1.6%（沿用 12/10 19:01 审计）；Private Banker 写 XLK −4%（[Private Banker，12/11 01:35 UTC](https://leprivatebanker.com/2026/12/11/asian-stocks-slide-up-to-4-at-the-open-as-chip-names-lead-selloff-extended-from-wall-street/)）。两组数字差别来自 ETF 和板块指数的口径不同。
- 修改：正文写“Tech −3.8%（板块指数，TheStreet）/ −4.2%（ETF，Portfolio Terminal）”，或者统一用板块指数；Sources 删掉“没有第二个来源”。

**W7. “Fed 还在加息”作为第二个原因，和当天的定价方向有点拧。**
- 原文：一句话总结和当天原因都把“Fed 还在加息、没人托底”列为第二原因。
- 证据：当天 2 年期收盘降约 4bp（见 W2），1 月加息概率从 CPI 后的 80.4% 回落到 71.2%（Jin10）。也就是说，当天的 Fed 路径定价是在变温和，不是变鹰。
- 对结论的影响：草稿自己已经写了“Fed 是背景，不是扳机”，所以不是错误；但把它排在“第二个原因”，读者容易理解成当天的推动力。
- 修改：可以改成“放大因素”而不是“原因”，例如“Fed 不是当天的原因，而是让跌势没有缓冲的背景”；一句话总结同步改。保留也可以，但要把“当天加息定价其实回落了”放在同一段。

**W8. 多出一节“接下来几天最该看的”（规则问题，轻微）。**
- 证据：新版 Instructions 要求“three parts, then Sources”，并说“The morning US Market Outlook covers where the market goes next”。各 driver 里已经有“接下来”。
- 修改：S5 可以删掉这一节，把 Oracle 12/14 这一条留在 1b 和 1d（草稿已经写了），其余已在各 driver 的“接下来”里。保留也不影响事实，只是和新版结构不一致。

**W9. 1b 没有“依据”标签（规则问题，轻微）。**
- 证据：Instructions：每个 driver 小节要有 依据，只放支持状态的数字，包括市场定价。1b 有“没有变的”“市场定价”，但没有 依据。
- 修改：把 TSMC、capex 指引、Nscale 金额、半导体 ETF 和 neocloud 跌幅收进“**依据：**”一段。

## 来源核对

| 日期 | 指标 | 来源（草稿用的） | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12/10 | S&P 500 7,046.57（−2.91%）、Nasdaq −3.03%、Dow −3.13% | Snapshot | 一致 | [Investing.com 12/11](https://za.investing.com/news/stock-market-news/asia-stocks-tumble-as-ai-funding-fears-hammer-chipmakers-4623554)：2.9% / 3% / 3.1% |
| 12/10 | 约 95% 成分股下跌，“近三周最差” | AP | 一致 | [AP 经 BNN Bloomberg 14:12 ET](https://www.bnnbloomberg.ca/markets/2026/12/10/the-sp-500-tumbles-2-and-the-dow-drops-1300-points-in-a-near-wipeout-on-wall-street/)：“Roughly 95 per cent”“worst day in nearly three weeks” |
| 12/10 | 10 年期收约 4.92%，持平到 −4bp，盘中高 4.99% | AP、Swissinfo、Babypips | 一致 | [Longbridge](https://longbridge.com/en/news/308399915)：4.9112%，−4.01bp，区间 4.9052–4.9915%；[Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)：−4.0bp 到 4.92% |
| 12/10 | 2 年期约 4.78% | Babypips | 智能体误读（取了“held near”的约数，漏了日变动） | Longbridge 4.7523%（−3.77bp）；TheStreet 4.757%（经 12/10 19:01 审计） |
| 11 月（12/10 发布） | CPI −0.1% / 3.7%；核心 +0.2% / 2.9%（前三月 +0.3%）；shelter +0.4%（10 月 +0.3%）；服务 +0.3%；汽油 −8.6%；能源同比 +13.9% | BLS | 一致 | [BLS CPI 11 月](https://www.bls.gov/news.release/pdf/cpi.pdf)；[BLS CPI 10 月](https://www.bls.gov/news.release/archives/cpi_11102026.htm)：shelter +0.3% |
| 12/9、12/8、12/4 | high yield OAS 3.65% / 3.60% / 3.55% | FRED | 一致 | [FRED](https://fred.stlouisfed.org/graph/?g=16RH9)：页面 12/10 11:19 CST 更新，12/10 值下次发布 12/11 |
| 11 月（12/9 发布） | 成屋销售 349 万套，2010 年 7 月以来最低 | NAR | 一致 | [NAR 12/9](https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november)：3.49M，−6.2%（10 月修正为 3.72M），“lowest since July 2010” |
| 11 月 | TSMC 营收 NT$561.9B，同比 +63.5%、环比 −4.3% | TSMC 6-K | 一致 | [TSMC 6-K 12/10](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)：NT$561,907M |
| 12/3 | forward P/E 17.5（5 年 19.7，10 年 19.1）；CY2027 EPS $427.70、+16.5%；Q4 +29.5%；$402.64 | FactSet 12/4 | 一致 | [FactSet Earnings Insight 12/4](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf) |
| 12/10 | Costco 营收 $75.77B、GAAP $5.66、一次性 $0.73、同店 +7.7%、客流 +4.5% | Costco 8-K、StockAnalysis | 一致 | [8-K](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000181/costex9918-k121026.htm)、[heygotrade](https://www.heygotrade.com/en/news/costco-q1-fiscal-2027-earnings/) |
| 12/10 | Costco 营收共识约 $75.02B；“退款大多用来降价” | 未注明 | 存疑 | Investing.com 隐含营收共识约 $74.54B；8-K 写“partial investment” |
| 12/10 | 30 年期 $22B：5.30%（上次 5.441%）、BTC 2.57、均值约 2.45 | Company Chronicle | 一致，但漏了 tail 1.1bp | [TokenPost](https://www.tokenpost.com/news/investing/72879)、[RTTNews](https://www.rttnews.com/3722336/thirty-year-bond-auction-attracts-above-average-demand.aspx) |
| 12/9 | Fed 加 25bp 到 4.00–4.25%，2027 年再加约两次 | 12/10 日报、watchlist | 一致 | [Goodman Macro](https://www.goodman-macro.com/en/articles/20261210-main/)（12/9 收盘复盘） |
| 12/10 | 现货金约 $3,695（−3.6%）；USD/JPY 约 161.7 | Bloomberg 经 Swissinfo、Babypips | 一致 | [Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)：金 $3,694（−3.4%），USD/JPY 161.71 |
| 12/10 | DXY 105.70，2025 年 3 月以来最高 | Snapshot、watchlist（The Library） | 一致（方向） | 11/30 的 104.59 已是“highest since March 2025”（[Newsquawk](https://www.newsquawk.com/headlines/us-fx-wrap-dollar-rallies-highest-level-since-march-2025)），12/10 的 105.70 更高；没有找到第二家 12/10 当天的原话 |
| 12/11 亚洲早盘 | Nikkei −3.0%，KOSPI −3.95% | Kaohoon | 一致（盘中） | [Reuters 经 Business Recorder，02:52 UTC](https://www.brecorder.com/news/40453140/stocks-slide-on-ai-financing-worries-bonds-and-dollar-gain)：两者各约 −3%；[Investing.com](https://za.investing.com/news/stock-market-news/asia-stocks-tumble-as-ai-funding-fears-hammer-chipmakers-4623554)：Nikkei −3.3%，KOSPI 盘中最多 −5% |
| 12/11 早 | Nasdaq 期货约 −1.1%，S&P 期货约 −0.5%（20:52 ET） | ChainCatcher | 大致一致 | Investing.com：Nasdaq 100 期货 02:37 GMT 约 −1%；Business Recorder：−0.6% |
| 12/10 | 盘中开盘 −0.60%、半小时收复 | Jin10 | 规则问题（指数价格不能只用 Jin10） | 没有找到英文的开盘读数；AP 13:57 ET −2.6% |
| 12/10 | Bitcoin 跌向 $47,000 | AP | 部分核对 | AP 14:12 ET 版：“fell below $48,000”；收盘版没读到 |
| 12/10 | Builders FirstSource −6.7%、Lennar −4.3% | AP | 部分核对 | AP 14:12 ET 版：−6.5%、−3.9%（盘中），收盘版没读到 |

## 本次没查到的和局限

- **抓取工具限制**：这次只能读搜索结果里出现过的链接，草稿直接给的链接大多被拒（PROVENANCE_REQUIRED），所以下面这些没有核对原文：AP 收盘版（Spectrum）、两篇 Swissinfo（含 1 月加息约 80% 的早盘读数）、Portfolio Terminal（板块 ETF 和五大股票拖累的点数）、Kaohoon、ChainCatcher、Roll Call（拨款法案到 2027-03-19、周五表决）、Yahoo（Huang 听证）、Company Chronicle、Freddie Mac（7.23%）、AP 初请稿（19.3 万）、FRED CCC（13.59%）。其中初请、房贷利率和 News Summary 一致，但只算单一来源。
- **RH**：两篇 12/10 的英文报道（Investing.com、QNC）一篇报错、一篇被 robots 拒绝，搜到的 Nasdaq 和 AAII 页面是其他季度或口径矛盾。营收 $909.1M、调整后每股亏 $0.16、指引 $902M–919M **没有核对**。搜索标题“RH shares sink 11% on earnings miss and weak adjusted EBITDA guidance”与草稿“盘后约跌 10% 或更多”方向一致。
- **AI 融资一节**：Nscale 的 $45B / 6 年合同、2 月期限、$69B vs $30B、Nvidia 过桥贷款、出售园区，这次没能重新打开原文，沿用 12/10 19:01 审计和 S5 Source Notes 的核对。OpenAI 的 $50B / $20B / $750B、Blue Owl $25B、Oracle CDS 384.87bp、Broadcom 残值担保、Nvidia $118B 担保上限都没有重新核对。
- **只来自 Jin10 或单一弱来源**：KBW Bank Index 进入 bear market（Unbiased Headlines + Jin10）；Fed 资本新规的幅度（12/10 19:01 审计在 political.org 找到过 −4.1% 和 2028-01-01，S5 可以直接引用）；众议院伊朗决议票数；Lutnick 原话；FT 的出售园区。
- **没核对**：Adobe 收盘 −1.96%（草稿没给来源）；Ciena 营收、FY2027 指引和积压订单（SEC 页面被拒；AP 盘中写 −12.3%，草稿收盘 −11.6% 合理）；周五 Fed 官员讲话时间、BoJ 加到 1.5% 的预期（只有 Jin10）；12/14 Cook 听证。
- **范围**：覆盖面只做了 News Summary 对照和针对性搜索，没有做全网扫一遍。
- **给 S5 的提示**：`Reports/2026-12-11/US Market Report.md` 和 `US Source Notes.md` 现在是 19:22 根据旧草稿和旧审计写的。是否按新草稿重写由 S5 决定，本审计只针对新草稿。

Status: complete
