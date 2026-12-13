# US Market Report Audit - 2026-12-13

审计对象：`Drafts/2026-12-13/US/US Market Report - Draft.md`（S3，commit 00a38d8，12/12 18:43 ET）。审计时间：2026-12-12 约 18:55–19:50 ET。D = 2026-12-13（周日），覆盖 12/11（周五）收盘和周六的新闻，下一个交易日 12/14（周一）。

输入：Data Snapshot（12/12 17:02 ET 读表，Status: complete；周六没有交易，所以各行标“旧数据”不影响完整性）、News Summary（Jin10，12/12 00:08–16:36 ET，Status: complete）、watchlist（Status: complete）、`Instructions/US Market Recap Instructions.md`、`Instructions/Getting Market Data Instructions.md`、`Reports/2026-12-12/US Market Report.md` 和 12/12 审计、Weekly Report 2026-W49，以及下面列出的原始来源。

利益声明：审计者同样由 Anthropic 开发。草稿里涉及 Anthropic 的条目（OpenAI 收入、Nscale 园区、ANT 评级、解禁和指数纳入）我只核对事实和来源，不对 Anthropic 本身做判断。

## 结论：修改后通过

主判断站得住：周六没有交易；周五的反弹靠油价和芯片反弹，而且很窄；周末的新信息（OpenAI 收入不达标、胡塞武装声称打击沙特输油设施）让风险变大，停摆风险则解除到 3 月。草稿还更正了上一份日报的三处问题，三处我都用独立来源核对过，都对。

我核对的关键数字全部一致：FRED 利差 3.76%、FactSet 两期数据、1 月加息概率 80%、等权指数 −0.2%、KBW 两个指数、拨款票数、OpenAI 报道的细节和本周涨跌幅。没有会改变结论或任何 driver 状态的事实错误。

要改的有四类：

1. 两处来源标错。ANT 评级日期和参议员对 Nvidia 的要求都挂在 Investing.com 下面，但那篇文章里没有这两条。
2. 几个细节和英文来源不一致：Saada 伤亡数、泵站编号、Cook 听证的性质、“上周六”的说法。
3. 第 4 节说“加息提前，短期利率先上去”，但 2 年期收益率周五和本周都是降的。草稿没有解释这个矛盾。
4. 几处可以补的事实：加息概率的第二来源、S&P 500 成分股涨跌家数、ANT 纳入 Nasdaq 100 和 Russell、胡塞上次声明后油价的反应、美国多州网络攻击。

## 好的地方

