# US Market Report - 2026-12-10

输入状态：草稿（S3，`Drafts/2026-12-10/US/US Market Report - Draft.md`，Status: complete）和审计（S4，`Drafts/2026-12-10/US/US Market Report Audit.md`，Status: complete，结论“修改后通过”）都在，本稿是终稿。草稿用的 Data Snapshot（12/9 17:02 ET 读表）、News Summary（窗口 12/9 00:14–17:50 ET，只有 Jin10 一个来源）、watchlist（D = 2026-12-10，12/9 18:15 ET）都是 Status: complete。终稿写于 12/9（周三）约 19:15–20:30 ET，D 是 12/10（周四）。12/9 美股正常交易，下面的收盘价是 12/9 收盘。标 (Jin10) 的条目没有找到英文来源核对。审计的修改怎么处理见文末“审计跟进”，来源核对见 `Drafts/2026-12-10/US/US Source Notes.md`。情景名按 Direction call 写作 看涨 / 震荡 / 看跌（Instructions 的 Language 一条仍写 牛市 / 震荡 / 熊市，两处不一致，连续第四天沿用 Direction call 的写法）。

**利益声明（本稿多处适用）：** 我由 Anthropic 开发。Broadcom 10/26 公布的 $63B 融资里，SPV 买 Broadcom 的芯片“lease them to Anthropic”，Broadcom 为这笔融资提供 residual value support（Broadcom 新闻稿经 [24/7 Wall St.](https://247wallst.com/cards/bank-of-america-blackstone-citi-and-morgan-stanley-announce-landmark-63-billion-avgo-press-release-01m5xk7f2rg0gbzn97wt189v5f)；Reuters 经 [Khaleej Times](https://www.khaleejtimes.com/business/wall-street-banks-blackstone-line-up-63-billion-to-finance-broadcom-ai-chips-for-anthropic)，10/27）。也就是说，本稿讨论的“卖家担保”里，有一份的承租方就是 Anthropic。我对 1b、第 3 节和第 5 节 AI 监管部分的评价存在直接利益冲突，请打折读，并用文中的原始链接自己检验。

## 今日速览

**一句话总结：** S&P 500 周三收 7,258.07（+0.01%），表面没动，盘中其实被 Fed 决议砸下约 1.4% 到 7,157 又拉回来；Fed 加息 25bp 并预告明年再加约两次，10 年期却下行、VIX 回落到 20.73；盘后 Broadcom 超指引、一度涨约 4%，Nvidia 终于交了 10-Q 且没有重述。对 S&P 500 的含义：三个大事件过了关，最坏的结果都没出现。AI 这条线上没有新的坏消息，但一个老问题被量化了：卖芯片的公司在用自己的信用（长账期、残值担保）撑客户的采购，Broadcom 第一次给出担保敞口会从 $1.5B 涨到约 $50B 的路径。明早 8:30 的 CPI 共识是核心 +0.3%，符合预期只能算“没出事”，不算利好。本周剩下两天最可能震荡，方向基本均衡、略偏下：🟢 看涨 16% / 🟡 震荡 64% / 🔴 看跌 20%。

**重要新闻：** Broadcom 把 FY2027 AI 收入目标从 $115B 上调到 $125B，下季营收指引约 $38.7B，比共识高约 4%–5%（[Investing.com 文字稿](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)、[8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)）。同一场电话会上，管理层说只有两家客户拿到残值担保这类支持；据报道 CFO 给出的敞口是 11/1 的 $1.5B、FY2027 末约 $50B。解读：需求没有见顶，但其中一部分是卖家用自己的资产负债表撑起来的；这不是今天才有的风险（10 月底就已披露），今天只是第一次有了规模的路径，市场以后会给这部分收入打折。

**市场（12/9）：**
- 指数：S&P 500 7,258.07（+0.01%，16:52），Nasdaq 24,063.38（+0.16%，17:02），Dow 50,735.17（−0.01%，16:52），IWM 272.44（+0.72%，16:10）。S&P 盘中低点约 7,157（约 15:20，[TheStreet](https://pro.thestreet.com/market-commentary/a-hawkish-fed-a-balanced-warsh-and-a-late-rally-leave-the-sp-500-flat)）。
- 波动与利率：VIX 20.73（−5.04%，15:15）。10 年期 4.937%（Sheet TNX 49.37，13:59，−1.34%；这个数和审计读到的 Yahoo 收盘报价 4.937%、−6.7bp 一致）。注意涨跌的基准：Sheet 的 −6.7bp 是相对前一行 5.004%，而那一行 12/7、12/8 两天没刷新；相对 12/8 的表外收盘约 5.03%（Eurasia，见 12/9 终稿），12/9 实际约 −9bp（我方算术）。2 年期约 4.78%–4.80%（[Company Chronicle](https://thecompanychronicle.com/story/stocks-close-flat-fed-hike-10-year-yield-4-92-percent-december-9-2026)、[TheStreet](https://pro.thestreet.com/stock-market-today/2026-12-09)）。DXY 104.58（−0.16%，16:46）。
- 板块和个股：SOXQ +3.25%、Micron +11%（回购限制到期）、NVDA 132.82（+2.28%）、ORCL 99.35（+2.23%）、SpaceX +2.1%；Microsoft −4.0%、Tesla −4.3%、Meta −1.4%、Amazon −0.7%（[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/09/stock-market-today-dec-9-nasdaq-gains-as-micron-soars-11-despite-fed-s-warning-of-more-rate-hikes/)）。SPLV 77.06（−0.43%）。S&P 500 成分股 243 涨、260 跌（TheStreet）。
- 盘后：Broadcom 收盘 $316.37（+1.39%），盘后涨 4.26% 到 $329.85（[Investing.com](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)，没写时间）；Adobe 跌超 6.5%；Nvidia 先跌到 $125.87 再拉到 $136.00（[BeInCrypto](https://beincrypto.com/nvidia-delayed-10-q-us-probes-fines/)，单一来源；Jin10 16:40 写盘后跌 5%，最终盘后价没查到）。

**我的看法：** 市场今天给的答案是“加息我受得了”。我同意利率这一半：长端下行说明市场相信 Fed 会把通胀压住，这对估值不是坏事。我不同意“AI 这一关已经过了”。Broadcom 和 Nvidia 的收入是真的，但两家的应收账款都涨得比收入快，两家都在给客户做担保，而这些在 10–11 月就已公开、市场一直没给它定价。今天 Broadcom 把敞口路径摊开（到 FY2027 末约 $50B，约等于它一年多的 free cash flow），市场盘后的反应却是 +4%：说明眼下大家只看订单，不看是谁在垫钱。对 Will 的 S&P 500，明早 CPI 只是短期波动源；我更关心的是这种“卖家融资”什么时候被市场当成问题，最近的检验是 12/14 Oracle。

**展望：**
- **本周剩下两天（12/9 收盘 7,258.07 → 12/11 收盘）：** 基本均衡、略偏下。🟢 16% / 🟡 64% / 🔴 20%（震荡指 ±1.5% 以内）。决定性日期：12/10 CPI（8:30），12/11 拨款期限和 FactSet。
- **下周（12/11 收盘 → 12/18 收盘）：** 略偏下。🟢 21% / 🟡 49% / 🔴 30%。关键日期：12/14 Oracle，12/17 ECB，12/17–18 BoJ。

数据时间：指数、VIX、TNX、NVDA、ORCL、SPLV、IWM、SOXQ、DXY 是 12/9 的 Sheet 读数（Data Snapshot，收盘）；high yield 利差是 12/8（FRED）；CCC 利差是 12/7；real yield 2.89% 是 12/7（超过两个工作日，算旧）；Oracle CDS 最后可靠值是 12/4；油价是 12/9 结算（Jin10 初值）；forward P/E 来自 FactSet 12/4 版；CPI 共识是 WSJ 12/4 调查和 Continuum 12/9 更新。

## 今日重要新闻解读

- **Fed 加息 25bp，12-0，并把 2027 年末利率中值从 4.1% 提到 4.6%（12/9 14:00）。** longer run 中值也从 3.2% 提到 3.4%；2027 年末核心 PCE 预测 2.5% → 2.7%（[StockAnalysis](https://stockanalysis.com/news/fed-raises-rates-december-2026/)；9 月前值见 [Fed 9 月 SEP](https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20260916.pdf)）。解读：对股票估值更重要的不是明年那两次加息，而是 longer run 上调——Fed 在说“利率长期回不到以前那么低”。
- **Broadcom Q4 超预期、指引大幅高于共识（12/9 盘后）。** 营收 $35.44B（共识约 $34.9B），Q1 指引营收约 $38.7B（共识 $36.98B–$37.21B）、AI 半导体 $26B；non-GAAP 毛利率 Q4 约 73%、下季指引约 71%；新增最多 $20B 回购（[8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)、[StockAnalysis](https://stockanalysis.com/news/avgo-q4-fy2026-earnings-beat)、[Investing.com](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)）。解读：订单没问题，利润率和担保是扣分项；盘后 +4% 说明市场眼下只奖励订单。
- **Nvidia 交出 10-Q（12/9 16:41）。** 没有重述；disclosure controls 无效；SEC、DOJ、Commerce 和多个州在调查；台湾出货仍在复查，罚款“reasonably possible and could be material”（[10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm)）。营收 $115.8B（+103%）、应收账款 $81.0B、担保上限 $118B 都是 11/17 财报时已公开的数（[Trefis](https://www.trefis.com/articles/626053/why-do-nvidia-s-customers-owe-it-81-billion/2026-11-18)、[Data Center Knowledge](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)）。解读：“交不出表”的尾部风险没了，换来一个要拖好几个季度的治理折价；财务数字本身不是新消息。
- **Microsoft −4%，周二的软件反弹一天吐回（12/9）。** 报道的原因是 Cleveland Research 称它在丢一些云和 AI 的竞标、新定价方案收效有限，加上软件股整体下跌（[Oninvest](https://en.oninvest.com/article/microsoft-shares-fell-4-cleveland-research-cited-issues-with-copilot-and-microsoft)、[Forbes](https://www.forbes.com/sites/zacharyfolk/2026/12/09/microsoft-falls-4-as-software-stocks-sink/)）；盘后 Adobe 的 FY2027 营收指引 $27.9–28.1B 低于预期（[Investing.com 经 Yahoo](https://finance.yahoo.com/markets/stocks/articles/adobe-shares-fall-q4-beat-214330708.html)）。解读：昨天我不信“监管提案值 4%”，今天基本验证；软件仍被当成 AI 的受害者。
- **住房和增长走弱（12/9）。** 11 月成屋销售 349 万套，2010 年 7 月以来最低（[NAR](https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november)，经 watchlist；WSJ 调查共识 360 万，[Morningstar / Dow Jones](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)）；GDPNow 对 Q4 的估计降到 1.5%（[Atlanta Fed](https://www.atlantafed.org/en/research-and-data/data/gdpnow)，12/9 更新）。解读：Fed 同一天把今年 GDP 预测上调到 2.9%，但最新的月度数据在往下走，高利率正在起作用。

## 市场分析

标记图例（相对 12/9 终稿）：🔺 担忧上升，🔻 担忧缓解，➖ 没变。

### 1. 市场基本面（盈利与指引、AI 支出、估值、波动率与情绪）➖

今天标 ➖：订单和盈利的担忧明显缓解（Broadcom），盈利“质量”的担忧有所上升（担保路径、应收账款、毛利率），两边抵消。

**1a. 盈利与指引**

- **今天变了什么：**
  - **Broadcom：** Q4 营收 $35.44B（+97%），AI 半导体 $22.3B（公司原指引 $21.7B），non-GAAP EPS $3.91（共识 $3.83；LSEG 口径 $3.81）。Q1 指引营收约 $38.7B，比共识高约 4%–5%（我方算术）；operating margin 约 66%。Q4 free cash flow $13.3B，占营收 37.7%，一年前 41.4%（我方算术）；全年 FY26 free cash flow $45.3B（[8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)）。
  - **Adobe：** Q4 营收 $6.87B（共识 $6.83B）、EPS $6.38（$6.33），ARR $28.10B（+9.5%）。FY2027 营收指引 $27.9–28.1B，EPS $28.00–28.20（预期 $27.60）。营收预期 $29B 只有 Investing.com 一家，我没能复核，偏高得可疑。News Summary 里“指引和预期矛盾”的问题：被说低于预期的是全年指引，不是 Q1。
  - **银行指引分化 (Jin10)：** JPMorgan 预计 Q4 投行费用 +13%–15%，同时把 2027 年支出提到 $116–117B；Bank of America 预计投行收入降约 10%。Northern Trust 下调 2026 收入增长展望，股价 −6.5%（TheStreet）。
- **市场押注什么：** FactSet 12/4 版（最新一版）：CY2027 EPS $427.70（12/3 的值），增长 +16.5%；Q4 2026 增长 +29.5%；IT 板块 Q4 增长 60.5%，扣掉半导体只剩 19.6%（[FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)）。
- **我的判断：** Broadcom 的指引让 $427.70 里芯片那一块更可信了，这是本周对指数最实在的好消息。但今天两个反面信号要记住：软件（Microsoft、Adobe）在被重新定价，非科技端只有零散的好坏。指数盈利仍然是“芯片撑着”，而芯片的一部分收入又是“担保撑着”——两层集中叠在一起。**我错了，如果：** 12/11 版 FactSet 的 CY2027 EPS 低于约 $415（比 $427.70 低约 3%）。
- **下次检验：** 12/10 Ciena（盘前，公司指引营收 $1.75B ± $50M，共识 EPS 约 $2.08，[Alphastreet](https://news.alphastreet.com/ciena-cien-q4-2026-preview-eps-est-2-08-reports-december-10/) 标题，单一来源）、Costco（盘后，共识营收约 $74.35B、EPS $4.91，12/1 数，[Yahoo](https://finance.yahoo.com/markets/stocks/articles/costco-stocks-move-lower-ahead-185437048.html)）；12/11 FactSet；12/14 Oracle；12/17 Micron。

**1b. AI 支出**

- **今天变了什么：**
  - Broadcom：FY2027 AI 收入目标 $115B → $125B；FY2027 向四家客户量产四款 XPU，和五家前沿模型开发商都有合作，需求仍超过供给（[文字稿](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)）。文字稿原话：“For fiscal 2027 full year, the LPS builds are all well underway”，“For 2028, there are more than enough LPS sites”。同一页的文章部分写 2028 年约 40 个站点、约 60% 能在当年部署，摘要部分写 2027 年部分站点“有些延迟但不算大”——这两条我没读到原话。9 月电话会给过 FY2028 约 $230B 的说法（经审计），这次没有重申。我的读法：公司自己给 2028 打了约四成折扣，这是对“需求无限”最直接的修正，但修正的是 2028，不是 2027。
  - **担保的新信息：** 管理层说只有两家客户拿到这类支持（文字稿文章部分）；据报道 CFO 说敞口 11/1 为 $1.5B，预计 FY2027 末约 $50B（经 [Bullished](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/) 和 Investing.com 的摘要，原话没读到）。
  - Broadcom 应收账款 $19.9B，一年前 $7.1B；按单季营收折算回款天数约 36 天 → 51 天（我方算术，[8-K](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)）。
  - Nvidia 10-Q：写明 neocloud 已经或可能继续出现募资延后 (Jin10 16:51；这句措辞是否第一次出现我没核实)。
  - 其他：SEMI 预计 2027 年半导体设备销售 $240B；TrendForce 称 DRAM 到 2027 年持续紧缺；Fitch 称 AI 基建热潮对股市的风险大于对信贷体系的风险，特征接近互联网泡沫 (Jin10)。
- **没变的（之前已公开）：**
  - Broadcom 的残值担保 10 月底就已披露：10/26 的融资公告写明 SPV 把芯片租给 Anthropic、Broadcom 提供 residual value support；随后的 8-K 给出最大潜在负债约 $43B，按租约未付余额的 72.5% 减去设备变卖价值计算，公司称发生概率低（[TIKR，10/31](https://www.tikr.com/blog/broadcom-sinks-5-5-as-its-43-billion-anthropic-backstop-meets-an-intel-led-chip-rout)、[FourWeekMBA，11/11](https://fourweekmba.com/ai-broadcoms-ai-rack-backstop-can-reach-43b-1-8x-its-cash/)）。第二家受担保客户是谁没查到。$43B（单一 SPV 的最大负债）和约 $50B（FY2027 末预计总敞口）之间的关系，没有来源说明。
  - Nvidia：应收账款 $81.0B（1 月 $38.5B，7 月 $63.1B），回款天数约 64 天；给部分 investment-grade 客户更长账期，7 月 10-Q 就写了 90 天到一年（[TIKR，11/19](https://www.tikr.com/blog/nvidias-buyers-are-paying-more-slowly-its-free-cash-flow-is-the-test-after-a-record-quarter)、[Trefis，11/18](https://www.trefis.com/articles/626053/why-do-nvidia-s-customers-owe-it-81-billion/2026-11-18)）。担保上限合计 $118B，其中 $105B 支持 OpenAI 租用的俄亥俄园区（8 月首次披露），对 neocloud 的承诺 $32B；每份担保要等对应楼宇建成才生效，第一栋预计在 fiscal 2029（[Data Center Knowledge，11/18](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)、[IBTimes，11/18](https://www.ibtimes.com/nvidia-ai-infrastructure-guarantees-reach-118-billion-3809904)）。
  - 没有任何一家大型云公司下调指引。大厂 10–12 月 capex 指引合计 $242–270B，高于 7–9 月实际的 $228B。7–9 月云增速 Azure +48%、AWS +39%、Google Cloud +103%。7–9 月 Microsoft free cash flow +$18.6B，Alphabet、Meta、Amazon 已经转负（以上经 watchlist）。
- **市场押注什么：** 今天买芯片（Micron、SOXQ、NVDA）、卖平台和软件（Microsoft、Tesla、Meta），和周一、周二正好反过来。Broadcom 盘后 +4% 说明担保路径没有被当成坏消息。我不把一天的轮动当趋势。
- **我的判断：** 昨天我写的检验是：Broadcom 重申约 $115B、下季 AI 指引明显高于 $21.7B、芯片股守住涨幅，那“支出见顶”的交易就过度了。前两条已满足（$125B、$26B），第三条看周四。所以 2027 年需求见顶的说法我现在压低权重。**但风险换了形式：** 供应商给客户赊账、担保，是 2000 年前后电信设备商做过的事。区别是现在的卖家现金流强得多（Broadcom 一年 free cash flow $45.3B），担保多数要等设备或楼宇交付后才生效，所以这不是眼下的偿付问题，而是估值问题：靠担保换来的收入不该给同样的倍数。约 $50B 的预计敞口大约是 Broadcom 一整年 free cash flow 的 1.1 倍（我方算术；敞口不等于会赔出去的钱）。我要更正草稿的说法：这不是 12/9 冒出来的新问题，市场 10–11 月就见过这些数字，所以它更像一个“慢变量”，会在某个坏消息（例如模型公司融资失败）出现时被一起重新定价。**利益声明：** 见文首，受担保的承租方之一据报道就是 Anthropic。
- **我错了，如果：** 下一季 Broadcom 和 Nvidia 的回款天数回落、担保实际远低于 $50B，或 OpenAI 等客户靠股权融资自己付钱（OpenAI 的 $20B 融资 12/2 时还“难以完成”，[TIKR 引 FT](https://www.tikr.com/blog/coreweave-is-the-real-loser-as-openai-is-struggling-to-close-its-20-billion-round)，之后没查到进展）。
- **下次检验：** 12/10 开盘后 Broadcom 能否守住盘后涨幅；12/14 Oracle（capex 和现金流）；1 月底大厂 2027 年 capex 数字。

**1c. 估值**

- **今天变了什么：** 指数没动，10 年期回落到 4.937%。距 10/6 收盘高点 7,818.93 低约 7.2%（我方算术）。
- **市场押注什么：** forward 12 个月 P/E FactSet 12/4 版 17.5（按 12/3 价格；5 年均值 19.7、10 年均值 19.1），换算到 12/9 收盘约 17.1（我方算术）。按 CY2027 EPS $427.70 约 17.0 倍，盈利收益率约 5.9%，比 10 年期高约 1.0 个百分点，比 real yield 2.89%（12/7，旧）高约 3 个百分点。
- **我的判断：** 比周二略好一点（利率低了几个 bp），但算不上改变。FactSet 提醒过年初预期平均高估 5.9%，打折后（$402.64）约 18.0 倍。Fed 把 longer run 利率上调，意味着“利率回落、倍数回到 19–20 倍”这条路更难走了。回报主要得靠盈利兑现，不靠倍数扩张。
- **我错了，如果：** 10 年期稳在 4.90% 以下且 CY2027 EPS 不降，那现在就偏便宜。
- **下次检验：** 12/10 CPI 和 30 年期标售（暂定）；12/11 FactSet。

**1d. 波动率与情绪**

- **今天变了什么：** VIX 21.83 → 20.73，下午一度过 23（TheStreet）。小盘 IWM +0.72%，但 S&P 成分股跌多涨少（243 / 260）。SPLV −0.43%，本周 −1.36%（12/4 收 78.12），同期 S&P 500 −0.53%、Nasdaq −0.51%（我方算术）。工业领涨，医疗和必需、可选消费下跌（TheStreet；科技板块涨多少两家不一）。SpaceX 解禁后 +2.1%，昨天担心的供给冲击没出现。
- **市场押注什么：** Wells Fargo 称期权给 CPI 日定价约 ±1.2%，高于 FOMC 日的 ±1.1%，并称做市商处于负 Gamma（波动会被放大）(Jin10)。VIX 20.73 对应两天一个标准差约 1.85%（我的粗算）。最新 AAII 情绪读数没查到。
- **我的判断：** 尾盘 40 分钟左右收回约 1.4%，说明有资金在等事件过去后进场。但广度没确认，我读成“松一口气”，不是新一轮上涨。低波动本周跑输，是因为它里面对利率敏感的股票多，这周它没有起到缓冲作用。
- **我错了，如果：** 周四、周五指数上涨且上涨家数明显多于下跌、小盘和银行领涨。
- **下次检验：** VIX（30 是 watchlist 触发线）；周四 AAII。

### 2. 利率与 Fed：鹰派点阵图，市场照单全收 ➖

- **今天变了什么：** 加息到 4.00–4.25%，12-0。SEP 中值：2026 年末 4.1%（不变）、2027 年末 4.6%（9 月 4.1%）、2028 年末 4.1%（3.9%）、longer run 3.4%（3.2%）。2027 年末的 18 个点里，9 个加两次、8 个加三次、1 个降息（审计经 Yahoo 核对一致）。GDP 预测 2026 年 2.3% → 2.9%，失业率 2027 年 4.2%（[StockAnalysis](https://stockanalysis.com/news/fed-raises-rates-december-2026/)）。Warsh：很难说整体 financial conditions 是紧的，今天撤回了“第二剂”宽松（[TheStreet](https://pro.thestreet.com/market-commentary/a-hawkish-fed-a-balanced-warsh-and-a-late-rally-leave-the-sp-500-flat)）；评级最低的公司利差已扩大、部分行业明显收紧 (Jin10)。
- **市场押注什么：** 1 月再加 25bp 73.5%（会前约 67%；CME FedWatch 17:15，Jin10，与 [InvestmentNews](https://www.investmentnews.com/equities/fed-delivers-rate-hike-as-advisors-face-prospect-of-another-in-2027/269398) 一致，经 watchlist）。到 3 月累计加 50bp 54.2%、只加 25bp 38.9%、不加 7%，到 4 月累计约 44bp（Jin10 读数，未核对）。2 年期自 2025 年 7 月以来首次高于 5 年期 (Jin10)。10 年期当天下行约 7–9bp（基准不同，见今日速览）。
- **我的判断：** 中值 4.625% 正好落在我昨天写的“震荡”档，不是坏消息档（≥4.875%）。但很悬：18 个点里只要再有 1 个人从两次改成三次，中值就是 4.75%（我方算术）。市场和 Fed 对加几次基本一致（约两次），区别在时间：市场认为 1–4 月就加完。曲线 2 年高于 5 年说明市场押“先加、后降”。长端回落我读成市场相信 Fed 能压住通胀，也担心它压到增长；今天的住房数据支持后一半。
- **我错了，如果：** 明早核心 CPI ≥0.4% 让市场开始定价三次，10 年期重上 5.15%。反方向：Fed 官员出来淡化点阵图、1 月概率回到 50% 以下。
- **下次检验：** 12/10 CPI；12/11 Goolsbee 讲话（Jin10 日历，经 watchlist）；12/14 Cook 解职听证（Cook 拟缺席，Jin10）；12/17 ECB；12/17–18 BoJ；1 月 FOMC。

### 3. 信用与资金：公开市场没恶化，卖家担保被量化 ➖

- **今天变了什么：** high yield 利差 12/8 是 3.60%（12/7 3.63%，[FRED](https://fred.stlouisfed.org/graph/?g=16RH9)），回了 3bp，离 3.8% 警戒线 20bp。CCC 及以下 13.64%（12/7，经 watchlist）。新信息只有两条：Broadcom 的担保敞口路径（$1.5B → FY2027 末约 $50B，两家客户）和 Nvidia 10-Q 里 neocloud 募资延后的措辞。Broadcom 约 $43B 最大负债、Nvidia $118B 担保上限都是 10–11 月已公开的数（见 1b），不算今天的变化；两家的口径也不同，不能直接相加。
- **市场押注什么：** AI 借款人仍然很贵。Oracle 5 年期 CDS 最后可靠值 384.87bp（12/4，Markit 经 Reuters）；之后 400–420bp 的说法没证实，另一篇博客写 365bp 但没有观测日期，我都不用。Oracle 股价 +2.23%；Morgan Stanley 目标价 $210 → $180、Jefferies $290 → $225 (Jin10)。CoreWeave 无抵押债交易前收益率约 17%（之后没有新值），$3B 股权原定 12/9 交割，交割公告没查到。BCRED 赎回申请约 9%、按 5% 上限回购（12/4，经 watchlist）；Goldman 称私募信贷限赎频现 (Jin10)。
- **其他观察项：** 地区银行 ETF 决议后跌到当天低点（Vista Partners），没查到新的倒闭或存款外流。短期资金市场没有新数据，下一个检验是年底。日元仍在 7 月以来最弱附近，没有干预 (Jin10)。
- **我的判断：** 改成 ➖（草稿标 🔺，12/9 终稿也是 🔺）。理由：公开信用利差两天回落，没有传染；担保这件事是老风险被量化，不是新风险出现。它的危险在于平时不显示在利差里，出事时才一起出现，所以我继续把它当成慢变量盯着，而不是今天加分。
- **我错了，如果：** high yield 到 3.8%（压力走出 AI 链，比我想的快）；或回到 3.5% 以下且 Oracle CDS 可靠值低于 370bp（我过虑了）。
- **下次检验：** high yield、Oracle CDS 每天；12/14 Oracle 财报；12/18 STT GDC 贷款截止。

### 4. 通胀与经济数据：增长在变软，明早 CPI 共识是“又一个 0.3%” 🔺

- **今天变了什么：** 11 月成屋销售 349 万套、环比 −6.2%，WSJ 调查共识 360 万（NAR 经 watchlist；共识见 Morningstar / Dow Jones）；GDPNow Q4 1.5%（12/9）。Jin10 还报了 MBA 按揭利率上行、10 月批发销售远低于预期、EIA 原油和成品油库存都超预期增加，这几项我没能在官网核对，只当方向参考、不引用数字。就业今天没有新数据（11 月非农 −6,000，失业率 4.0%）。
- **市场押注什么：** 11 月 CPI（12/10 8:30）：WSJ 调查（12/4，10 位经济学家）核心环比 +0.3%、headline −0.1%、核心同比 2.9%（[Morningstar / Dow Jones](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)）；Continuum（12/9 更新）核心 0.28%（四舍五入 0.3%，“a third straight 0.3% increase”）、headline 约持平（[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)）；RBC 0.3%（经审计）。FinancialJuice 列的几家银行两位小数预测 0.16–0.26 偏低，我和审计都没能打开原页复核。首次申请失业救济共识约 19 万（WSJ 19.0 万，Trading Economics 19.1 万），前值 18.1 万。10 月基准：核心环比 +0.3%，因 2025 年停摆缺数据，BLS 没发布 10 月的 12 个月涨幅（[BLS](https://www.bls.gov/news.release/cpi.htm)）。
- **我的判断：** 最可能是核心 0.3%（连续第四个月），符合预期、不算松口气。看未四舍五入的值：0.26 左右是噪音，0.34 左右才算真的偏热。Fed 今天刚做完决定，一个符合预期的数字不会改变 1 月 73.5% 的定价；只有 ≤0.2% 才会让市场松一口气，≥0.4% 才会让市场开始定价三次。轻度滞胀（就业弱、通胀黏）的条件仍只出现一半，标 🔺 是因为增长端（住房、GDPNow）在变弱。
- **我错了，如果：** 核心 ≥0.4%，或 0.3% 且 shelter 高于 0.35%。
- **下次检验：** 12/10 CPI、初请；12/15 PPI；12/16 零售销售、Lennar；12/17 新屋开工（若停摆，部分数据可能推迟）。

### 5. 政策与地缘：停摆风险没消失，监管和政治噪音在增加 ➖

- **今天变了什么：**
  - 拨款：众议院 344–74 通过延到 2027-03-19 的临时拨款；参议院想打包更大的方案，民主党要先看文本，Thune 推迟了程序性表决（[The Hill 经 Yahoo](https://www.yahoo.com/news/politics/articles/thune-delays-vote-shutdown-motion-180442521.html)，12/9 午后）。到晚上，民主党挡下了参议院方案的第一步；据报道白宫不会接受含限制对伊朗动武条款的法案；Collins 说众议院版本可能是“次优选择”（[The Washington Sun](https://www.washingtonsun.com/congress/government-funding-senate-negotiations-shutdown)，12/9 18:53）。周五（12/11）资金到期。
  - 债务上限：截至 11/27 受限债务 $40.62T，上限 $41.1T，余额约 $4,800 亿（[Fortune](https://fortune.com/2026/12/01/congress-shutdown-debt-ceiling-spending-national-debt/)，12/1；余额是我方算术，Jin10 也报约 $4,800 亿）；BPC 预计 2027 年 2–3 月触及上限，X-date 可能在 2027 年 8–12 月（[StockAnalysis](https://stockanalysis.com/news/us-debt-limit-february-march-2027/)，11/19）。
  - Fed 独立性：白宫助手给 Fed 理事发邮件要求降息，决议后 Trump 公开批评加息；Cook 拟缺席 12/14 白宫解职听证 (Jin10)。
  - Nvidia：多部门调查得到公司确认（见上）；众议院情报委员会 12/10 听证；Rubio 要求全面调查对华芯片贸易 (Jin10)。
  - 监管：参议员 Hawley 拟提案暂停新建 AI 数据中心一年；英国 CMA 调查 Meta 的 WhatsApp (Jin10)。
  - 中东：胡塞称对沙特多处目标（含利雅得、吉达港）发动袭击（单方说法）；伊朗称油轮在霍尔木兹触雷起火（单方说法）；Trump 称对伊朗“或许还需要再打一次”(Jin10)。Brent 结算 $89.70（−1.16%）(Jin10 初值)。
- **市场押注什么：** Brent 离 $100 还差约 11%，油市按“供应不断”定价。10 年期当天下行，政治压力没有引起利率异动。
- **我的判断：** 周五前通过的路径变窄了，最可能是参议院最后接受众议院的窄版临时拨款；短暂停摆的可能性比昨天高，但即使停几天，对盈利影响很小，主要麻烦是推迟 12/15 以后的数据。债务上限是 2027 年一季度的事，会和 3/19 的拨款期限缠在一起，本周不动价格。Trump 对 Fed 的压力现在是噪音，只有当 10 年期或美元因此异动才算信号。利雅得 12/3 已经挨过导弹碎片，我不把今天算作新的一级。Hawley 的法案通过机会小，但这是共和党里第一份，方向值得记（利益声明见文首）。
- **我错了，如果：** Brent 一周内站上 $100、沙特主要出口设施受损，或美国对伊朗动手；或参议院周五前卡死、停摆超过一周。
- **下次检验：** 参议院表决；12/11；12/10 Huang 听证；12/14 Cook 听证。

Nvidia 昨天单列一节；10-Q 已经交了，这一项不再单独推着指数走，今天起并回基本面、信用和政策三节。

### 这些驱动因素怎么连起来

主链条仍是“AI 的账谁付”，今天这一环被看得更清楚：模型公司和 neocloud 的钱不够快 → 卖家用长账期和担保垫上（Nvidia、Broadcom，规模今天第一次有了路径）→ 收入和订单继续漂亮，指数盈利预期稳住 → 但风险集中到权重最大的几家公司身上。利率从旁边加压：Fed 把长期利率看高，借钱建数据中心更贵，模型公司融资更难、担保被触发的概率也更高；同一个高利率已经在压住房（成屋销售）。现在的缓冲有三样：整体信用利差平稳、长端收益率回落、卖家自己的现金流很强。三样里任何一样转向，我会把看跌概率往上调。

### 结论

- **市场基本面 ➖：** Broadcom 上调目标让盈利预期更可信，担保路径和应收账款让它的质量打折；约 17.1 倍，不贵也不够便宜。盯周四芯片股能否守住、12/11 FactSet、12/14 Oracle。
- **利率与 Fed ➖：** 鹰派但可消化；2027 中值 4.6%，只差 1 个点就到 4.75%；1 月 73.5%。盯 CPI。
- **信用与资金 ➖：** high yield 3.60% 平稳；担保是老风险被量化，不是今天的新变化。盯 3.8%、Oracle CDS。
- **通胀与经济数据 🔺：** 住房和 GDPNow 走弱；核心 CPI 共识 0.3%，盯 0.4%。
- **政策与地缘 ➖：** 停摆风险比昨天略高但影响小；Nvidia 调查、对 Fed 施压、海湾袭击都还没到改变指数定价的程度。盯 12/11、Brent $100。

## 市场展望

### 本周展望（12/9 收盘 7,258.07 → 12/11 收盘，剩下两天）

**判断：基本均衡、略偏下，最可能是震荡。🟢 看涨 16% / 🟡 震荡 64% / 🔴 看跌 20%。震荡远远领先；看跌只比看涨高 4 个点。**

- 本周至今：−0.53%（12/4 收盘 7,297.07 → 12/9 收盘 7,258.07）。
- 周报给本周的概率：20 / 45 / 35（W49；起点 12/4 收盘，±1.5%）。昨天：21 / 51 / 28（起点 12/8 收盘，剩三天）。今天：16 / 64 / 20（起点 12/9 收盘，剩两天）。按周报的旧口径（12/4 起点）换算，今天大约是 9 / 63 / 28（简化模型，未含事件调整）。
- 为什么变了：少了一天，两个大事件（Fed、10-Q）过去了，震荡自然变大；看跌比看涨多出的部分从 7 个点缩到 4 个点，因为“最坏结果”都没出现。草稿给 17 / 63 / 20，我按审计把“CPI 预测偏软，看涨 +1”拿掉：多数调查是 0.3%，在我自己的信号表里是震荡信号，不是看涨信号。
- 哪个剧本在走：震荡。周报的“AI 到信用”看跌路径里，Nvidia 逾期、Broadcom 松口这两步都没发生。
- 昨天的路标检查：10-Q 按时交、无重述，但内控无效且调查确认 → 介于“干净”和“出问题”之间，按震荡信号算；2027 中值 4.625% → 震荡信号；Broadcom 指引远超门槛 → 看涨信号；Huang、CPI 未到。昨天写“Broadcom 强且核心 ≤0.2%，看涨升到 40 以上”，现在看这条给高了：从 7,258 起两天涨超 1.5% 要到 7,367 以上，即使 CPI 温和我也只会给到三成左右。
- 昨天判断的回看：“Fed 已定价、真正没定价的是 Broadcom”只对一半——收盘看是对的，盘中 Fed 照样让指数跌了 1.4%。点阵图 4.375–4.625、10-Q 周三盘后交且复查没结论这两条说中了。

| 情景 | 概率 | 大致幅度（相对 7,258.07） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 16% | 涨 1.5% 以上，收盘高于约 7,367 | CPI 偏软（核心 ≤0.2%），Broadcom 守住涨幅带动芯片，停摆提前解除 |
| 🟡 震荡 | **64%（主情景）** | ±1.5% 以内，约 7,149–7,367 | CPI 符合预期（0.3%），芯片好、软件差，指数原地换手 |
| 🔴 看跌 | 20% | 跌 1.5% 以上，收盘低于约 7,149 | CPI 偏热，或市场把担保当成问题、芯片冲高回落 |

**事件与信号（美东时间；阈值是我定的）**

| 事件 | 🟢 看涨信号 | 🟡 震荡信号 | 🔴 看跌信号 |
| --- | --- | --- | --- |
| 周四开盘：Broadcom、Adobe 的反应 | AVGO 收涨且 SOXQ 收涨 | AVGO 冲高回落 | AVGO 跌超 5%，担保成为话题 |
| 周四 8:30：CPI、初请 | 核心 ≤0.2%，初请低于 20 万 | 核心 0.3% 且 shelter 不高于 0.35%；初请 20–23 万 | 核心 ≥0.4%，或 0.3% 且 shelter 高于 0.35%；或初请高于 23 万 |
| 周四：Huang 听证、Fed 讨论大型银行资本要求（10:00） | 无新指控 | 好坏参半 | 新的违规认定或出货限制 |
| 周四 10 年期（含 30 年期标售，暂定） | 低于 4.90% | 4.90–5.05% | 高于 5.10% |
| 周四盘前 Ciena、盘后 Costco | 指引稳 | 好坏参半 | Ciena 指引弱 |
| 周五：拨款期限 | 周四前两院通过 | 最后一刻通过窄版 | 谈判破裂、停摆 |
| 周五：FactSet | CY2027 EPS 不低于 $427.70 | $415–427 | 低于 $415 |
| 两天：信用和油 | high yield <3.5% | 3.5–3.8% | 利差 ≥3.8%，Oracle CDS 可靠值 >400bp，Brent >$100 |

**三种情景的预演**

- **🟡 震荡（64%，主情景）：** CPI 核心 0.3% 左右，Broadcom 高开后回吐一部分，软件继续弱，拨款在最后时刻以窄版解决。市场逻辑：利率和订单两个问题暂时回答了，“现金谁出”要等 Oracle 和 1 月财报。谁强：半导体设备、工业；谁弱：软件、neocloud。我的看法：周四日内 ±1% 以上的波动很正常（期权定价约 ±1.2%），不代表情景改变。
- **🔴 看跌（20%）：** 最可能的走法是 CPI 偏热（0.34 以上）配上 Broadcom 涨不动甚至转跌，市场开始读担保和应收账款，Oracle 在财报前再下一台阶，指数权重股一起拖累。谁跌得多：半导体、AI 电力和工业、neocloud；相对抗跌：必需消费、医疗。我的看法：Broadcom 今晚盘后 +4% 不支持这条路，它更依赖 CPI。
- **🟢 看涨（16%）：** CPI 核心 ≤0.2%、10 年期跌破 4.90%、Broadcom 收涨带动芯片、小盘跟上、VIX 回到 19 以下。谁强：半导体、小盘、住房。我的看法：两天涨 1.5% 需要这几件事同时发生，而 CPI 共识不支持第一件。

**为什么是这些概率**

- 起点：普通两个交易日，S&P 500 在 ±1.5% 以内大约七成（按年化 16% 波动粗估，没回测）。
- 调整一，本周波动：VIX 20.73 隐含两天约 1.85%，打 85 折约 1.57%；±1.5% 以内约 66%，两边各约 17%（简化正态模型）。
- 调整二，方向：给 −0.05% 的很小向下漂移（广度没确认、软件走弱），约 16 / 66 / 18。
- 调整三，事件：CPI 共识 0.3% 符合预期，不加减；Broadcom 担保和毛利率可能被重新解读、Huang 听证、参议院拨款僵持，看跌 +2，从震荡里出；Broadcom 盘后 +4% 抵掉一部分担忧，所以只给 +2。得到 16 / 64 / 20。

**什么情况会改概率**

1. CPI：核心 ≤0.2% → 看涨升到约 25–30、看跌降到约 10；≥0.4% → 看跌升到 50 以上。
2. 周四 Broadcom 收跌超 5% 且 SOXQ 跟跌：看跌 +10。
3. high yield 到 3.8%：看跌 +8；Oracle CDS 经可靠来源确认高于 400bp：看跌 +5。
4. 参议院周五前卡死、确定停摆：看跌 +3。
5. Brent 站上 $100 或美国对伊朗动手：看跌 +8。

### 下周展望（12/11 收盘 → 12/18 收盘，短版）

**判断：略偏下，方向不算明确。🟢 看涨 21% / 🟡 震荡 49% / 🔴 看跌 30%。震荡领先看跌 19 个点；本周结果出来后要重写。**

| 情景 | 概率 | 大致幅度（相对 12/11 收盘） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 21% | 涨 1.5% 以上 | Oracle 给出能让信用缓和的融资和 capex 说法，ECB、BoJ 没有意外 |
| 🟡 震荡 | **49%（主情景）** | ±1.5% 以内 | 消化 CPI 和点阵图，Oracle 好坏参半 |
| 🔴 看跌 | 30% | 跌 1.5% 以上 | Oracle 指引或融资出问题，或 ECB 和 BoJ 同周收紧引发日元套利平仓 |

**什么改变了概率：** 比昨天（21 / 48 / 31）看跌 −1：Fed 和 Nvidia 两个不确定项过去、Broadcom 上调目标；担保问题和 Oracle 抵掉大部分，所以只动 1 个点。若周五停摆，下周的数据可能推迟，波动会大一点，但方向不受影响。
**关键日期：** 12/11 收盘后 Anthropic 纳入 FTSE Russell (Jin10，利益声明见文首)；12/14 Oracle 财报（盘后，[Oracle IR](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)）、Cook 听证；12/15 PPI；12/16 零售销售、Lennar；12/17 ECB（路透调查经济学家全部预计加到 2.75%，Jin10）、新屋开工、Micron 财报、Lutnick 听证；12/17–18 BoJ（调查全部预计加到 1.5%，Jin10）；12/18 季度期权期货到期、STT GDC 贷款截止。

**审计跟进：** 审计 8 项我逐项重新核对：5 项采纳，2 项部分采纳，1 项只记录。E1（CPI 共识）同意：我读到 WSJ 调查（12/4 14:15 ET，10 位经济学家）核心 +0.3%，Continuum（12/9 更新）未四舍五入 0.28%，所以共识改为 0.3%、删掉“看涨 +1”，本周概率改为 16 / 64 / 20，第 4 节判断改为“符合预期、不算松口气”；初请写约 19 万。E2（旧信息）同意：我读到 Nvidia $81.0B 应收账款和更长账期在 11/18–19 已公开（Trefis、TIKR），$118B / $105B / $32B 和“楼宇建成才生效、第一栋 fiscal 2029”在 11/18 已公开（DCK、IBTimes），Broadcom 约 $43B 最大负债来自 10 月底的 8-K（TIKR 10/31、FourWeekMBA 11/11；8-K 原文我打不开），所以这些移到“没变的”，速览改成“老问题被量化”，第 3 节改 ➖。O3（Anthropic 是承租方）同意：Broadcom 自己的 10/26 公告（24/7 Wall St. 转载全文）写明“lease them to Anthropic”，Reuters 经 Khaleej Times 同样写明，所以利益声明改成具体的并放到文首；第二家客户没查到。O4（2028 打折）部分同意：文字稿原话只有“For 2028, there are more than enough LPS sites”，约 40 个站点、约 60% 部署出自同一页的文章和摘要部分，所以写进 1b 但标明不是原话。O5（债务上限、Cook）同意：债务上限改用英文来源（Fortune 12/1、BPC 经 StockAnalysis 11/19），Cook 拟缺席写进下次检验。W6（只有 Jin10 的发布数字）同意：EIA 周报我只读到 12/2 那期（CME / Econoday），12/9 那期没读到，批发销售和 MBA 也没核到，所以删掉这几项的数字、只留方向；FedWatch 其余档位和 USD/JPY 标“Jin10 读数，未核对”或改成定性。W7（10 年期时间戳）部分同意：4.937% 本身对，“推断”删掉；但 −6.7bp 是相对 Sheet 前两天卡住的 5.004%，相对 12/8 表外收盘约 5.03% 实际约 −9bp，所以写成 7–9bp 并说明基准。W8（情景命名）只记录：这是 Instructions 两处写法不一致，终稿沿用 Direction call，请 Will 统一。另外我自己补了两条：Broadcom 盘后 +4.26% 到 $329.85（Investing.com），以及参议院晚间进展（The Washington Sun 12/9 18:53）。数字核对：本周至今、距高点、P/E 换算、盈利收益率、点位、两天 σ（1.57%）、漂移模型（16 / 66 / 18）、旧口径换算（9 / 63 / 28）、Broadcom free cash flow 占比和回款天数、指引对共识的差、$50B 对 free cash flow 的倍数、点阵图中值敏感性、债务上限余额、Brent 到 $100 的距离，我用 Python 复算，全部和正文一致；两组概率都加到 100%。

<details>
<summary>Sources</summary>

- `Drafts/2026-12-10/Data Snapshot.md`（Google Sheet，12/9 17:02 ET）；`Drafts/2026-12-09/Data Snapshot.md`、`Drafts/2026-12-05/Data Snapshot.md`（前几日收盘）
- `Drafts/2026-12-10/News Summary.md`（Jin10，12/9 00:14–17:50 ET）：标 (Jin10) 的条目
- `Drafts/2026-12-10/watchlist.md`（12/9 18:15 ET）：capex、云增速、free cash flow、CoreWeave、BCRED、CCC 利差、Oracle CDS、NAR、FedWatch 佐证
- `Drafts/2026-12-10/US/US Market Report - Draft.md`、`Drafts/2026-12-10/US/US Market Report Audit.md`
- [StockAnalysis：FOMC 和 SEP](https://stockanalysis.com/news/fed-raises-rates-december-2026/)；[Fed 9 月 SEP](https://www.federalreserve.gov/monetarypolicy/files/fomcprojtabl20260916.pdf)；[TheStreet：收盘和 Warsh](https://pro.thestreet.com/market-commentary/a-hawkish-fed-a-balanced-warsh-and-a-late-rally-leave-the-sp-500-flat)；[TheStreet：当天实时页](https://pro.thestreet.com/stock-market-today/2026-12-09)
- [Company Chronicle：收盘](https://thecompanychronicle.com/story/stocks-close-flat-fed-hike-10-year-yield-4-92-percent-december-9-2026)；[Vista Partners](https://vistapglobal.com/sp-500-dow-and-nasdaq-close-little-changed-as-the-fed-signals-more-hikes-bitcoin-gold-micron-and-chewy-in-focus-december-9-2026-ant-avgo-chwy-coin-eprx-jpm-modd-mu-nvda-ser-s/)；[Motley Fool](https://www.fool.com/coverage/stock-market-today/2026/12/09/stock-market-today-dec-9-nasdaq-gains-as-micron-soars-11-despite-fed-s-warning-of-more-rate-hikes/)；[InvestmentNews](https://www.investmentnews.com/equities/fed-delivers-rate-hike-as-advisors-face-prospect-of-another-in-2027/269398)（经 watchlist）
- [Broadcom 8-K Ex.99.1](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000089/avgo-11012026x8kxex99.htm)；[Investing.com：Broadcom 电话会文字稿和盘后价](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)；[StockAnalysis：Broadcom](https://stockanalysis.com/news/avgo-q4-fy2026-earnings-beat)；[Bullished：担保敞口](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/)（经草稿和审计）
- Broadcom 10 月担保：[24/7 Wall St.：Broadcom 10/26 公告全文](https://247wallst.com/cards/bank-of-america-blackstone-citi-and-morgan-stanley-announce-landmark-63-billion-avgo-press-release-01m5xk7f2rg0gbzn97wt189v5f)；[Khaleej Times（Reuters，10/27）](https://www.khaleejtimes.com/business/wall-street-banks-blackstone-line-up-63-billion-to-finance-broadcom-ai-chips-for-anthropic)；[TIKR（10/31）](https://www.tikr.com/blog/broadcom-sinks-5-5-as-its-43-billion-anthropic-backstop-meets-an-intel-led-chip-rout)；[FourWeekMBA（11/11）](https://fourweekmba.com/ai-broadcoms-ai-rack-backstop-can-reach-43b-1-8x-its-cash/)
- Nvidia：[10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm)（经草稿）；[Trefis（11/18）](https://www.trefis.com/articles/626053/why-do-nvidia-s-customers-owe-it-81-billion/2026-11-18)；[TIKR（11/19）](https://www.tikr.com/blog/nvidias-buyers-are-paying-more-slowly-its-free-cash-flow-is-the-test-after-a-record-quarter)；[Data Center Knowledge（11/18）](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)；[IBTimes（11/18）](https://www.ibtimes.com/nvidia-ai-infrastructure-guarantees-reach-118-billion-3809904)；[BeInCrypto：盘后走势](https://beincrypto.com/nvidia-delayed-10-q-us-probes-fines/)
- [Adobe（Investing.com 经 Yahoo）](https://finance.yahoo.com/markets/stocks/articles/adobe-shares-fall-q4-beat-214330708.html)；[Oninvest：Microsoft](https://en.oninvest.com/article/microsoft-shares-fell-4-cleveland-research-cited-issues-with-copilot-and-microsoft)；[Forbes：软件股](https://www.forbes.com/sites/zacharyfolk/2026/12/09/microsoft-falls-4-as-software-stocks-sink/)
- [FactSet Earnings Insight 12/4](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)
- [FRED：high yield OAS](https://fred.stlouisfed.org/graph/?g=16RH9)（到 12/8）；[macroinsight：10 年期 TIPS 2.89%（12/7，源自 FRED DFII10）](https://macroinsight.com/indicators/real-yield-10y)
- CPI：[Morningstar / Dow Jones（WSJ 调查，12/4）](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)；[Continuum（12/9 更新）](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)；[RBC](https://www.rbc.com/en/economics/us-week-ahead/us-week-ahead-fed-hike-wont-solve-the-inflation-problem/)（经审计）；[FinancialJuice](https://features.financialjuice.com/2026/12/09/us-cpi-prep-december-10th/)（未打开）；[BLS：10 月 CPI](https://www.bls.gov/news.release/cpi.htm)；[Trading Economics：初请](https://tradingeconomics.com/united-states/jobless-claims)
- [Atlanta Fed GDPNow](https://www.atlantafed.org/en/research-and-data/data/gdpnow)；[NAR：成屋销售](https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november)（经 watchlist）
- 拨款和债务上限：[The Hill 经 Yahoo（12/9）](https://www.yahoo.com/news/politics/articles/thune-delays-vote-shutdown-motion-180442521.html)；[The Washington Sun（12/9 18:53）](https://www.washingtonsun.com/congress/government-funding-senate-negotiations-shutdown)；[Fortune（12/1）](https://fortune.com/2026/12/01/congress-shutdown-debt-ceiling-spending-national-debt/)；[StockAnalysis：BPC 债务上限（11/19）](https://stockanalysis.com/news/us-debt-limit-february-march-2027/)；[TIKR：OpenAI 融资](https://www.tikr.com/blog/coreweave-is-the-real-loser-as-openai-is-struggling-to-close-its-20-billion-round)
- [Alphastreet：Ciena](https://news.alphastreet.com/ciena-cien-q4-2026-preview-eps-est-2-08-reports-december-10/)（只读到标题）；[Yahoo：Costco 预览](https://finance.yahoo.com/markets/stocks/articles/costco-stocks-move-lower-ahead-185437048.html)；[Oracle IR：财报日期](https://investor.oracle.com/investor-news/news-details/2026/Oracle-Sets-the-Date-for-its-Second-Quarter-Fiscal-Year-2027-Earnings-Announcement/default.aspx)
- `Reports/2026-12-09/US Market Report.md` 及其审计、Source Notes；Weekly Report 2026-W49
- 自己算的：本周涨跌、距高点、P/E 换算、回款天数、free cash flow 占比、指引对共识的差、$50B 对 free cash flow 的倍数、点阵图中值敏感性、10 年期两种基准的涨跌、债务上限余额、情景点位和概率模型

没查到：12/9 的 2 年期、10 年期官方收盘和 12/8、12/9 的 real yield；12/9 的 high yield 利差（未发布）；Oracle CDS 的可靠新读数；CoreWeave $3B 交割公告；Broadcom 第二家受担保客户、$50B 敞口和 2028 站点数的电话会原话；Broadcom 8-K（10 月）原文；Nvidia 最终盘后价；12/9 发布的 EIA 周报、10 月批发销售、MBA 按揭利率的官方数字；Broadcom 下季 AI 收入共识；AAII 最新读数；板块全表和 NYSE 涨跌家数；银行指数收盘。

</details>

Status: complete
