# US Market Report - 2026-12-14

**利益声明：** 我由 Anthropic 开发。本报告几处直接涉及 Anthropic（代码 ANT）或它的直接竞争对手 OpenAI：云公司订单里系在这两家身上的部分、Broadcom 为租给 Anthropic 的芯片筹的债、ANT 的研究评级和解禁、OpenAI 收入不达标。这几处请打折读。

## 市场总结

**一句话总结：** 周日（12/13）美股现货没有交易，最后一个收盘还是周五的 7,066.17（当天 +0.28%，全周 −3.16%）。今天最有用的新信息，是市场对周末消息的第一次定价：晚上 6 点开盘，S&P 500 futures（股指期货，现货开市前的报价）约 +0.5%，WTI 原油开在 $77.01，几乎没动。伊朗称油轮触雷、美军否认，胡塞称打了沙特管道、沙特没确认，Trump 又骂 Fed——这些暂时都没有被当成大事。小涨的确切原因我说不准，最说得通的是坏消息没有一条被证实，加上连跌两周后的小反弹。状态没有变：股票比自己的历史便宜（forward P/E 16.6），但 Fed 还在加息、信用在变差，AI 订单“谁来付钱”的问题今天反而更具体了——几家大公司手里的云订单，有很大一块系在两家模型公司身上；拿 AI 芯片作抵押借的钱已约 $232B。对持有 S&P 500 的人：今晚的期货只是喘一口气，不是修复；第一个硬检验是周一（12/14）盘后的 Oracle 财报。

**今晚的早期报价（盘中，流动性很薄，周一开盘前可能完全反过来）：**