- **处理“没有交易的一天”的方式是对的。** 开头直接说没有当天涨跌要解释，接着把篇幅放在“周五的原因”和“周末哪些消息在考验它”上。它没有为了填空硬写一个“当天原因”。这正是 Instructions 要的：没有明确原因就说没有，不编故事。
- **三处更正全部经得起核对，要保留。**
  - FRED 的 12/10 利差 3.76% 确实在 12/11 早上就发布了。页面写“Updated: Dec 11, 2026 8:09 AM CST”，12/9 是 3.65%，12/4 是 3.55%（[FRED](https://fred.stlouisfed.org/graph/?g=16RH9)）。上一份终稿写“12/10 和 12/11 的值没查到”，还据此说“利差到 12/9 还平静”。那个判断是建立在一个其实已经能查到的数字上的。
  - 1 月加息概率：TheStreet Pro 原文是“rose to 80% from 74% Thursday”。到 2027 年 11 月的累计定价是“slipped to 46 basis points from 48”（[TheStreet Pro，12/11 17:53 ET](https://pro.thestreet.com/market-commentary/a-tech-bounce-and-an-oil-plunge-stabilize-indexes-but-cant-rescue-a-rough-week-for-stocks)）。所以“加息提前、总量略少”的读法有原文支持。
  - KBW 地区银行指数 12/11 收盘 −1.83%，收 119.90。除了 FAF，[CTOL Digital](https://www.ctol.digital/news/wall-street-tech-rebound-regional-banks-bear-market-2027/) 的数字也一样，它标注的数据来源是 Nasdaq 和 Yahoo；地区银行 ETF KRE 同日 −1.90%（[Market Scholars](https://www.marketscholars.com/market-outlook-december-11-2026/)）。上一份终稿的 −1.4% 确实是盘中值。
- **FactSet 的对比做得细，数字全对。** 12/11 版：forward P/E 16.6，5 年均值 19.7，10 年均值 19.1；CY2027 盈利增长 16.3%，四个季度分别是 20.5 / 4.0 / 19.8 / 21.3%；CY2027 收入增长 10.0%；57 家正面指引、53 家负面。12/4 版：16.5%，20.8 / 4.1 / 20.2 / 21.5%；$427.70；按平均高估 5.9% 折算是 $402.64，按 0.6% 折算是 $425.30。全部和两份 PDF 一致。另外，“基数和收入增长都没变，所以减的是利润率”这个推理，FactSet 两版的数字也支持（CY2026 都是 34.4%，CY2027 收入都是 10.0%）。
- **估值一节的判断有分寸。** “和历史比便宜，和债券比不便宜”，并且提醒 10 年均值对应的是低得多的利率环境，所以不能把它当作“应该回到的位置”。这比单报一个 forward P/E 有用得多。
- **算术全部复核通过**（用 Snapshot 和 W49 的原始数字重算）：
  - 距 10/6 高点 −9.63%；−10% 线是 7,037.0，差 29 点。
  - forward P/E 换算到 12/11 收盘是 16.65；盈利收益率 6.0%，比 10 年期高约 1.1 个百分点。
  - 按 $402.64 算的 P/E 是 17.55；CY2027 EPS 推算约 $426.97。
  - VIX 23.25 对应一天约 1.46%。
  - 本周涨跌：DXY +0.51%（104.95 → 105.49），GLD −1.76%（346.91 → 340.79），Brent −7.49%（$91.63 → $84.77），Nvidia −8.13%，Broadcom +10.60%，Oracle −0.35%。
  - Brent 离 $100 还差 18.0%。
- **来源纪律好。** 只来自 Jin10 的条目在 Sources 里单独列了；单一来源、AI 生成的来源、互相不一致的读数（2 年期两种说法、Comm Services 两种说法、42% 的口径）都写明了。
- **结构合规。** 文首只有利益声明。三部分加折叠的 Sources。重要新闻 5 条，每条都有粗体标题、事实和一句 解读。五个必需 driver 都在，市场基本面排第一，四个部分各有状态、标记和 依据。有图例。每个 driver 都有“我错了的信号”。

## 审计发现

### 错误

**E1. 两条来源挂错了：Investing.com 那篇文章里没有 ANT 评级日期，也没有参议员对 Nvidia 的要求。**
- 原文：
  - 1d：“12/14 承销行发布 ANT 研究评级；12/15 ANT 最多 3.03 亿股解禁（[Investing.com](...)）”。
  - 第 2 节：“参议员要求 Nvidia 12/18 前回应证据保全令；商务部长 Lutnick 周四作证（[Investing.com](...)）”。
- 证据：[Investing.com 同名文章](https://www.investing.com/news/stock-market-news/investingcoms-stocks-to-watch-in-the-week-ahead-december-1418-2026-5083158)（12/11 22:04）里有这几条：
  - ANT “up to 303 million shares become eligible for sale under a partial IPO lock-up release”，日期是周二（12/15）。
  - ANT 周五收盘后纳入 Russell 指数。
  - Lutnick “is scheduled to testify on export controls Thursday”。

  文章里没有承销行评级日期，也没有参议员给 Nvidia 的 12/18 期限。草稿自己的 Sources 写着“ANT 评级日期只来自金十”。Nvidia 那一条在 watchlist 里的来源也是[金十](https://flash.jin10.com/detail/20261212024557166800)。（我读的是 investing.com 主站版本，草稿链接的是 ca. 子站，标题相同。）
- 对结论的影响：无。这两条事实本身没有被推翻，但读者点链接核对时会找不到。
- 修改：
  - 1d 改成“12/14 承销行发布 ANT 研究评级（金十）；12/15 ANT 最多 3.03 亿股可以解禁（Investing.com）”。
  - 第 2 节改成“参议员要求 Nvidia 12/18 前回应证据保全令（金十）；Lutnick 周四就出口管制作证（Investing.com）”。

**E2. 胡塞相关的两个细节和英文来源不一致。**
- 原文：
  - 当天原因：“胡塞武装今天称打击了沙特 East-West 管道 9 号泵站和 Jeddah 港”。
  - 第 2 节：“沙特主导的联军空袭 Saada 造成 55 人死亡”。
- 证据：
  - Reuters 原文只写了“a pumping station on the kingdom's East-West oil pipeline”，同时说胡塞声称发动了五次行动，没有给泵站编号；“There was no immediate comment from Saudi Arabia”（[Reuters 经 Yahoo，12/12 20:52 UTC](https://www.yahoo.com/news/world/articles/yemens-houthis-claim-attacks-jeddah-205248568.html)）。“9 号”只出现在金十里。
  - [The Company Chronicle（12/12 18:43 ET）](https://thecompanychronicle.com/story/houthi-claims-jeddah-port-east-west-pipeline-december-12-2026)引 AFP：胡塞卫生部称 Saada 监狱遇袭“57 dead and 27 hospitalized”，没有得到核实。
- 对结论的影响：无。
- 修改：
  - 正文写“East-West 管道上的一个泵站（金十称 9 号站）”。
  - 伤亡写“胡塞方面称 55–57 人死亡（金十 55；AFP 经 The Company Chronicle 57），未经核实”。

**E3. Cook 听证写成了“免职听证”，来源里没有“免职”。**
- 原文（第 4 节“下周”）：“12/14 白宫的 Lisa Cook 免职听证”。
- 证据：
  - Schaeffer's 写的是“a meeting of the White House committee of inquiry into Federal Reserve Governor Lisa Cook”（[Finviz 转载，12/10](https://finviz.com/news/432447/the-week-ahead-inflation-data-final-triple-witching-of-2026)）。
  - The Company Chronicle 周末稿写的是“White House hearing on Fed Governor Lisa Cook”，另有一个链接标题“Cook will skip Monday's hearing”（[The Company Chronicle](https://thecompanychronicle.com/story/weekend-brief-december-12-2026)）。
- 对结论的影响：小。“免职”会让读者以为周一就可能改变 Fed 的组成。
- 修改：改成“12/14 白宫就 Fed 理事 Cook 举行调查听证（据报 Cook 本人不出席）”。

**E4. “上周六（12/12）的周报”说法不对（轻微）。**
- 原文（Sources，说明）：“上周六（12/12）的周报没有找到，用的是最近一份 W49（2026-12-05）。”
- 证据：12/12 就是今天，也就是本周六。按设计，S8 本该在今天 6:07am 写出 W50；`Weekly Reports/` 里只有 W49。
- 修改：改成“本周六（12/12）应出的 W50 周报没有找到，用的是最近一份 W49（2026-12-05）”。按设计，缺失的步骤要写在页面上，这样写读者才知道缺的是哪一份。

### 遗漏

**O1. 1 月加息概率缺第二个独立来源，Market Data 规则要求补上。**
- 规则：“If a probability or an alert rests on a figure, check it against a second, independent source.” 更正第 1 条和第 4 节的状态都建立在 80% 上，现在只有 TheStreet 一个来源。
- 证据：
  - CME FedWatch 12/11 开盘前是 78.1%，“up from 74.1% in the prior session and 70% a week earlier”（[GSM Global，12/11 08:39 UTC](https://gsmglobalnews.com/article/d20261211-fedwatch1.html)）。这和 TheStreet 的“周四 74%”对得上。
  - FinancialMarkets 周六综述也写 CME 定价 1 月加息“near 80%”（[FinancialMarkets](https://www.financialmarkets.com/article/financial-market-news-saturday-review-0194)）。
  - 不一致的读数：Investrade 写 71%，没有给时间（[Investrade](https://investrade.com/market-review-december-11-2026/)）；Polymarket 12/11 16:38 ET 是 74%，比一周前高 20 点（[Unusual Whales](https://unusualwhales.com/news/fed-january-hike-odds-jump-in-week-of-rate-increase-weekly-board-2026-12-11)）。这是不同的工具，不能直接比。
- 对结论的影响：**加强**草稿“加息被提前”的判断。三个独立来源方向一致，CME 从 70%（一周前）到 74%（周四）再到 78–80%（周五）。
- 修改：第 4 节 依据 加一句：“CME FedWatch 12/11 开盘前 78.1%（周四 74.1%，一周前 70%；GSM Global 引 CME）。另有 Investrade 71%、Polymarket 74%，工具和时点不同。”Sources 的“要小心的”一栏相应更新。

**O2. 宽度可以用成分股涨跌家数直接说明，比等权指数更有力。**
- 证据：
  - 12/11 S&P 500 成分股 242 只涨、259 只跌（TheStreet Pro，同上）。
  - RSP（等权 ETF）−0.16%（Market Scholars）。
  - NYSE 新高 15、新低 255（Market Scholars；Reuters 的 27 / 358 是另一个时点或口径）。
- 对结论的影响：加强“少数大股票把指数拉红，多数股票没涨”。
- 修改：宽度那行加上“S&P 500 成分股 242 涨、259 跌（TheStreet Pro）”。

**O3. ANT 纳入 Nasdaq 100 和 Russell 指数，正文没有写。利益声明里提了，正文却只写了 CoreWeave 移出。**
- 证据：
  - Nasdaq 100 年度调整，12/21 起移出 CoreWeave，纳入 GM、Hilton 和 Anthropic（The Company Chronicle 周末稿相关链接标题；News Summary 10:01 金十）。
  - ANT 在 12/18 收盘后纳入 Russell 指数（Investing.com，同上）。
- 对结论的影响：小。但被动资金调仓集中在 12/18，和季度期权到期、ANT 解禁在同一周，这正是 1d“下周容易放大波动”的内容。CoreWeave 移出现在也有了英文来源，不必只靠金十。
- 修改：1d 那句后面加：“ANT 12/18 收盘后纳入 Russell 指数，12/21 起纳入 Nasdaq 100（同时移出 CoreWeave），指数基金的调仓集中在 12/18（Investing.com；The Company Chronicle）。”

**O4. 胡塞上一次声明后油价怎么走，有现成的参照，可以用在“我错了的信号”里。**
- 证据：
  - 11/12 胡塞声称打击泵站那次，Brent 涨 3.3%，到 $95.82。
  - 这次胡塞还要求民众撤离 Riyadh 金融区。
  - 同一篇文章的判断：“A claim is not an outage”；要看沙特是否确认损失、Yanbu 装船是否放慢（[The Company Chronicle](https://thecompanychronicle.com/story/houthi-claims-jeddah-port-east-west-pipeline-december-12-2026)、[周末稿](https://thecompanychronicle.com/story/weekend-brief-december-12-2026)）。
- 对结论的影响：不改“中性 🔺”，但能让“周日晚油价开盘怎么走”有一个尺度。
- 修改：第 2 节“我的看法”加一句：“参照：11/12 胡塞声称打击泵站后 Brent 涨了 3.3%。周日晚开盘涨幅在 3% 以内，我视为市场没当成供应中断；还要看沙特是否确认、Yanbu 装船是否放慢。”

**O5. 美国多州网络攻击被写成“海外或小规模事件”。**
- 原文（第 2 节）：“网络安全：周末有几起海外或小规模事件，没查到银行、支付系统或交易所停运。”
- 证据：
  - Maryland 因失业救济网站遭攻击进入紧急状态；多州相关门户近几天被迫下线；可能有 AI 工具辅助；劳工部牵头联邦刑事调查（News Summary 01:36，金十）。
  - SquawkNews 12/11 19:45 ET 也有“a US state declared an emergency after a cyberattack on its unemployment system”（[SquawkNews](https://squawknews.com/brief/livecast/2026-12-12)，AI 生成）。
- 对结论的影响：无。它没有碰到金融基础设施，“没查到银行、支付系统或交易所停运”这个结论可以保留。
- 修改：改成“Maryland 因失业救济系统遭网络攻击进入紧急状态，多州门户下线，劳工部牵头调查；没查到银行、支付系统或交易所停运。”

**O6. PPI 的市场预期各家不同（轻微）。**
- 原文（第 5 节）：“12/15 PPI（预期整体环比 −0.1%、核心 +0.2%）”，来源是 Trading Economics。我这次打不开它的页面。
- 证据：Swingfolio 引 FactSet 写 0.0%（[Swingfolio](https://swingfolio.com/daily/us/2026-12-12/weekend)）；AgentMarts 写 −0.2%（[AgentMarts](https://agentmarts.substack.com/p/us-stock-weekly-analysis-dec-12-2026)）。
- 修改：写成“整体环比预期 −0.2% 到 0.0%（Trading Economics −0.1%，FactSet 0.0%）”。第 4 节“我错了的信号”里的“PPI 偏低”最好给一个数，比如“整体低于 −0.2%”。

### 薄弱点

**W1. 第 4 节说“加息提前，短期利率先上去”，但 2 年期收益率周五和本周都是降的。草稿没有解释这个矛盾。**
- 原文：
  - 第 4 节：“对股市更要紧的……是 1 月这次已经大半被当成定了。短期利率先上去，靠浮动利率借钱的公司先受压。”
  - 驱动链：“加息提前，先贵的是短期和浮动利率的钱。”
- 证据：2 年期 12/11 是 4.76%，当天 −1bp，本周 −5bp（TheStreet Pro）；Investrade 是 4.755%（−1.7bp）；财政部曲线是 4.74%（−4bp）。所以 1 月加息概率上升的这一周，2 年期是降的。
- 对结论的影响：不改“压制 🔺”，但 Instructions 要求检查原因和市场是否对得上（“if rates are blamed, did yields rise?”）。两件事其实可以并存。浮动利率借款跟的是 SOFR，它在 12/9 加息后已经跟着上去了。2 年期看的是两年的总路径，到 2027 年 11 月的累计定价从 48bp 降到 46bp，油价也跌了，所以 2 年期是降的。
- 修改：第 4 节加一句：“注意：1 月加息概率上升，2 年期本周反而降了 5bp，因为它看的是两年的总路径（累计定价 48 → 46bp）和油价。浮动利率借款跟的是 SOFR，12/9 加息后已经上去了，这部分成本是确定的。”

**W2. 市场总结用了一张 4 列表格，和 Instructions、历史终稿的做法不一样。**
- 证据：Instructions 写“No dashboard table and no checklist”，并要求手机上读起来顺。12/10–12/12 三份终稿的市场总结都用要点，没有表格。4 列中文表格在手机上会被挤窄。
- 对结论的影响：无，属于格式。
- 修改（S5 自行判断）：改回要点，每行一个品种，写“收盘、当天、本周”，例如“S&P 500 7,066.17，当天 +0.28%，本周 −3.16%”。

**W3. 有几处“单一来源”和“只有金十”现在已经有英文来源，Sources 可以更新。**
- KBW 两个指数的 12/11 收盘：CTOL Digital 的数字和 FAF 完全一致，它标注的数据来源是 Nasdaq 和 Yahoo。另有 KRE −1.90%（Market Scholars）。注意 CTOL 是用户投稿。
- CoreWeave 移出 Nasdaq 100：有 The Company Chronicle 的链接标题，生效日是 12/21。
- 本周 Brent −7.49%、WTI −7.16%：[Eurasia Business News](https://eurasiabusinessnews.com/2026/12/12/stock-market-at-close-december-11-2026-nasdaq-rebounds-1-1-but-wall-street-ends-a-rough-week/) 和 The Company Chronicle 一致。
- OpenAI 的 42%：四个转述里三个（[Chip Dispatch](https://chipdispatch.com/articles/42-enterprise-miss-openai-growth-stalls-near-50b-run-rate)“below the company's target for the month”、[PiQ](https://piqmarkets.com/story/openai-missed-most-november-revenue-targets-wsj-reports)、[NewsBytes](https://www.newsbytesapp.com/news/business/openai-revenue-growth-slows-as-sales-miss-november-targets/tldr)）写的是 11 月当月目标。[Android Headlines](https://www.androidheadlines.com/2026/12/openai-enterprise-revenue-missed-targets-gpt-6-3-astra.html) 正文写“fourth-quarter target”，但它自己的标题和摘要写的是 11 月。所以正文可以写“比 11 月目标低 42%（TNW 写成第四季度目标）”。
- OpenAI 的回应：Android Headlines 写 OpenAI “has not publicly confirmed the leaked financial numbers”。几家都引了 Altman 的话“Clearly, there was stuff people didn't like about 6.2”，那是 WSJ 文中引的，不是对这篇报道的回应。草稿写“没查到 OpenAI 对这篇的回应”是对的，可以补上“OpenAI 没有确认这些数字”。
- 修改：Sources 的“只有一个来源”和“只来自金十”两栏按上面更新。

**W4. Oracle 的看点可以补两个现成的基数（可选）。**
- 证据：
  - 上季 RPO $664B，free cash flow 为负 $5B（Investing.com，同上）。
  - 市场预期 EPS $1.89、收入 $21.30B（[Financial Modeling Prep，12/10](https://site.financialmodelingprep.com/market-news/oracle-q2-2027-earnings-report-analyst-estimates-stock-decline)）。草稿用的是 Earnings Whispers 的 $1.88，差别不重要。
  - 发布时间：周一（12/14）收盘后，电话会 4:00pm CT（[Oracle IR](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)）。
- 修改：1b“要看四样”后面加“上季 RPO $664B、free cash flow −$5B，是比较的基数（Investing.com）”。

## 来源核对

| 日期 | 指标 | 来源（草稿用的） | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12/10 | high yield 利差 3.76%（12/9 3.65%，12/4 3.55%），12/11 早上发布 | FRED | 一致 | [FRED](https://fred.stlouisfed.org/graph/?g=16RH9)：12/10 3.76，12/9 3.65，12/4 3.55；“Updated: Dec 11, 2026 8:09 AM CST”；下次发布 12/14 |
| 12/11 版 | forward P/E 16.6；5 年 19.7、10 年 19.1；CY2027 16.3%；季度 20.5 / 4.0 / 19.8 / 21.3%；收入 10.0%；指引 57 正、53 负 | FactSet | 一致 | [FactSet 12/11](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121126.pdf)；价格是 12/10 收盘 7,046.57（FactSet 写了“On December 10”）；同一份报告另有一处写“56 out of 108”，是 FactSet 自己前后不一 |
| 12/4 版 | 17.5；16.5%；20.8 / 4.1 / 20.2 / 21.5%；$427.70；5.9% → $402.64，0.6% → $425.30 | FactSet | 一致 | [FactSet 12/4](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)；价格 7,405.98 |
| 12/11 | 1 月加息 80%（周四 74%）；3 月前再加 50bp 53%；到 2027 年 11 月 46bp（周四 48bp） | TheStreet Pro | 一致 | TheStreet 原文同；第二来源 CME FedWatch 12/11 开盘前 78.1%，前一交易日 74.1%（[GSM Global](https://gsmglobalnews.com/article/d20261211-fedwatch1.html)）；Investrade 71%（不一致，没给时点） |
| 12/11 | Cook、Goolsbee、Waller 原话 | TheStreet Pro | 一致 | 原文：“two or three more hikes are in order”“there is a danger … that we're falling behind”；Waller 认为“in the first few months”再加半个百分点“would likely be appropriate”。Investrade 对 Waller 的写法是 25bp，有出入 |
| 12/11 | 等权指数 −0.2%；板块 Tech +1.2%、Comm +1.0%、Disc +0.8%、Ind +0.7%、Energy −4.9%、Util −2.6%、Staples −0.8%、Fin −0.7% | TheStreet Pro | 一致 | TheStreet 原文同；RSP −0.16%（Market Scholars） |
| 12/11 | 10 年期 4.88%（−5bp）；2 年期 4.74% / 4.76% | 财政部（二手）/ TheStreet | 一致 | TheStreet 4.88%（−5bp）、2 年期 4.76%（−1bp，本周 −5bp）；Investrade 4.882% / 4.755% |
| 12/4–12/11 | Dow −3.5%、Russell 2000 −4.6%、Brent −7.5% | The Company Chronicle | 一致 | TheStreet：Dow −3.5%、Russell −4.6%；EBN：Brent −7.49%、WTI −7.16% |
| 12/4–12/11 | Nvidia −8.1%、Broadcom +10.6%、Oracle −0.3%、DXY +0.5%、GLD −1.8% | Snapshot、W49（我方算术） | 一致 | 重算见“好的地方”；12/4 的 DXY 104.95 来自 `Drafts/_archive/2026-12-05/Data Snapshot - Backtest.md` |
| 12/11 | KBW Bank 150.98（距 8/14 高点 −22.1%）；地区银行 119.90（−1.83%，距 7 月高点 −20.7%，本周 −6.84%） | FAF（单一来源） | 一致 | [FAF](https://www.faf.ae/home/2026/12/12/banks-in-the-bears-grip-fridays-rebound-leaves-americas-financial-giants-still-deep-in-trouble)；[CTOL](https://www.ctol.digital/news/wall-street-tech-rebound-regional-banks-bear-market-2027/) 同样数字（7/16 高点 151.28）；KRE −1.90%（Market Scholars） |
| 12/11–12/12 | 拨款法案：参议院 82 比 14、周六签署、到 2027-03-19 | TIME | 一致 | [TIME，12/12 21:12 UTC](https://time.com/article/2026/12/12/trump-signs-stopgap-funding-bill-to-fund-government-through-march/)：“82-14 approval … late Friday night”“through March 19, 2027”；众议院 344 比 74 |
| 11 月 | OpenAI：企业销售比目标低 42%，环比 +1%；消费者 +6%；GitHub、Jane Street、OpenRouter 支出下降 | TechCrunch 转 WSJ | 一致 | Chip Dispatch、PiQ、NewsBytes、Android Headlines 都一样；三家写“11 月目标”，Android Headlines 正文写“第四季度目标”。TechCrunch 原页没打开 |
| 12/12 | 胡塞声称打击 East-West 管道泵站和 Jeddah 港；沙特没有回应 | Reuters 经 Yahoo | 一致；“9 号”不在 Reuters 里 | [Reuters 经 Yahoo](https://www.yahoo.com/news/world/articles/yemens-houthis-claim-attacks-jeddah-205248568.html)：五次行动，“no immediate comment from Saudi Arabia” |
| 12/11 | Saada 空袭 55 人死亡（胡塞说法） | 金十 | 有出入 | AFP 经 The Company Chronicle：57 死、27 送医，未核实 |
| 12/11 | UKMTO：油轮在 Hormuz 被不明发射物击中，船员安全 | Al Arabiya | 一致（位置没核） | SquawkNews 19:35 ET：“struck on the port side by an unknown projectile while transiting outbound in the Strait of Hormuz” |
| 12/14 | Oracle 周一盘后发财报；预期 EPS $1.88、收入 $21.3B | Earnings Whispers 经 Finviz | 一致 | [Oracle IR](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)：“Monday, December 14th, after the close”；FMP：$1.89、$21.30B |
| 12/17–18 | ECB、BoE 12/17，BoJ 12/18，都预期加 25bp | Trading Economics、The Company Chronicle | 一致 | [The Standard 引 Reuters](https://www.thestandard.com.hk/finance/article/351048/Major-central-banks-keep-hiking-rates-but-next-year-could-see-some-cuts)：ECB 加 25bp 到 2.75%，“fully pricing”；BoE 12/17 加 25bp 概率高；BoJ 加 25bp 到 1.5% |
| 12/15 | ANT 最多 3.03 亿股解禁 | Investing.com | 一致 | [Investing.com](https://www.investing.com/news/stock-market-news/investingcoms-stocks-to-watch-in-the-week-ahead-december-1418-2026-5083158) |
| 12/14 | ANT 承销行研究评级 | 标注为 Investing.com | 来源有误（文中没有；实际来源是金十） | 同上 |
| 12/18 | 参议员要求 Nvidia 回应证据保全令 | 标注为 Investing.com | 来源有误（文中没有；watchlist 来源是金十） | 同上；Lutnick 周四作证一条是对的 |
| 12/14 | Lisa Cook“免职听证” | Trading Economics、The Company Chronicle | 日期一致，“免职”是智能体加的 | Schaeffer's 经 Finviz：“White House committee of inquiry”；The Company Chronicle：“hearing”，链接标题“Cook will skip Monday's hearing” |
| 12/16 | 11 月零售销售预期持平 | Trading Economics | 一致 | The Company Chronicle：“forecast to be flat” |
| 12/15 | PPI 预期整体 −0.1%、核心 +0.2% | Trading Economics | 没打开原页；各家预期不同 | Swingfolio 引 FactSet 0.0%；AgentMarts −0.2% |
| 12/21 | CoreWeave 移出 Nasdaq 100 | 金十 | 一致 | The Company Chronicle 链接标题：“Nasdaq-100 drops CoreWeave, adds GM, Hilton and Anthropic from Dec. 21” |
| 11 月 | 成屋销售 349 万套 | NAR | 一致 | FinancialMarkets：3.49M，2010 年 7 月以来最慢 |

## 本次没查到的和局限

- **抓取工具限制**：抓取工具只接受搜索结果里出现过的网址，所以下面这些原页没有打开，相关数字只核对到转述或没有核对：
  - TechCrunch、TNW（OpenAI）
  - Axios（Vance 讲话，引语没有核对）
  - Al Arabiya（油轮位置 Khasab 东北 15 海里）
  - Trading Economics 日历页（PPI 预期）
  - FatTail（11 月下旬 3.77% 和 CCC 14.17%）
  - Wisevoter 引 Bloomberg
  - investingLive（Nscale）
  - Bay Area Brief、AP 经 Al Arabiya（G20 和休战）
  - MLQ
- **没核对**：
  - CCC 利差 13.81%；Oracle CDS；NY Fed 购买计划；CNBC 民调 73%
  - OpenAI Astra 的说法；大型云公司 capex 和云增速；点阵图
  - neocloud 收盘数字（上一份审计已经核过）
  - 周五收盘的 NYSE 涨跌家数 1.37 比 1、27 只新高 / 358 只新低。Market Scholars 给的是 NYSE 新高 15、新低 255，可能是口径不同
- **二手或 AI 生成的来源**：Chip Dispatch、PiQ、SquawkNews 自己标明是 AI 生成。CTOL 是用户投稿。GSM Global 引的是 CME，但 CME 页面本身没有读到。
- **时点**：周日晚 6 点 ET 油价期货开盘，晚于本次审计。胡塞声明对油价的影响要等 S5 或 S6 再看。
- **覆盖面**：做了 News Summary 对照和周末综述的扫描（FinancialMarkets、Swingfolio、AgentMarts、SquawkNews、The Company Chronicle）。除上面列出的几项，没有发现会改变结论的遗漏：没有银行披露数据中心贷款损失，没有银行倒闭，沙特没有确认损失，没有新的芯片出口规则。

Status: complete
