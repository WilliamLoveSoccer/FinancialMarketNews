# US Market Report Audit - 2026-12-12

审计对象：`Drafts/2026-12-12/US/US Market Report - Draft.md`（S3，commit e288b5a）。审计时间：2026-12-11 约 18:55–19:30 ET。D = 2026-12-12（周六），覆盖 12/11（周五）收盘，下一个交易日 12/14（周一）。

输入：Data Snapshot（12/11 17:02 ET 读表，Status: complete）、News Summary（Jin10，12/11 00:12–17:14 ET，Status: complete）、`Instructions/US Market Recap Instructions.md`、`Instructions/Getting Market Data Instructions.md`、watchlist（连续性用）、`Reports/2026-12-11/US Market Report.md`、Weekly Report 2026-W49，以及下面列出的原始来源。

利益声明：审计者同样由 Anthropic 开发。草稿里涉及 Anthropic 的条目（ANT 股价、12/14 承销行评级、Nscale 园区）我只核对事实，不对 Anthropic 本身做判断。

## 结论：修改后通过

主判断站得住：周五是“油价大跌 + 芯片超卖反弹”带来的窄幅上涨，Dow、小盘股和低波动股都没跟上，下午涨幅被卖掉、原因不明。独立的英文收盘稿支持这些判断：油价跌约 6%，Brent 到 8 月以来最低，起因是周四众议院的伊朗战争权力决议和 Netanyahu 下台；SOX +4.24%；能源股跌约 5%，航空股涨 7%–11%；收益率下行；S&P 500 午间一度 +1.1%，收盘只剩 +0.28%，各家都没给出回吐的原因。

没有会改变结论或任何 driver 状态的事实错误。要改的有四类：

1. 几个个股收盘数字取成了盘中读数：GameStop、Exxon、Chevron、Southwest。
2. 一个转载站被当成收盘来源，其实给的是午间数字。草稿里 10 年期“升 2bp”的矛盾就来自这里。
3. 漏了官方 2 年期和 10 年期收盘，也漏了部分板块数据。板块数据正好能解释 SPLV 为什么落后。
4. 几处价格只来自 Jin10，不符合 Market Data 规则；其中两处现在已有英文来源。

## 好的地方

- **当天原因经得起检验，也写得诚实。** 草稿用了 Instructions 要求的检查：如果原因是油价，就应该看到能源跌、航空涨、收益率降。它也承认下午回吐“没有找到单一原因”，没有为了补空白去编故事。英文来源同样没有给出回吐原因（The Company Chronicle：“faded through the afternoon”，没写为什么），所以这样写是对的，要保留。
- **“窄反弹”的判断有更多证据支持。** 本周 Dow −3.5%、Russell 2000 −4.6%、S&P 500 −3.2%、Nasdaq −2.5%（[The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026)）。当天 Russell 2000 指数 −0.26%，和 IWM −0.33% 方向一致。
- **算术全部复核通过**（用 Snapshot 原始数字重算）：
  - 本周 S&P 500 −3.16%（7,297.07 → 7,066.17），Nasdaq −2.48%。
  - 距 10/6 高点 7,818.93 是 −9.63%；−10% 线是 7,037.0，差 29 点。
  - W49 熊市线 7,187.6，收盘低 121 点。
  - VIX 23.25：比前一天 −11.36%；对应一天约 1.46%、一周约 3.22%。
  - SPLV 本周 −4.53%（78.12 → 74.58）。
  - 估值：7,066.17 / $427.70 = 16.52 倍，盈利收益率 6.05%，减 4.89% 约 1.16；17.5 × 7,066.17 / 7,405.98 = 16.70。
  - Brent 到 $100 还差 18.0%。
  - KBW Bank Index −21% 到 −25% 警戒线，约差 4 个百分点。