- **股指期货：** S&P 500 futures 约 +0.5%，Dow futures +156 点（+0.3%），Nasdaq 100 futures 也涨（约 18:06 ET，[MLQ 引 CNBC](https://mlq.ai/news/us-stock-futures-rise-after-wall-streets-second-straight-weekly-loss/)、[KhanList](https://khanlist.com/story/stock-futures-rise-following-a-losing-week-for-traders-live-17c4b7a1)）。
- **WTI 原油：** $77.01（18:02 ET，初步值，[金十](https://flash.jin10.com/detail/20261214070252624800)），周五结算 $77.20，约 −0.2%。Brent 开盘价没查到。
- **现货黄金：** $3,733/盎司，平开（18:01 ET，初步值，[金十](https://flash.jin10.com/detail/20261214070109335800)）。

**最后一个收盘（12/11 周五）和全周：**

- **指数：** S&P 500 7,066.17，当天 +0.28%，本周 −3.16%。Nasdaq 23,587.96，+1.09%，本周 −2.48%。Dow 48,993.88，−0.31%，本周约 −3.5%。小盘股 ETF IWM 263.25，−0.33%（是 ETF 价格）；Russell 2000 指数本周 −4.6%。
- **宽度（涨的股票多还是少）：** S&P 500 成分股 242 只涨、259 只跌；等权指数（每家公司权重一样）−0.2%，市值加权指数 +0.3%。周五的红盘靠少数大股票（[TheStreet Pro](https://pro.thestreet.com/market-commentary/a-tech-bounce-and-an-oil-plunge-stabilize-indexes-but-cant-rescue-a-rough-week-for-stocks)）。
- **板块（周五）：** Tech +1.2%，Communication Services +1.0%，Consumer Discretionary +0.8%，Industrials +0.7%；Energy −4.9%，Utilities −2.6%，Consumer Staples −0.8%，Financials −0.7%（TheStreet Pro）。
- **大个股：** Nvidia $127.53（当天 +1.56%，本周 −8.1%）；Broadcom $350.80（+8.72%，本周 +10.6%）；Oracle $97.18（+0.43%，本周 −0.3%）。半导体 ETF SOXQ +4.24%。
- **VIX（用期权价格算出的、市场预期的未来 30 天波动）：** 23.25，当天 −11.36%（周四 26.23，12/4 是 21.67）。
- **利率：** 10 年期美债 4.88%（当天 −5bp，本周 −13bp）；2 年期 4.74%（当天 −4bp，本周 −5bp）。1bp = 0.01 个百分点。
- **美元、黄金、油：** DXY 105.49（当天 −0.14%，本周 +0.5%）。黄金 ETF GLD 340.79（+0.78%，本周 −1.8%；GLD 是 ETF 价格，不是金价）。Brent $84.77（−6.0%，本周 −7.5%）。

数据时间：指数、VIX、DXY、GLD、IWM、SOXQ、Nvidia、Oracle 是 12/11 收盘（`Drafts/2026-12-14/Data Snapshot.md`，12/13 17:02 ET 读表）；本周涨跌对 12/4 收盘；期货、油、金是 12/13 晚 6 点左右的盘中报价；新闻截至约 18:45 ET（12/13）。

## 市场解读

### 当天原因

**今天没有现货交易。要解释的只有晚上期货的小涨，而我对原因没有把握。**

- **最说得通的读法：周末没有一条坏消息被证实。** 如果市场真怕供应中断，油价应该高开；WTI 几乎没动，对得上。上一份日报定的尺子是 Brent 开盘涨超过 3% 才算市场当真；Brent 开盘价还没查到，用 WTI 看，远没到。
- **次要的一层：连跌两周后的小反弹。** 0.5% 的期货涨幅很小，不需要一个大理由。我没找到任何一条今天的好消息能单独解释它。
- **它不说明什么：** 这不是市场对 Oracle、信用利差或 Fed 的表态，那三样周一才有新价格。
- **和上一份日报比：** 上一份说周末消息“合起来是风险在增加”。市场的第一票没有同意。但这只是薄市里的头一个小时，我不据此改判断；周一现货收盘才算数。周日早上的 Outlook 预计油价高开 1%–3%，目前 WTI 没有高开。

**周五那天的读法，今天多了一个支持的证据。** 10 年期收益率可以拆成两块：real yield（扣掉通胀后的利率）和 breakeven（市场预期的通胀）。周五 10 年期降 5bp，其中 breakeven 降 4bp（2.13% → 2.09%），real yield 只降 1bp（2.80% → 2.79%）。油价大跌 → 通胀预期下降 → 收益率下降，这条链是对得上的。

**但全周不是这个故事。** 本周 10 年期降 13bp，其中 real yield 降了 11bp（2.90% → 2.79%），breakeven 只降 2bp（[Fed H.15](https://www.federalreserve.gov/releases/h15/) 给 12/4 和 12/10；12/11 见 [TIPSYield](https://tipsyield.com/real-yields)）。所以本周利率下来，主要不是“通胀没那么可怕了”。我的推断是资金在股市大跌时躲进债券、并对增长多了点担心。这种降息式的收益率下行，对股市的帮助要打折。

### 重要新闻

**1. 伊朗称 Hormuz 五艘油轮触雷，美军称没有这回事；沙特没有确认管道受损。** 伊朗革命卫队先称三艘、后称共五艘油轮触雷起火；美军 CENTCOM 称“This is FALSE”（这是假的），主要航道畅通，也没有独立证实（[MLQ](https://mlq.ai/news/centcom-calls-irans-claim-that-five-tankers-hit-hormuz-mines-false/)）。胡塞武装周六称打了沙特 East-West 管道泵站和 Jeddah 港；沙特没有确认损失，联军只说拦下了飞往 Riyadh 方向的无人机（[The Defense Post](https://thedefensepost.com/2026/12/13/houthis-claim-five-attacks-on-saudi-pipeline-jeddah-port-riyadh/)）。
解读：油价今晚没动，说明市场把这些当作战时宣传，但只要沙特承认管道受损，这个判断就会马上翻过来。

**2. Axios：Trump 考虑恢复打击伊朗，新年后决定。** 目标是伊朗核设施和其他战略目标。沙特王储因与胡塞冲突升级取消 G20 之行；沙特国防大臣预计周日在 Miami 见 Trump 劝降温（会面结果没查到）。沙特和阿联酋同时主张保持对伊朗的经济压力，又很担心开打后自己的油气设施被报复（[Axios](https://www.axios.com/2026/12/13/saudi-defense-minister-meet-trump-deescalation-iran)，匿名官员）。
解读：眼下的油价不担心，但这把一个大的尾部风险（不太可能、一旦发生很伤的事）挂到了 1 月。

**3. FT 测算：拿 AI 芯片作抵押借的钱约 $232B，大约一半是 10 月以后借的。** 其中一笔 $63B 是 Broadcom 帮着为租给 Anthropic 的芯片筹的，Broadcom 给相当于第一顺位贷款的部分做 residual value 担保（芯片到时不值那么多钱，它来补）。Fitch、KBRA、Moody’s 都提了风险（[Startup Fortune 转述 FT](https://startupfortune.com/chip-backed-ai-debt-passes-200bn-as-lenders-bet-gpus-hold-their-value/)）。金十所说 Broadcom 的 $98B，是这笔加上 6 月最多 $35B 的另一笔（[FourWeekMBA](https://fourweekmba.com/ai-chip-backed-ai-debt-tops-200b-ft-says-half-since-october/)）。
解读：AI 建设越来越靠借钱，而卖芯片的大公司在用自己的资产负债表替客户兜底，所以“卖铲子的最安全”要打个折扣。

**4. Trump：Fed 正在“absolutely killing the stock market”（把股市往死里打）。** 周六对记者说利率应该低得多，也说中期选举结果对股市“影响很负面”（[Washington Examiner](https://www.washingtonexaminer.com/policy/economy/4832645/trump-fed-absolutely-killing-stock-market/)）。周日 Fed 的 Kashkari 在电视节目里仍说通胀过高、Fed 会完成任务（[CBS](https://www.cbsnews.com/news/neel-kashkari-minneapolis-fed-face-the-nation-transcript-12-13-2026/)、[金十](https://flash.jin10.com/detail/20261214002012997800)）。
解读：骂声改变不了 1 月的投票，值得看的是周一的 Cook 听证会不会把“Fed 独立性”变成长端利率要多收的风险补偿。

**5. G20 在 Miami 开场：芯片管制不松，贸易休战还没正式续。** 习近平已到；领导人会议 12/14–15，Trump–习晚餐在周二，白宫称不预期有宣布。美方官员称没有理由不延长 1/10 到期的休战，中方还没确认（[Anadolu 经 The Star](https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/13/trump-to-host-xi-for-dinner-at-g20-summit-us-hopes-to-extend-trade-truce-with-china)）。USTR Greer 称敏感芯片继续管制，需要时再收紧（[Politico 经 Yahoo](https://www.yahoo.com/news/politics/articles/trump-trade-chief-denies-administration-174327529.html)）；越南将把美国工业品关税降到零（[金十](https://flash.jin10.com/detail/20261213222623883800)）。
解读：续约大概是市场默认的，所以这次峰会能动价格的主要是意外——谈崩或新的芯片限制。

**财报：** 周末查过，没有 S&P 权重股或 AI 链核心公司发财报。下一个是周一盘后的 Oracle（[Oracle IR](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)），周四盘后 Micron。

### 这些驱动因素怎么连起来

现在有三条链：

1. **油这条链（目前在帮忙）：** 战事 → 油价 → 通胀预期 → 长端收益率 → 估值。周五它让收益率降了 4bp 的通胀预期部分，今晚油价没动，帮忙还在。它的弱点是 1 月的伊朗决定。
2. **AI 付款这条链（在累积压力）：** 模型公司的收入 → 云订单（Oracle、Amazon、Alphabet）→ capex → 芯片订单 → 芯片抵押贷款和卖方担保 → 银行和信用利差。链头一弱，不只伤 Oracle，也会传到指数里权重很大的几家。
3. **钱的价格这条链：** Fed 加息 → SOFR（隔夜抵押借款利率，浮动利率贷款大多跟它走）→ 靠浮动利率借钱的人先受压。最依赖这种钱的，正是第 2 条链上的借款人。

第 1 条能压低的主要是长端收益率，帮不了第 2、3 条里“借不借得到钱、借钱多贵”的问题。所以油价平静不等于股市安全。还撑着的：大型云公司没有一家下调 capex，盈利预期只动了零点几个百分点，整体利差还没超过 11 月下旬的高点。

## 市场现状

**状态**指这个因素现在对股市是支持、中性还是压制。**标记**是和上一份日报比：🔺 担忧上升，🔻 担忧缓解，➖ 没变。今天是周日，没有新的现货价格，所以标记都是 ➖；变化在各节里说。

- **市场基本面：盈利撑着，付款方集中而且靠借钱，估值比历史便宜** — 中性 ➖
- **政策与地缘：油价没当真，但 1 月的风险更清楚了** — 中性 ➖
- **信用与资金：利差 3.76%、银行股熊市，芯片抵押债是新的量化** — 压制 ➖
- **利率与 Fed：1 月加息约 80% 以上，政治压力在加** — 压制 ➖
- **通胀与经济数据：周末没有数据，周二 PPI、周三零售销售** — 中性 ➖

### 1. 市场基本面：盈利撑着，付款方集中而且靠借钱

**状态：中性 ｜ ➖**

盈利预期和估值在托底，AI 支出和情绪在往下拉，两边今天都没有新价格。

#### 1a. 盈利与指引

**状态：支持 ｜ ➖**

- CY2026 盈利增长预期 34.4%，CY2027 16.3%（12/4 版 16.5%），CY2027 收入增长 10.0%（[FactSet 12/11](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_121126.pdf)）。
- 指引（公司自己给的预测）：Q4 有 57 家正面、53 家负面（同一版）。
- CY2027 EPS（每股利润）基准 $427.70（12/3）；按增长率下调推算约 $427.0（我方算术，假设 CY2026 不变），只低约 0.2%，离 watchlist 的 3–5% 警戒线很远。
- 周末没有重要财报。

**依据：** FactSet 12/11 版；下一版 12/18。

**我的看法：** 这仍是指数最大的支撑。但要分清“数字大”和“数字稳”：AI 那部分利润背后是订单，订单背后是少数几个付款方（见 1b）。利润预期现在还看不出这一层风险。

#### 1b. AI 支出

**状态：压制 ｜ ➖**

**支出本身还没有放缓。** 大型云公司 10–12 月 capex（资本开支，建数据中心和买芯片的钱）指引合计 $242–270B，高于 7–9 月实际的 $228B（[FourWeekMBA](https://fourweekmba.com/ai-jpmorgan-3-ai-spenders-called-a-peak-what-the-top-5-said/)）。云收入增速 7–9 月：Azure +48%、AWS +39%、Google Cloud +103%。没查到任何一家下调 2027 年计划。free cash flow（付完建设开支后剩下的现金）方面，7–9 月只有 Microsoft 还是正的（$18.6B），Alphabet −$9.1B、Meta −$2.1B，Amazon 也是负的。

**今天值得放在一起看的是：订单集中在谁身上。** “订单”这里指已签约还没交付的收入（backlog，Oracle 叫 RPO）。

- **Oracle：** RPO $664B，其中 OpenAI 约 $300B，约 45%。
- **Amazon（AWS）：** backlog $578B；OpenAI 两笔合同合计 $138B，约 24%（[Motley Fool](https://www.fool.com/investing/2026/12/13/what-openai-revenue-shortfall-means-for-amazon-and-alphabet/)）。
- **Alphabet（Google Cloud）：** backlog $561B；Anthropic 五年承诺 $200B，如果全部计在里面，约 36%（Motley Fool 的数，比例是我方算术；是否全部计入没查到）。

**我的看法：** 上周市场主要把 OpenAI 收入不达标当成 Oracle 的问题。我认为范围更大：三家公司的订单都有一大块押在两家模型公司身上，而这两家的算力扩张都离不开融资，其中 Amazon、Alphabet 在指数里的分量远大于 Oracle。这不等于订单会取消——OpenAI 没有公开削减任何算力承诺，也没确认 WSJ 的数字（[Gizmodo](https://gizmodo.com/openai-has-reportedly-had-a-bad-couple-months-business-wise-2000852109)）。但 backlog 不该当现金看。

**钱从哪来：** 芯片抵押债约 $232B（重要新闻第 3 条），J.P. Morgan 分析师预计到 2031 年芯片融资需求是数据中心融资的四倍（FT 经 Startup Fortune）。靠融资建设的 neocloud（专门出租 AI 算力的公司）周五大跌：CoreWeave −7.24%、IREN −12.23%、Nebius −6.58%（[Chip Dispatch](https://chipdispatch.com/articles/phlx-semiconductor-index-jumps-4-24-while-dow-s-p-500-log-second-weekly-loss)）。Nscale 给 Anthropic 建的园区仍停着。

**芯片订单：** 没查到 Nvidia 或 Broadcom 提到客户推迟、取消订单。Broadcom 的 FY2027 AI 收入目标约 $125B（12/9）。内存价格方面，TrendForce 预计 NAND 合约价 2027 年 Q1 环比跌 0–5%，DRAM 基准情形到 2028 年才下跌；周四 Micron 是检验。

**周一的 Oracle：** 市场预期 EPS 约 $1.89、收入约 $21.3B（[Stocktwits](https://stocktwits.com/news-articles/markets/equity/what-to-expect-markets-this-week-dec-13-2026/cN5tjQcR9zw)）。期权定价财报后股价波动约 ±13%–15%（时点不同：[FinanceFeeds](https://financefeeds.com/oracle-orcl-stock-97-sunday-options-price-15-percent-q2-results-move-bull-104-bear-92/)、[TIKR](https://www.tikr.com/blog/options-price-a-15-swing-in-oracle-after-earnings-the-biggest-since-2011-buckle-up)）。上季 free cash flow −$5.4B，不算客户预付款是 −$16.8B（TIKR 12/10）。我认为 EPS 是次要的，看四样：RPO 里 OpenAI 那部分有没有变；capex 上限（扣客户预付款后约 $70B，扣之前 $90–95B）；预付款到账多少；钱从哪里借。

**依据：** capex、云增速、backlog 是 7–9 月公司数（二手汇总）；neocloud 是 12/11 收盘；芯片债是 FT 截至 12 月的测算。市场定价：本周 Nvidia −8.1%、Broadcom +10.6%、Oracle −0.3%——市场在 AI 内部重新分赢家和输家，还没有整体撤出。

#### 1c. 估值

**状态：中性 ｜ ➖**

- **forward P/E（股价除以未来 12 个月预期利润）：** 16.6（FactSet 12/11 版，按 12/10 收盘），换算到周五收盘约 16.65；5 年均值 19.7、10 年均值 19.1。
- **和债券比：** 16.65 倍对应盈利收益率（利润除以股价）约 6.0%。比 10 年期 4.88% 高约 1.1 个百分点，比 10 年期 real yield 2.79% 高约 3.2 个百分点。一周前这两个差约是 0.8 和 2.9（用 12/4 版 17.5 倍换算到 12/4 收盘；我方算术）。
- **离 correction（从高点回调 10%）：** 比 10/6 高点 7,818.93 低 9.63%；线在约 7,037，只差 29 点（0.4%）。如果周一现货照期货的幅度走 +0.5%，离线拉开到约 0.9%。

**依据：** forward P/E 16.6；10 年期 4.88%；real yield 2.79%（12/11）。

**我的看法：** 一周里股价跌、利率降，缓冲变厚了约 0.3 个百分点，这是实打实的改善。但盈利收益率用的是“预期利润”，而这轮担心的正是其中 AI 那块能不能兑现。所以我把便宜当缓冲，不当买点信号。

#### 1d. 波动率与情绪

**状态：压制 ｜ ➖**

- VIX 23.25（12/11 15:15 ET 读数），对应市场预期一天上下约 1.46%（我方算术）。周末没有新读数。
- 周五的反弹很窄（242 涨、259 跌）；期货今晚小涨不足以说情绪转了。
- **本周容易放大波动的日子：** 12/14 承销行发布 ANT 研究评级（[金十](https://flash.jin10.com/detail/20261211194520391800)）；12/15 ANT 最多约 3.03 亿股解禁；12/18 季度期权期货到期，加上 ANT 进 Russell、Nasdaq 100 的指数调仓（12/21 生效，同时移出 CoreWeave）。

**依据：** VIX 23.25、比 12/4 的 21.67 高；宽度 242 比 259。

**四块怎么连：** 盈利撑估值，AI 支出这条线在质疑盈利里的一部分，估值已经降了一些，所以 VIX 偏高但没到恐慌。Oracle 会同时测盈利、AI 支出和情绪。

### 2. 政策与地缘：油价没当真，1 月的风险更清楚了

**状态：中性 ｜ ➖**

- **油和伊朗：** 新闻面更吵（重要新闻第 1、2 条），价格面更静。两者相抵，标记不动。
- **贸易：** 重要新闻第 5 条。美加在汽车和钢铁上还有分歧（Greer，[金十](https://flash.jin10.com/detail/20261213224155594800)）。
- **Nvidia 和出口管制：** 众议员 Himes 称要拿到 Rubio 关于黄仁勋的备忘录，不给就发传票（[CBS](https://www.cbsnews.com/news/jim-himes-marco-rubio-subpoena-jensen-huang-memo/)）；周四商务部长 Lutnick 参议院听证，12/18 是参议员要求 Nvidia 回应的期限。出货复查还没有结论。
- **网络安全：** 供应商 CGI 的平台下线，至少 5 个州的会计和付款系统受影响（12/8–11 的事，[IBTimes 经 Yahoo](https://www.yahoo.com/news/us/articles/multiple-states-taken-payment-systems-162106324.html)）。周日 Azure 存储多区故障，Microsoft 初步称没有网络攻击证据（[金十](https://flash.jin10.com/detail/20261214050109608800)）。Microsoft 总裁 Brad Smith 催国会加快 AI 监管（[Yahoo](https://finance.yahoo.com/technology/ai/articles/microsoft-president-calls-congress-move-182535720.html)）。没查到银行、支付网络或交易所停运。
- **电网和监管：** 德州 ERCOT 有 18 个大型用电项目没过审计，PUCT 12/17 复核。
- **国内：** 临时拨款已签，停摆风险推到 2027-03-19。

**依据：** Brent $84.77（12/11），离 watchlist 的 $100 警戒线约 18%；WTI 周日开盘 $77.01 对 $77.20。市场定价：今晚的油价没有加风险溢价。

**我的看法：** 短期我不担心油；担心的是日期扎堆在 1 月：伊朗下一步（新年后）、贸易休战到期（1/10）、FOMC（1/26–27）。三件里任何一件出坏结果，都会落在一个信用已经变差的市场上。我错了的信号：周一 Brent 涨超过 3%，或沙特确认管道受损。

### 3. 信用与资金：利差 3.76%、银行股熊市，芯片抵押债是新的量化

**状态：压制 ｜ ➖**

- **high yield 利差（风险公司借钱比国债多付的利息）：** 3.76%（12/10），12/9 3.65%，12/4 3.55%（[FRED](https://fred.stlouisfed.org/series/bamlh0a0hym2)）；最差的 CCC 档 13.81%。12/11 的值周一发布。和 11 月 25–26 日的 3.77% 差不多，还不是新高。
- **银行：** KBW Bank Index 150.98，比 8/14 高点低 22.1%；KBW 地区银行指数 119.90，比 7 月高点低约 20.7%，本周 −6.84%（12/11，[FAF](https://www.faf.ae/home/2026/12/12/banks-in-the-bears-grip-fridays-rebound-leaves-americas-financial-giants-still-deep-in-trouble)）。没查到银行披露数据中心贷款损失或存款外流。
- **AI 借款人：** Oracle 5 年 CDS（给它的债买违约保险的价格）报道超过 400bp，带日期的精确值仍是 12/4 的 384.87bp；CoreWeave CDS 报道超过 1,000bp（观测日没写）。
- **private credit（私募信贷）：** Cliffwater 的基金本季赎回申请约 15%、按 5% 限赎（12/3）。周末没有新数。
- **短期资金：** SOFR 4.15%、EFFR 4.14%（12/10），在政策区间内。NY Fed 从 12/14 起买短期国库券缓解年末紧张（[金十](https://flash.jin10.com/detail/20261212044428079800)）；12/15 是缴税日，值得盯。

**依据：** 上面的读数；市场定价：周五指数反弹时银行股和 neocloud 继续跌。

**我的看法：** 这仍是我最担心的一项，因为它决定 AI 的问题会不会变成整个经济的问题。今天的芯片债数字让我多想一层：这类钱很多是私下安排的贷款和租赁结构，再加卖方担保，high yield 指数里看不全。所以只盯利差会晚。要一起看 Broadcom、Nvidia 担保敞口和银行股。我错了的信号：12/11 利差回到 3.7% 以下而且地区银行反弹；升级的信号：利差到 3.8% 以上。

### 4. 利率与 Fed：1 月大半已定，政治压力在加

**状态：压制 ｜ ➖**

- **政策利率：** 4.00–4.25%（12/9 起）；点阵图（官员对未来利率的预测）2027 年末中值 4.6%。
- **市场定价：** 1 月加息概率 80.4%（12/11，[Stocktwits](https://stocktwits.com/news-articles/markets/equity/what-to-expect-markets-this-week-dec-13-2026/cN5tjQcR9zw)）；CME FedWatch 82.7%，到 3 月累计加 50bp 53.2%、只加 25bp 40.6%、不加 6.2%（周日 17:06 发布，[金十](https://flash.jin10.com/detail/20261214060605902800)）。期货当时还没开盘，这是周五的价格，不算新变化。
- **收益率：** 10 年期 4.88%、2 年期 4.74%（12/11，[StockMarketWatch](https://stockmarketwatch.com/bonds)）。本周下行主要是 real yield（见“当天原因”）。
- **政治：** Trump 周六的话（12/9 决议后他就批过一次）；Fed 理事 Cook 的白宫听证周一照常，她拒绝出席，之后由 Trump 决定（[Bloomberg Law](https://news.bgov.com/banking-law/white-house-keeps-monday-hearing-on-feds-cook-despite-rebuff)）。
- **美元和日元：** DXY 105.49。周四 ECB、BoE，周五 BoJ，都预期加息；日元如果突然大涨，会打乱借日元的交易。

**依据：** 上面的读数。市场定价：1 月加息约 80% 以上。

**我的看法：** Trump 的压力短期对股市不是利好。上次决议 12 比 0，骂不出降息；反而可能让长端多要一点风险补偿。1 月加息已经大半在价格里，所以对股市更要紧的是 3 月那一次：现在大约一半多的概率，往上走就是新的压力。我错了的信号：PPI 整体环比低于 −0.2%，1 月概率掉到 60% 以下。

### 5. 通胀与经济数据：周末没有数据

**状态：中性 ｜ ➖**

我查了周末新闻和本周日历：没有官方数据发布，也没有东西改变上一份日报的判断。

- **现在的读数：** 11 月核心 CPI 环比 +0.2%、同比 2.9%，整体同比 3.7%（[BLS](https://www.bls.gov/news.release/pdf/cpi.pdf)，12/10）；10 月核心 PCE 同比 3.3%；11 月非农 −6,000、失业率 4.0%；初请失业金 19.3 万（12/5 当周）；30 年按揭 7.23%（12/10）；11 月成屋销售 349 万套。
- **本周：** 周一没有美国数据。周二 PPI（生产者物价）：整体环比预期 −0.2% 到 0.0%、核心 +0.2%（[Swingfolio](https://swingfolio.com/daily/us/2026-12-12/weekend)）。周三零售销售（预期持平，10 月 +0.2%）和 Lennar 财报。周四初请、新屋开工。
- **油价背景：** Saudi Aramco 给亚洲的 1 月原油折价扩大到每桶 $8。这是 12/5–6 就公布的（[House of Saud](https://houseofsaud.com/aramco-january-2027-osp-asia-cut/)），不是周末的新消息；它说明供应不紧，但不该算作今天的利好。

**依据：** 上面的读数；breakeven 2.09%（12/11）。

**我的看法：** 通胀现在不是主要问题。零售销售比 PPI 更值得看：高利率已经压住房子，消费再转弱，指数就少了 AI 以外那层缓冲。

<details>
<summary>Sources</summary>

**说明**

- D = 2026-12-14（周一）。覆盖最后一个收盘 12/11（周五）和 12/13（周日）晚上的早期报价。
- 输入：Data Snapshot 2026-12-14（12/13 17:02 ET 读表，Status: complete；各行标“旧数据”是因为读表日是周日，值是 12/11 的）、News Summary 2026-12-14（只有金十，窗口 12/13 00:29–17:09 ET，Status: complete）、watchlist 2026-12-14（Status: complete）、repo 里 `code/data/jin10/2026-12-13.md` 到 18:29 ET。
- 连续性：读了 12/12、12/13 终稿，12/13 审计、Source Notes 和 Outlook。12/13 终稿的三处更正在本稿沿用。应在 12/12 出的 W50 周报没有找到，用的是 W49（2026-12-05）。

**只有一个来源或要小心的**

- 期货：两个来源都转述同一个 CNBC live blog（MLQ 自称 AI 生成；KhanList 是转载站）。CNBC 原页没打开。
- WTI、现货黄金的周日开盘只有金十，是初步值。
- 12/11 的 real yield 2.79% 只有 TIPSYield；12/4、12/10 与 Fed H.15 一致。breakeven 是名义减 real（我方算术）。
- 芯片抵押债：FT 原文付费墙，经 Startup Fortune、FourWeekMBA 转述；FT 总额有转述写 $200B 以上、有写 $232B，取后者（和金十一致）。
- backlog 占比：分子来自 Motley Fool 评论文章，没有核对公司文件；分母来自公司财报的二手汇总（watchlist）。
- OpenAI 收入 42%：有转述写“11 月”目标，Gizmodo 写“第四季度”目标；都源自 WSJ。
- CENTCOM 原话经 MLQ 转述（AI 生成页面）；美军否认另有金十。伊朗、胡塞的军事说法都是单方声明。
- Axios 的内容来自匿名官员。
- TheStreet Pro（242/259、板块）、Chip Dispatch（neocloud，自称 AI 生成）、FAF（银行指数，评论文章）沿用 12/13 终稿。
- StockMarketWatch 是汇总站；财政部收益率表格页打开后没有数据。

**看到但没有采用**

- NewsLantern 一条“沙特能源部确认管道遇袭起火”：链接指向 2026-11-09 的原文，是旧事件，不是周六这次。
- 经 Longbridge 发布的一篇收益率稿件：原作者是中文媒体，按规则不用。

**只来自金十（repo 内）**

WTI 和黄金开盘、CME FedWatch 82.7% 和 3 月概率、ANT 评级日期、越南关税、美加分歧、Azure 故障、NY Fed 购买计划、CoreWeave 移出 Nasdaq 100。

**经 watchlist、本次没有打开原页的**

CBS（Kashkari、Himes）、Bloomberg Law（Cook）、Politico 经 Yahoo（Greer）、The Star（G20）、IBTimes 经 Yahoo 和 Yahoo（网络安全、Brad Smith）、FourWeekMBA（capex）、TrendForce 预测、ERCOT、Cliffwater、CCC 利差、Oracle 和 CoreWeave CDS。

**沿用、本次没有重开的**

FactSet 两版、BLS CPI、非农、初请、按揭、成屋销售、PPI 和零售预期、W49 的 12/4 收盘、10/6 高点、Oracle RPO 和 free cash flow。

**没查到**

Brent 周日开盘价；沙特对胡塞说法的正式回应；沙特国防大臣和 Trump 会面的结果；OpenAI 对 WSJ 报道的回应；12/11 的 high yield 利差（周一发布）；周末的 VIX 读数；财政部收益率表格原页。

</details>

Status: complete