- **连续性写清楚了。** 直接承认 W49 主情景“震荡 45%”没有成立（收在熊市线下），也说明上一份日报“减仓还没停”对亚洲对、对美国错。草稿对上一份日报两处原话的引用都和原文一致（`Reports/2026-12-11/US Market Report.md` 第 56、148 行）。
- **来源纪律比前几天好。** 10 年期没有把 Sheet 13:59 的 TNX 当收盘；Jin10 单一来源的条目都在 Sources 里列明了；Costco 没有重复“大超预期”。
- **结构合规。** 三部分加折叠 Sources；一句话总结是完整段落；重要新闻 5 条，每条都有粗体标题和一句 解读；五个必需 driver 都在，市场基本面排第一，四个部分各有状态和标记；有图例；文首只有利益声明。

## 审计发现

### 错误

**E1. 几个个股和航空股用了盘中读数，不是收盘。**
- 原文（市场总结“板块与个股”）：“Exxon −5.17%、Chevron −5.11%；航空股大涨（盘中 Southwest、United 涨超 10%）”；“GameStop −10.54%”。当天原因一节还写了“航空股涨超 8%”。
- 证据：
  - 收盘：Exxon −5.26%，Chevron −5.53%（收 $198.47）；United +10.81%（收 $113.19），American +9.31%，Southwest +6.84%，Delta +6.76%；GameStop −17.56%（收 $20.80）（[Chip Dispatch，12/11 16:38 ET](https://chipdispatch.com/articles/phlx-semiconductor-index-jumps-4-24-while-dow-s-p-500-log-second-weekly-loss)）。
  - Exxon −5.26%、Chevron −5.53%、GameStop −17.56% 和 [Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-midday-dec-11-tech-shares-rebound-slightly-micron-climbs/) 页面上的报价框一致。Fool 正文写的“fell 10.54%”是 11:34 ET 的盘中读数。
  - The Company Chronicle 给的是 Exxon −5.3%、Chevron −5.5%、United +10.8%、航空 ETF JETS +7.2%。
  - Southwest 收盘没有到 10%。
- 对结论的影响：不改结论。油价解释照样成立，能源股的跌幅反而更大一点。
- 修改：改成“Exxon −5.26%、Chevron −5.53%；航空股大涨：United +10.81%、American +9.31%、Southwest +6.84%、Delta +6.76%（Chip Dispatch 收盘稿）”。GameStop 改成 −17.56%。当天原因一节的“航空股涨超 8%”改成“航空股涨约 7%–11%（JETS +7.2%）”。

**E2. News USA Today 被当成收盘来源，但它的 10 年期和金价数字是午间的。这也是“升 2bp”矛盾的来源。**
- 原文：“10 年期……（CNBC 4.895%；News USA Today 4.89%）……有一个转载稿写‘升 2bp’，我对不上，不采用”；“现货金约 $3,721.40（+0.83%，CNBC 经 News USA Today）”；主要链接里写成“CNBC / TradingKey 经 News USA Today（收盘）”。
- 证据：Motley Fool 午间稿（12:21 ET 发布，数据截至 11:34 ET）写的是 10 年期“up 2 basis points to 4.89%”、金价“up 0.83% to $3,721.40”，和草稿引的数字一字不差（[Fool](https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-midday-dec-11-tech-shares-rebound-slightly-micron-climbs/)）。所以 News USA Today 至少有一部分是午间数据。到收盘时，金价期货是 $3,744.70、−$1.10（Chip Dispatch），和 +0.83% 不是同一个读数。（News USA Today 原页这次打不开，“它转载的是 Fool 午间稿”是我按数字完全相同推断的。）
- 对结论的影响：很小。但“升 2bp”这个矛盾现在有了解释，不用再并列两个方向。
- 修改：10 年期改用收盘口径（见 O1）。现货金要么删掉，要么写成“现货金约 $3,721（+0.83%，11:34 ET 盘中，Motley Fool）”。Sources 里把 News USA Today 标成“混有午间数据”。

### 遗漏

**O1. 官方 2 年期和 10 年期收盘可以拿到，草稿写了“没查到”和“12/12 以后才发布”。**
- 原文：“10 年期美债收益率约 4.89%……大约下降 2–3bp……官方 H.15 值 12/12 以后才发布。2 年期收益率没查到。”
- 证据：
  - 财政部 daily par yield curve 当天就发布（H.15 才会晚一天）。两家来源引的 12/11 官方曲线都是：10 年期 4.88%（12/10 是 4.93%），2 年期 4.74%（12/10 是 4.78%），30 年期 5.26%（[The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026)、[Chip Dispatch](https://chipdispatch.com/articles/phlx-semiconductor-index-jumps-4-24-while-dow-s-p-500-log-second-weekly-loss)）。
  - CNBC 16:17 ET 读数：10 年期 −3.4bp 到 4.895%，2 年期“little changed”，4.761%（Chip Dispatch 引 CNBC）。
  - [Treasury 页面](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily)我这次只打开到“Loading”，没能直接读到表格。所以上面的官方值是二手引用。
- 对结论的影响：**加强**草稿的判断。按官方口径，10 年期降了约 5bp，2 年期降了约 4bp，比“2–3bp”更明显。这和“油价下跌缓解通胀和加息担忧”一致。2 年期也降了，说明 Fed 官员集体偏鹰的讲话没有把短端推上去。第 3 节“两股力量抵消”的说法可以更具体：讲话很鹰，定价反而往松的方向走。
- 修改：市场总结写成“10 年期 4.88%（−5bp），2 年期 4.74%（−4bp）（财政部 par yield curve 12/11，经 The Company Chronicle / Chip Dispatch；CNBC 16:17 ET 10 年期 4.895%，−3.4bp）”。第 3 节依据加上 2 年期。1c 的盈利收益率差按 4.88% 算是约 1.17，可以不改。

**O2. 有部分板块收盘数据，而且能回答草稿自己提出的“SPLV 为什么落后”。**
- 原文：“11 个板块的收盘涨跌没查到”；1d：“SPLV……我不知道原因……一个可能的解释是它持有的利率敏感股（公用事业、必需消费等）……这是我的猜测，没有验证。”
- 证据：Tech +1.2%，Communication +1.3%，Utilities −2.5%，Consumer Staples −0.7%，Financials −0.7%；Energy 和 Health Care 下跌（没给数字）；Industrials、Consumer Discretionary、Real Estate、Materials 上涨（[The Company Chronicle](https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026)）。Chip Dispatch 写 Energy 13:00 ET 是 −4.3%，是最弱的板块（盘中）。XLE 收盘 −4.8%（The Company Chronicle）。
- 对结论的影响：
  - 公用事业是当天第二弱的板块（−2.5%）。SPLV 重仓公用事业和必需消费，所以它当天 −1.19% 有了直接解释。原因不是“利率敏感股被高利率压着”：当天收益率是降的。更像资金从防守板块换到芯片和航空，和草稿“资金回到少数大股票”的判断一致。
  - 能源（约 −4.8%）和公用事业一起下跌，也说明这是“卖防守和能源、买芯片”的换仓，不是全面风险偏好回升。
- 修改：市场总结“板块与个股”加一行板块数字，标明来源和“不全”。1d 把“这是我的猜测，没有验证”改成：“当天公用事业 −2.5%、必需消费 −0.7%（The Company Chronicle），SPLV 重仓这两类，所以它跌得比指数多；本周落后的完整原因我仍没有持仓数据”。

**O3. 伊朗战争权力决议的票数和效力没写，而这正好支持草稿自己“油价缓解不持久”的看法。**
- 证据：决议周四以 213 比 208 通过，由 Rep. Thomas Massie 提出，被形容为象征性（symbolic）；参议院 11 月否决过一个类似的众议院决议；Eisenkot 周四宣誓就任，领导一个脆弱的少数派政府（[ByteWire News，12/11 16:32 ET](https://bytewire.news/oil-prices-tumble-to-lowest-since-august-as-us-house-votes-to-curb-iran-war/)、[Startup Fortune 引 Reuters](https://startupfortune.com/oil-falls-to-its-lowest-since-august-as-the-house-votes-to-rein-in-the-iran-war/)）。
- 对结论的影响：不改“中性 🔻”，但加强第 2 节“我不把它当持久的”。油价下跌依靠的是一个大概率过不了参议院的决议，和一个脆弱的新政府。
- 修改：第 2 节“油和伊朗”加一句：“众议院决议周四以 213 比 208 通过，属象征性；参议院 11 月否决过类似决议（ByteWire）。Eisenkot 周四就任，领导少数派政府。”

**O4. 1 月 FOMC 日期写了“未核”，其实可以查到。**
- 证据：Fed 日历列的 2027 年第一次会议是 1 月 26–27 日（[federalreserve.gov](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm?mod=article_inline)，页面 12/9 更新；我拿到的是页面摘要，2027 年日期按惯例要到上一次会议才确认）。
- 修改：第 3 节“接下来”改成“1 月 FOMC 1/26–27（Fed 日历，暂定）”。

**O5. 下周是全球集中加息周，第 3 节没提（轻微）。**
- 证据：News Summary 有三条：BoJ 下周预计加息，部分官员认为最终可到 2%（05:19）；Reuters 调查 60 位经济学家中 34 位预计 BoE 12/17 加到 4.25%（07:16）；ECB 预计 12/17 加 25bp 到 2.75%（00:29）。三条都只来自 Jin10。
- 对结论的影响：当天没有推动美股。但第 3 节“接下来”只列了美国事件。日本加息对美国长端和 USD/JPY（161.40）有影响，是“利率压制”的一个外部来源。
- 修改：第 3 节“接下来”加一句：“12/17 ECB、BoE，下周 BoJ，预期都是加息（Jin10 / Reuters 调查）。”

### 薄弱点

**W1. 几个价格只来自 Jin10，不符合 Market Data 规则；其中两处现在有英文来源。**
- 证据：`Instructions/Getting Market Data Instructions.md` 规定，Jin10 只能用作数据发布的共识和前值，以及当天金价和油价的初步读数。个股、指数和海外股市收盘不在其中。12/11 的审计（W1）提过同一个问题。
- 修改：
  - Meta +5.85%、Alphabet −1.15%：改用 [Chip Dispatch](https://chipdispatch.com/articles/phlx-semiconductor-index-jumps-4-24-while-dow-s-p-500-log-second-weekly-loss)（数字一致）。
  - “Jin10 称 S&P 500 盘中一度涨到约 +1%（单一来源）”：现在有两个英文来源。11:34 ET S&P 500 是 +1.06%（7,121），Nasdaq +1.55%（[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-midday-dec-11-tech-shares-rebound-slightly-micron-climbs/)）；The Company Chronicle 写“up 1.1% at midday”。所以回吐是从约 +1.1% 回到 +0.28%，比草稿写的 +0.74% → +0.28% 更大。一句话总结里“11:53 ET 是 +0.74%”可以改成“午间一度 +1.1%（11:34 ET，Motley Fool）”。
  - KOSPI、SK Hynix：可以改用 [BigGo Finance](https://finance.biggo.com/news/65d47646-0742-4133-afc0-8c47d11ef1ab)（KOSPI −5.3%，SK Hynix −8.1%，Samsung −5.6%）。台湾加权和日经没有找到英文来源，保留时标“Jin10”。
  - Dell 收盘 −9.05%：英文只找到盘中读数（Kalkine −8.6%；PiQ 标题“fall 7%”；Finviz 侧栏标题“Dell Shares Fall 5% as Nvidia Plans Changes to AI Infrastructure Supply Model”）。正文写成“Dell 大跌约 9%（盘中 Kalkine −8.6%；收盘读数只有 Jin10）”。
  - ANT +4.68%：只有 Jin10，可以留在利益声明里，标“Jin10，未核英文”。
- 对结论的影响：无。这是规则合规问题。

**W2. Broadcom 不该算进“超卖反弹”。它的上涨有 12/9 财报撑着。**
- 原文（当天原因）：“我认为一半是油价带来的风险偏好，另一半是前一天跌得太狠之后的反弹……说明买盘在‘抄底’，而不是看到了新的好消息。”
- 证据：周四 SOXQ −4.68%，Broadcom 却逆势 +1.99%（`Reports/2026-12-11/US Market Report.md` 第 15、130 行）。周五 Broadcom 收 $350.80（+8.72%），比 12/9 财报前的收盘 $316.37 高约 10.9%（我方算术；12/9 收盘见 `Reports/2026-12-10/US Market Report.md`）。Chip Dispatch 把它写成“fourth consecutive gain”，并把上涨记在财报和指引上（该站标“AI-generated”，只作旁证）。
- 对结论的影响：不改“当天没有新的好消息”。但“抄底”这个说法对 SOX 里周四跌得多的那些股票（Micron、AMD）更合适，对 Broadcom 不合适。领涨的是指引最强的卖家。这本身也支持草稿 1b 的分层：卖芯片、收现金的涨，靠借钱的 neocloud 跌（CoreWeave −7.24%、IREN −12.23%、Nebius −6.58%，Chip Dispatch 收盘）。
- 修改：当天原因第三条加半句：“Broadcom 例外：它周四就逆势上涨，周五的涨幅更像对 12/9 指引的继续认账”。1b“市场定价”里 neocloud 的数字改用收盘值。

**W3. 下午回吐的时间点可以更具体，但仍不足以归因。**
- 证据：13:52 ET 前后 Nasdaq 还是 +1.47%，Dow +0.30%（Chip Dispatch），收盘分别是 +1.09% 和 −0.31%。所以 Dow 的大部分回吐发生在 14:00 以后，和 Waller（14:14–14:40）、Cook（15:10）讲话的时间重叠。但 10 年期收盘比 13:59 只差约 1bp，2 年期收盘也是降的（见 O1）。
- 对结论的影响：草稿“不能把回吐记在利率头上”的推理是对的，要保留。
- 修改（可选）：加一句“回吐主要在 14:00 以后（13:52 ET Dow 还是 +0.30%，Chip Dispatch），和 Waller、Cook 讲话的时间重叠，但收益率没有跟着升，所以我不归因”。

**W4. 第 2 节 Netanyahu 和 Trump 的表述前后矛盾。**
- 原文：一句话总结写“以色列总理 Netanyahu 下台”；第 2 节写“Trump 公开说 Netanyahu‘是时候下台了’，并认为新任总理 Eisenkot 会‘好得多’”。
- 证据：Eisenkot 周四已经宣誓就任（ByteWire）。Axios 的 Trump 原话是此前就说的（Jin10 05:45 的整理稿），放在“现在”的语境里，读起来像 Netanyahu 还在任。
- 修改：改成“Netanyahu 已下台，Eisenkot 周四就任（ByteWire）；Trump 此前说过 Netanyahu‘是时候下台了’，并邀请 Eisenkot 访问白宫（Jin10 转 Axios、以色列第 13 频道）”。

**W5. 两个强结论只有一个打不开的来源，正文没有标明。**
- “SOX 30 只成分股全部上涨”：我找到的英文收盘稿（The Company Chronicle、Chip Dispatch、PiQ）都没有这句话，草稿引的 News USA Today 这次打不开。
- “Kalkine：SOX 盘中比 10/6 高点低约 30.5%”：没能核对。SOX 本周只跌 2.1%（The Company Chronicle），如果离高点 30%，说明 10 月以来跌幅很大，这是个需要第二来源的数字。
- 修改：两句都标“单一来源，未核”；或者删掉“30 只全部上涨”，只保留 SOX +4.24%。

**W6. 1d 没有“依据”标签（规则问题，轻微）。**
- 证据：Instructions 要求每个 driver 小节有 依据，只放支持状态的数字，包括市场定价。1a、1b、1c 都有，1d 只有要点和“我的看法”。
- 修改：把 VIX 23.25（26.23 → 23.25）、SPLV −1.19% 和本周 −4.53%、CFTC 和 EPFR 的数字收进一段“**依据：**”。

**W7. “停摆风险下降”还没有最终结果，拨款到期日在来源之间也不一致（轻微）。**
- 证据：参议院 85 比 14 通过程序性表决，英文来源有 [yournews](https://yournews.com/2026/12/11/7304578/senate-advances-stopgap-funding-bill-in-85-14-vote-ahead-of/) 标题和 [Government Executive](https://www.govexec.com/management/2026/12/stopgap-funding-bill-avert-government-shutdown-clears-early-senate-vote/417736/) 标题。最终表决到我审计时没有查到。[Fox News 直播页](https://www.foxnews.com/live-news/senate-house-votes-avoid-government-shutdown-midnight-deadline-12-11-26)（10:47 ET）同一页里写了两个到期日：“through March 19”和“until March 13, 2027”；资金 12/12 00:01 到期。
- 修改：S5 发稿前再查一次最终表决。到期日写“3 月中（来源有 3/13 和 3/19 两种写法）”，或者只写 Jin10 的 3/19 并注明有出入。

**W8. Principal Financial 用的是盘中读数（轻微）。**
- 原文（第 4 节）：“Principal Financial 盘中 −5.4%”。
- 证据：收盘 −8.63%（Chip Dispatch）；PiQ 写 −8.6%。
- 修改：改成收盘值。不算信用事件的判断可以保留。

## 来源核对

| 日期 | 指标 | 来源（草稿用的） | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12/11 | S&P 500 7,066.17（+0.28%，+19.60）、Nasdaq 23,587.96（+1.09%）、Dow 48,993.88（−0.31%） | Snapshot | 一致 | [The Company Chronicle 16:50 ET](https://thecompanychronicle.com/story/stocks-close-chips-rebound-oil-slides-dow-falls-december-11-2026)、[Chip Dispatch](https://chipdispatch.com/articles/phlx-semiconductor-index-jumps-4-24-while-dow-s-p-500-log-second-weekly-loss)：数字相同 |
| 12/4–12/11 | 本周 S&P −3.16%、Nasdaq −2.48% | 我方算术 | 一致 | The Company Chronicle：−3.2% / −2.5% |
| 12/11 | SOX 9,167.84（+4.24%） | CNBC/TradingKey 经 News USA Today | 一致 | The Company Chronicle、Chip Dispatch：9,167.84，+4.24% |
| 12/11 | Broadcom +8.72%、Micron +6.62%、AMD +3.15%、Nvidia +1.56%（$127.53） | 同上、Snapshot | 一致 | Chip Dispatch；Broadcom 收 $350.80 |
| 12/11 | Meta +5.85%、Alphabet −1.15% | Jin10 | 一致（数字对，但来源不合规） | Chip Dispatch；Fool 报价框 Meta +5.85% |
| 12/11 | Exxon −5.17%、Chevron −5.11% | 未注明 | 智能体误读（盘中值） | Chip Dispatch / Fool：−5.26% / −5.53% |
| 12/11 | Southwest、United “涨超 10%” | 未注明 | 部分错（只有 United 和 American 超过 9%） | Chip Dispatch：UAL +10.81%、AAL +9.31%、LUV +6.84%、DAL +6.76% |
| 12/11 | GameStop −10.54% | Jin10 / 盘中稿 | 智能体误读（盘中值） | Chip Dispatch、Fool 报价框：−17.56%，收 $20.80 |
| 12/11 | 10 年期约 4.89%（−2 到 −3bp）；2 年期没查到 | CNBC、News USA Today | 来源有误（News USA Today 是午间数字），且有遗漏 | 财政部曲线 10 年期 4.88%（12/10 4.93%）、2 年期 4.74%（12/10 4.78%），经 The Company Chronicle / Chip Dispatch；CNBC 16:17 ET 4.895%，−3.4bp；[Fool 午间](https://www.fool.com/coverage/stock-market-today/2026/12/11/stock-market-midday-dec-11-tech-shares-rebound-slightly-micron-climbs/)：“up 2 basis points to 4.89%” |
| 12/11 | 现货金 $3,721.40（+0.83%） | CNBC 经 News USA Today | 来源有误（午间读数） | Fool 11:34 ET 同一数字；收盘金价期货 $3,744.70，−$1.10（Chip Dispatch） |
| 12/11 | VIX 23.25（−11.36%） | Snapshot | 一致 | The Company Chronicle：26.23 → 23.25；Chip Dispatch −11.36% |
| 12/11 | DXY 105.49（−0.14%） | Snapshot | 一致（口径内） | Chip Dispatch：105.486，−0.17% |
| 12/11 | Brent 结算 $84.77（−6.0%）、WTI $77.20（−5.75%）；8 月以来最低 | Jin10 初步读数（规则允许） | 大致一致 | Chip Dispatch：Brent $84.66（−6.12%）、WTI $77.09（−5.88%）；[ByteWire](https://bytewire.news/oil-prices-tumble-to-lowest-since-august-as-us-house-votes-to-curb-iran-war/)：Brent $84.51、WTI $76.88，Brent 是 8/27 以来最弱 |
| 12/10–12/11 | 油价下跌原因：众议院伊朗决议、Netanyahu 下台 | Jin10、Reuters 经 Korea Times | 一致 | ByteWire：决议 213 比 208，Eisenkot 周四就任；[Startup Fortune 引 Reuters](https://startupfortune.com/oil-falls-to-its-lowest-since-august-as-the-house-votes-to-rein-in-the-iran-war/) |
| 12/11 | IEA 2027 年供应过剩 380 万 → 250 万桶/日 | Jin10 | 一致 | Startup Fortune |
| 12/11 | S&P 500 盘中最高约 +1%；收盘回吐 | Jin10、Reuters 11:53 ET | 一致（Jin10 那条现在有英文来源） | Fool 11:34 ET：+1.06%，7,121；The Company Chronicle：“up 1.1% at midday”“faded through the afternoon”，没给原因 |
| 12/11 | 板块：11 个板块没查到 | — | 遗漏 | The Company Chronicle：Tech +1.2%、Comm +1.3%、Utilities −2.5%、Staples −0.7%、Financials −0.7% |
| 12/11 | CoreWeave、IREN、Nebius −5.9% 到 −9.3% | Reuters 11:53 ET 盘中 | 一致（盘中）；收盘更差 | Chip Dispatch 收盘：−7.24% / −12.23% / −6.58% |
| 12/11 | Principal Financial 盘中 −5.4% | Reuters | 已过时 | Chip Dispatch 收盘 −8.63% |
| 12/11 | Dell −9.05% | Jin10 | 无法用英文核对收盘 | Kalkine −8.6%（盘中，草稿已列）；Finviz 侧栏标题“Dell Shares Fall 5% as Nvidia Plans Changes to AI Infrastructure Supply Model” |
| 12/11 | KOSPI −5.36%、SK Hynix −8.1% | Jin10 | 一致 | [BigGo Finance](https://finance.biggo.com/news/65d47646-0742-4133-afc0-8c47d11ef1ab)：KOSPI −5.3%、SK Hynix −8.1% |
| 12/11 | 当天没有美国主要经济数据 | News Summary（草稿写“没核对官方日历”） | 一致 | [BLS 12 月日历](https://www.bls.gov/schedule/2026/12_sched_list.htm)：12/11 没有发布；PPI 12/15 08:30（[BLS PPI 日程](https://www.bls.gov/schedule/news_release/ppi.htm)）；进口价格 12/17。UMich 12 月初值 12/4 已发布 |
| 12/11 | 参议院程序性表决 85 比 14 | Jin10 | 一致 | [yournews](https://yournews.com/2026/12/11/7304578/senate-advances-stopgap-funding-bill-in-85-14-vote-ahead-of/)、Government Executive 标题 |
| 12/9 | high yield 利差 3.65%（最新） | 沿用 | 一致；12/10 值仍没有 | [FRED](https://fred.stlouisfed.org/graph/?g=16RH9)：最新 12/9 3.65%，页面 12/10 11:19 CST 更新 |
| 12/8–12/11 | 地区银行连续 10 个交易日下跌 | Jin10 | 方向一致；“有记录以来最长”没核到英文 | [24/7 Wall St. 12/9](https://247wallst.com/investing/2026/12/09/regional-bank-stocks-just-fell-7-days-in-a-row-heading-into-the-fed-decision/) 标题：到 12/8 连跌 7 天，和 12/11 第 10 天对得上 |
| 2027-01 | 1 月 FOMC（草稿写“未核”） | — | 遗漏 | [Fed 日历](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm?mod=article_inline)：1/26–27（暂定） |
| 12/10 | 上一份日报的两句原话；W49 熊市线 7,187.6、主情景 45% | repo | 一致 | `Reports/2026-12-11/US Market Report.md` 第 56、148 行；W49 第 331–338 行 |

## 本次没查到的和局限

- **抓取工具限制**：草稿直接给的链接都被拒（PROVENANCE_REQUIRED），所以 Reuters 经 Korea Times（11:53 ET 读数、NYSE 1.49 比 1、22 只新高 / 309 只新低）、News USA Today、Stocks Down Under、两篇 Kalkine（SOX 离高点 30.5%、Micron 12/17、Dell 原因和 PC 出货量预测）、IUX24、Upstox 都没有核对原文。我对 News USA Today 的判断（混有午间数据）是按数字和 Fool 午间稿完全相同推断的。
- **二手或 AI 生成的来源**：Chip Dispatch 和 PiQ 都标明是“AI-generated”。The Company Chronicle 的数字和 Chip Dispatch 互相独立又一致，我才采用。官方国债曲线是这两家引的，财政部页面本身没读到表格。重要数字 S5 最好再找一个人工来源确认。
- **没核对**：Fed 官员讲话（Goolsbee、Cook、Waller、Barkin）的英文原文；CFTC 和 EPFR 数字；NY Fed RMP；卖方加息预测；ERCOT 推迟 18 个项目（只找到 8 月的 Abbott 审计令和“12 月完成审计”的旧报道，没有 12/11 的英文原文）；FT 的 67%；Nvidia 改为出租算力（只有 Finviz 侧栏标题旁证）；Waters 和参议员对 Nvidia 的要求；Mizuho、JPMorgan、Piper 的目标价；Hormuz、Houthi 和 Axios 的人道主义方案；Timiraos 引的 Fed 研究；CME FedWatch 12/11 的值（只找到 Kalshi 12/9 的 1 月加息 70%）；KBW Bank Index 12/11 点位；FactSet 12/11 版（搜索只出到 12/4 版）；Oracle CDS；收盘宽度；Planet Labs 收盘（Fool 盘中 −4.13%）；Costco 12/11 股价反应。另外 RH 12/11 收盘 −22.61%（Chip Dispatch），草稿写“没查到”。RH 不在 S&P 500 里，我不算遗漏。
- **拨款最终表决**：审计时（约 19:30 ET）没查到结果。S5 发稿前应再查一次。
- **范围**：覆盖面只做了 News Summary 对照和针对性搜索，没有做全网扫一遍。

Status: complete
