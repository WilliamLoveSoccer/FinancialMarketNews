# 美股 Watchlist - 2026-12-04

更新: 2026-12-06 13:36 ET（backtest 2，D = 2026-12-04；周日，美股 Dec 4 收盘后休市；读数停在基线的日期）

S&P 500 的观察清单，按“影响美股的驱动因素”分组。每项写：盯什么、现在到哪了、触发条件、下次什么时候查。更新规则在 `Instructions/Watchlist Instructions.md`。每个交易日新建一份当天的文件，从上一份复制，只改有变化的项；变化写在下面的“今日变化”里。

箭头：↑ 比上次检查更糟，↓ 比上次检查缓和，→ 没变，— 首次记录。标签 [AI支出] 表示这一项属于 AI 支出类，没有权重。

## 今日变化

- **2026-12-06 13:36 ET，requested by Will (backtest 2)：** 以 `Watchlist/US/2026-12-04-watchlist.md`（Will 的 Dec 6 基线整理）为起点复制；没有改动该文件。
- **前置条件（预期情况，不是错误）：** 基线之前没有更早的 watchlist，前一个交易日（Dec 3）的美股最终报告 `Market Reports/US/` 里还不存在。所以没有“报告和清单是否矛盾”的对照。
- **网页工具实测：** WebSearch 可用，本次调用 8 次，返回的只有标题和链接，没有正文摘要。WebFetch 不可用：不在本次会话的工具列表里，`ToolSearch select:WebFetch` 返回 "No matching deferred tools found"，所以没有发出任何 WebFetch 调用（0 次，0 次被拒）。本次不使用子 agent，所以没有走 web-fetch 代理这条路。
- **结果：** 无法读取来源正文，按规则不改任何读数。核心清单 15 项（第1–14、22项）读数全部保持 Dec 4 基线（Google Sheet 取自 `Data Snapshot - 2026-12-04.md`，其余为基线里已有的来源和日期），每项记“今天没有新数据”，箭头为 →。第14、22项原来是 ↑，因为本次没有新数据，按规则重置为 →（读数没变，不代表情况好转）。其他观察项第15–21、23、24项同样保持不变。
- **标题级线索（未读正文，未用于改读数）：** Al Jazeera Dec 4 “霍尔木兹袭击加剧”与第14项一致；Kitco/Reuters Dec 4 “Wall St Week Ahead：Fed 利率前景考验美股反弹”（周前瞻）；The Star Dec 5 转载 Oracle CDS 创新高的 Reuters 稿，与第5项已有记录一致；搜索没有返回 FactSet Dec 4 版 Earnings Insight（第11项仍是没查到，第四次）。
- **周复盘（周五，D 是 Friday）：** 没有晋升、休眠或删除，没有阈值变更。理由：本次读不到任何正文，没有新证据，不能改变 Dec 4 复盘（基线整理）里的结论——第22项已在核心、第21项留观察、第7–9项下一个有日期的事件是1月底财报所以保留、第17项 Dec 11 决定。驱动因素覆盖没有变化，每个驱动因素都至少有一项。
- **无变化：** 除上面的说明外，没有新增、删除、晋升、休眠、阈值变更，也没有变严重或变轻松的项。

## 核心清单

第1–6、13、14项的触发条件是 Dec 3 晚上新定的草稿。以后要改，会在“今日变化”里写明旧值、新值和理由。

### 利率与 Fed

**1. Fed 加息路径** →

- **为什么重要：** 利率是股票估值的分母。Fed 还在加息，说明高利率会持续更久，估值高的股票最先受影响。
- **现在：** 联邦基金利率目标区间 3.75–4.00%，Fed 在静默期。Dec 9 加 25bp 的概率：CME FedWatch 94.6%，加 50bp 5.4%（Dec 4 约 10:00 ET，前一天 92.5% / 7.5%；[GazeWire](https://gazewire.com/economy/macroeconomics/us-economy-sheds-6-000-jobs-in-november-as-fed-hike-odds-hold) 转述）；Polymarket 约 93/100（Dec 4 8:30 ET）。2027年：非农转负后市场减少了继续加息的押注（[Reuters](https://www.investing.com/news/economic-indicators/instant-view-soft-november-jobs-report-complicates-fed-math-5067510)，Dec 4），但 swaps 仍定价至少再加两次，预期只回落约 8bp（Trading Economics，Dec 4）；Reuters 券商汇总（Dec 1）：多数预计 2027年至少再加一次。就业数据后 1月单次加息的概率没查到（公布前 fed funds futures 约 73/100，Kalshi 63/100，Dec 3 12:30 ET）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** Fed 正在加息，而且期货还在定价至少再加一次。现在已触发。
- **更糟 / 缓解：** 更糟：Dec 9 加 50 个基点，或声明和记者会暗示 1月、3月还要加。缓解：Fed 暗示暂停。
- **下次检查：** Dec 9 Fed 决议、点阵图和记者会；Dec 10 CPI。

**2. 10年期美债收益率** →

- **为什么重要：** 收益率越高，未来利润折算成今天的价值就越少，估值高的 AI 股受影响最大。
- **现在：** Nov 30 收 4.93%，Dec 1 收 5.06%，Dec 2 收 5.07%（FRED）。Dec 4 就业数据后回落，收盘 5.022%（Google Sheet TNX 50.22；Investing.com 行情 5.013%，两者对得上）。FRED DGS10 仍只更新到 Dec 2。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 收盘高于 5.00% 并停留。现在已触发，但只高出约 2 bp。缓解：回落到 4.90% 以下并稳住。
- **下次检查：** 每天看。Dec 9、10 是事件日。

### 通胀与经济数据

**3. 通胀（CPI 和核心 PCE）** →

- **为什么重要：** 通胀决定 Fed 加多少、加多久。
- **现在：** 10月 CPI（Nov 10 公布）环比 +0.4%，核心环比 +0.3%，连续三个月 0.3%。10月核心 PCE 环比 +0.3%，同比 3.3%（预期 3.2%，前值 3.1%），整体 PCE 同比 3.8%（Nov 25 公布）。周边数据略偏缓和：11月时薪环比 +0.2%，低于预期的 +0.3%（Dec 4）；密歇根 12月初值的 1年通胀预期 3.5%（Dec 4），11月终值是 3.7%；ISM 制造业价格分项 70.2，前值 75.2（Dec 1）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 核心 CPI 环比达到 0.4% 或更高，或者 Fed 官员公开把加 50 个基点当成基准情形。现在未触发，但接近：核心连续三个月 0.3%。
- **下次检查：** 11月 CPI，Dec 10（Fed 决议后一天）。11月核心 PCE，预计 Dec 23。

**4. 就业与增长** →

- **为什么重要：** 就业数据太热，Fed 会加得更多。太冷，加息又会拖累增长。两头都是风险。
- **现在（Dec 4）：** 11月非农 −6,000（Reuters 调查预期 +9万）。9月下修到 +3,000，10月下修到 +14.4万，两个月合计少 7.8万。失业率 4.0%（10月 4.1%），参与率从 61.9% 降到 61.8%。时薪环比 +0.2%，同比 +3.0%（[BLS](https://www.bls.gov/news.release/archives/empsit_12042026.htm)）。首次申请失业救济 18.1万（Dec 3）。ISM 制造业 55.4，就业分项 54.2（Dec 1）；服务业 55.8，就业分项 48.9（Dec 3）。密歇根消费者信心 12月初值 55.7，高于预期的 53.0。Reuters 引用的估计：现在每月新增 0–4万就能稳住失业率。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 新增就业超过 15万而且失业率没有上升（Fed 会加得更多），或者新增就业为负（增长恐慌）。现在已触发（新增 −6,000）。
- **下次检查：** 每周四的首次申请失业救济（下一次 Dec 10）；12月就业报告，Jan 8, 2027。

### 信用与资金

**5. Oracle 信用** →

- **为什么重要：** Oracle 是借钱建 AI 数据中心最多的公司之一，评级只比垃圾级高一级。它出问题，会拖累其他借款人和它的供应商。
- **现在：** 5年期 CDS（为它违约买的保险的价格）创新高 384.87 bp，当天约 +21 bp（Markit 数据；[Reuters](https://kfgo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/) Dec 4 10:20 ET 确认；盘中）。Nov 30 是 371 bp，Nov 25 是 356 bp。Dec 4 收盘时的 CDS 没查到。另一来源（FinExus）写“305 bp”，和上述矛盾，没用。债券收益率创纪录：2031年债 8.47%，2036年债 8.91%，2050年债 8.729%（Tradeweb，Reuters，Dec 4）。股价收 $97.52，−9.42%（Google Sheet，Dec 4），三年多来最低。起因是 WSJ 报道 OpenAI 收入低于内部目标；OpenAI 约 $300B 的合同约占 Oracle 未完成订单（RPO，$664B）的 45%（24/7 Wall St）。S&P 评级 BBB−，债务约 $125–130B（来源口径不同）。纽约法官本周拒绝驳回 $18B 债券持有人的集体诉讼。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** CDS 高于 400 bp，或评级被降到垃圾级。现在未触发，离 400 bp 约 15 bp。
- **下次检查：** CDS 每天看，来源是新闻转述。Oracle 财报预计 Dec 14（公司没有正式确认）。

**6. neocloud 融资（CoreWeave 等）** →

- **为什么重要：** AI 算力靠借钱建。如果连这些公司都借不到钱，项目就会停，Nvidia 的订单也会受影响。
- **现在：** CoreWeave 2032年到期的无抵押债券价格低于 75 美分，收益率约 16.7%（Bloomberg 数字，Startup Fortune Dec 2 转述，报价日没写）。融资在推迟：STT GDC（KKR 支持）S$3.1B 贷款的认购截止从 Dec 4 推到 Dec 18（[Bloomberg](https://fourweekmba.com/ai-kkr-backed-stt-gdcs-2-4b-loan-deadline-slips-14-days/)，Dec 2）；印尼 ZanKore 的 $3.1B Nvidia 芯片贷款原定 10月底完成分销，至今没完成（[Bloomberg](https://stockanalysis.com/news/nvidia-backed-zankore-chip-loan-stalls/)，Dec 2）。反面证据：CoreWeave 以 Meta 合同做抵押的约 $4.35B 贷款认购超过 $10B（Dec 3），定价约基准利率 +300 bp，比之前的指引低 25 bp（TipRanks，Dec 4）。股价 Dec 4 盘中跌超 8%（来自金十：约 −9.1%；收盘没查到）。有追索权的债务 $41.6B（Sep 30）。整个垃圾债市场仍平静：high yield 利差 3.48%（Dec 3，和 Dec 2 持平），CCC 级 13.50%（Dec 2 是 13.46%）（FRED）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** CoreWeave 无抵押债券收益率高于 15%，或者有数据中心融资被推迟、撤回。现在已触发（两条都满足）。
- **更糟：** 违约，或连有 Meta 这类大客户支撑的贷款也卖不出去。
- **下次检查：** STT GDC 的 Dec 18 截止日；ZanKore 贷款分销；CoreWeave 贷款最终分配和债券价格；OpenAI 本轮融资。具体对象见“信用链”表。

### 盈利与 AI 支出

**7. 大型科技公司下调或放缓 2027 年 AI 支出（capex）[AI支出]** →

- **为什么重要：** AI 芯片和云公司的收入都来自这笔支出。支出一放缓，它们的利润和 S&P 500 最先受影响。
- **现在：** 没查到任何一家下调。Amazon、Alphabet、Microsoft、Meta 和 SpaceX 10–12月的 capex 指引合计 $242–270B，高于 7–9月实际花的 $228B（10月28–29日财报）。Alphabet 2026年的指引是 $195–205B，Meta 是 $135–145B。2027年的官方数字还没公布。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 四家里任何一家下调 2027 年支出计划，或明确说增速会放缓。现在未触发。
- **下次检查：** 1月底到2月的财报（日期未确认）。

**8. 云业务增速放缓，而 capex 还在上升 [AI支出]** →

- **为什么重要：** 只有客户持续购买算力，这些支出才划算。
- **现在：** 增速在加快。7–9月 Azure +48%（Microsoft 指引 10–12月为 49–50%），AWS +39%，Google Cloud +103%。已签约但还没交付的订单：AWS $578B，Google Cloud $561B。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 10–12月和1–3月两个季度的云增速都比上一季度低，同时 capex 还在增加。现在未触发。
- **下次检查：** 1月底到2月的财报。

**9. Microsoft 的 free cash flow 转负 [AI支出]** →

- **为什么重要：** free cash flow 是付完建设费用后剩下的现金。Microsoft 是唯一还能用自己现金撑住这轮建设的大型云公司。
- **现在：** 7–9月仍为正的 $18.6B，低于一年前的 $25.7B。同一季度 Alphabet（−$9.1B）、Meta（−$2.1B）和 Amazon 已经是负的。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 任何一个季度低于零。现在未触发。
- **下次检查：** Microsoft 1月底的财报。

**10. Nvidia 的客户推迟或取消订单 [AI支出]** →

- **为什么重要：** Nvidia 在 AI 产业链的最上游，订单延迟会最先在它这里出现。
- **现在：** 没查到 Nvidia 或 Broadcom 提到客户推迟或取消订单。背景在变坏：WSJ 报道 OpenAI 11月底年化收入约 $50B，比内部目标低近 20%（见第21项）；分析师 Ming-Chi Kuo 称 Google 把 2027年 Broadcom 设计的 TPU 8i 从约 500万颗减到约 400万颗（Nov 20；公司是否确认没查到，分析师说法不算触发）。Nvidia 收 $138.81，−7.81%（Google Sheet，Dec 4），同时叠加 10-Q 延期（见第22项）。Nvidia CFO Dec 1 说没有数据显示 AI 支出会在 2027–28年见顶（转述，不是逐字稿）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** Broadcom 或 Nvidia 提到客户推迟或取消订单。现在未触发。
- **下次检查：** Broadcom，Dec 9 周三收盘后。市场预期营收约 $34.9B，AI 芯片约 $21.7B（MarketBeat，Dec 2）；options 隐含的财报波动约 ±10%（TipRanks，Dec 4）。要听 Google TPU、OpenAI 相关订单和 2027年指引。

**11. 分析师把 S&P 500 的 2027 年盈利预期下调超过 3–5%** →（观察）

- **为什么重要：** 股价跟着预期利润走。大范围下调说明 AI 的担忧已经传到普通公司的盈利上。
- **现在：** 基准（FactSet，Nov 13）：CY2027 盈利增长预期 +16.2%，CY2026 +33.3%，2026年 Q4 +28.3%。最新一版（FactSet Nov 20）：CY2027 +16.4%，CY2026 +33.7%，2026年 Q4 +28.9%，没有下调（[FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf)）。Dec 4 版连续第三次没查到（搜索只见 Nov 20 版）。CY2027 的美元 EPS 预期连续第四次没查到。个别公司的警告信号：Salesforce 指引低于期望，Dec 3 盘后 Guidewire、UiPath 指引偏弱。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** FactSet 的 S&P 500 2027年盈利预期，比第一次记录的基准值下降超过 3–5%。目前的基准只有增长率（+16.2%，Nov 13）；查到美元 EPS 后补进基准。现在未触发。
- **下次检查：** 下一次运行补查 Dec 4 版 FactSet Earnings Insight，之后每周一次。

**12. 内存芯片价格不再上涨** →

- **为什么重要：** 内存涨价说明 AI 服务器仍在大量采购。价格持平或下跌，说明需求在降温。
- **现在（数据是 Nov 19–27）：** TrendForce Nov 19 预测：NAND Flash 整体合约价 2027年 Q1 环比下跌 0–5%，2Q27 起所有品类进入下行；2026年 Q4 NAND 涨幅下调到 8–13%。主因是中国 CSP 削减 enterprise SSD 订单，超过美国 CSP 的增量。DRAM（Nov 27）：2027年涨幅逐步收窄，下半年可能持平，基准情景 1Q28 开始下跌，悲观情景 4Q27；没有给 1Q27 的百分比。Q4 常规 DRAM 合约价预测 +10–15%（Sep 30）。另据金十，高盛把 Micron 从中性上调到买入，目标价下调到 $1,100（来自金十，[原文链接](https://xnews.jin10.com/details/236879)；英文没核实，不是合约价）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 2027年 Q1 合约价持平或下跌。原条件没写是 DRAM 还是 NAND：按 DRAM 判断现在未触发；如果任何一类下跌都算，则已触发（见 Will’s notes）。
- **下次检查：** TrendForce 的 2027年 Q1 整体价格预测（含 DRAM），预计 12月下旬。

**22. Nvidia 的治理、内控和 10-Q [最近升入核心]** →

- **为什么重要：** Nvidia 是 S&P 500 权重最大的公司之一，也给很多 neocloud 和客户的融资做担保；内控、治理或评级出问题，会同时打到指数和第6项。
- **现在：** Dec 4 收盘后 Nvidia 提交 NT 10-Q（延期通知），fiscal Q3（截至 Oct 25）的 10-Q 没有按时交，新期限 Dec 9。公司承认财务报告内部控制（ICFR）有 material weakness：高管没有按利益冲突政策申报相关关系，管理层“没有树立适当的高层基调”。Dec 3 公司决定，上一份年报里“内控有效”的结论和 PwC 对内控的审计意见都“不应再被依赖”，4月和7月 10-Q 的披露控制结论也不再成立。公司说这些缺陷没有造成已公布财报的错报，不是重述（[StockAnalysis](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/)，Dec 4）。公司还在重新评估部分受管制产品在台湾的出货（[The National](https://www.thenationalnews.com/future/technology/2026/12/04/nvidia-misses-10q-deadline-sec/)）。股价收 $138.81，−7.81%（Google Sheet），盘后再跌约 2.7%（5:44 PM ET）。背景：董事会 Nov 8 启动对 Huang 的独立调查；S&P Nov 25 把 AA 评级放进 CreditWatch negative，90天内决定。Dec 4 盘后到 Dec 5：众议院公布 Huang 的闭门作证记录，他说“I do not recall”超过 100 次（[MarketWatch 标题](https://www.marketwatch.com/story/jensen-huang-said-i-do-not-recall-more-than-100-times-in-house-testimony-and-other-new-takeaways-3fbb2560)；金十写 138 次）；记录还显示作证前白宫法律顾问办公室给过他的律师团队“指导”（来自金十，[原文链接](https://flash.jin10.com/detail/20261205101951945800)；英文只在搜索标题里看到）。能源部长 Wright 证实 Huang 的安全许可已被撤销，但说他仍应领导 Nvidia（[NewsNation](https://www.newsnationnow.com/politics/impeachment-nvidia-scandal-trump-cabinet-member/)，Dec 4）。另据金十，NT 10-Q 首次披露公司在调查前销售主管 Puri 与 Super Micro 一名前销售负责人的往来（[原文链接](https://flash.jin10.com/detail/20261205094015485800)）；两人的关系 WSJ 在 Nov 27 已报道，“公司内部调查”这一点英文没核实。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** 10-Q 过了延期期限仍未交；或出现财报重述、审计师问题、针对 Nvidia 本身的 SEC/DOJ 调查得到确认；或 S&P 实际降级（加入时定的条件）。现在已触发：PwC 的内控审计意见被撤回依赖，按“审计师问题”算（见 Will’s notes）。
- **更糟 / 缓解：** 更糟：Dec 9 仍交不出 10-Q，出现重述，SEC/DOJ 立案针对公司，或 S&P 降级。缓解：Dec 9 前交出 10-Q，而且没有新的问题。目前的性质是内控和治理问题，不是账做错了。
- **下次检查：** Dec 9 的 10-Q 延期截止；S&P 评级决定（Feb 下旬前）；国会后续传唤。

### 估值与情绪

**13. 估值与波动率** →

- **为什么重要：** 估值低，说明缓冲更厚。但利率继续上升时，估值还会被压低。波动率（VIX，市场的恐慌指数）飙升说明大家在慌。
- **现在：** Dec 4 收盘（Google Sheet）：S&P 500 7,297.07（−1.47%），Nasdaq 24,186.78（−2.37%），VIX 21.67（+17.39%）；Dec 3 收：S&P 500 7,405.98，VIX 18.46。Forward P/E 约 17 倍（Reuters，Dec 1）；FactSet 口径 Nov 20 是 17.1；Nov 13 记录的 18.3 和 Nov 5 的 17.7、Nov 20 的 17.1 差得多，可能当时记错，待核对（年初 22.0）。两个来源的算法可能不同，不能直接比。11月 S&P 500 −3.1%。这是集中在 AI 链的抛售（Dow 基本持平），VIX 离 30 还远。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** VIX 收盘高于 30，或者 forward P/E 跌破 16 而且 2027 年盈利预期在下调。现在未触发。
- **下次检查：** VIX 每天看。FactSet Earnings Insight 每周一次。

### 政策与地缘

**14. 油价与伊朗战争** →

- **为什么重要：** 油价推高通胀，逼 Fed 加息。
- **现在：** 美国和伊朗自 2月28日起开战。Brent Dec 4 结算 $91.63（−1.41%，来自金十，[原文链接](https://flash.jin10.com/detail/20261205034736782800)）；Dec 3 收盘 Brent $92.94，WTI $84.36；Dec 4 8:40 ET WTI $82.29。周末没有新的油价（期货周日晚开盘）。Strait of Hormuz 对油轮的袭击在 11月到 12月初持续（伊朗革命卫队称 Dec 3 夜里三艘油轮触雷起火，Reuters 无法独立证实，[3News](https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls)）；11月海湾出口超过战前的 80%（Vortexa，Reuters 转述）。OPEC+ Nov 29 维持产量不变，2027年产量决定推到 2027年6月。汽油价格同比 +37.4%（10月，未季调）。Dec 4 收盘后一架美军 F-16 在海峡附近坠毁，飞行员获救；原因说法矛盾：《华盛顿邮报》引官员称很可能被伊朗导弹击落（[Times of Israel](https://www.timesofisrael.com/us-f-16-crashes-near-strait-of-hormuz-pentagon-said-to-suspect-iran-downed-it-with-missile/)），伊朗 Mehr 先称是伊朗防空击落、随后改称是美机误击并撤回报道（来自金十，[原文链接](https://flash.jin10.com/detail/20261205173933407800)），CENTCOM 说仍在调查。Dec 4 晚 Trump 说中期选举失利是对伊朗开战“微不足道的代价”，并暗示可能全面开战（[NYT 转载](https://politomix.com/nyt/2419136/trump-calls-iran-wars-political-toll-small-price-to-pay/)）；Rubio 说美国“没有参与针对伊朗的大规模作战”。伊朗革命卫队称夜里俘获一艘美国无人艇（[Reuters](https://www.brecorder.com/news/40452201/irans-revolutionary-guards-navy-says-it-captured-us-unmanned-vessel)，Dec 5）。巴基斯坦邀请美伊再到伊斯兰堡谈判。供给信号：沙特阿美把 1月销往亚洲的 Arab Light 官方售价定为较 Oman/Dubai 贴水 $8，至少 2003 年以来最低（来自金十，[原文链接](https://flash.jin10.com/detail/20261205160807447800)）；对冲基金在截至 Dec 1 的一周把 Brent 净多头增加 45,351 手到 175,264 手（ICE，来自金十，[原文链接](https://flash.jin10.com/detail/20261205114002772800)）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **触发条件：** Brent 持续高于 $100。现在未触发（Dec 4 结算 $91.63）。缓解：战事缓和，海峡重新开放。
- **下次检查：** Brent 每天看。EIA 周三的原油库存。战事新闻；周日晚期货开盘的反应。

## 其他观察项

这些项目在升入核心清单之前，只记录，不算核心。

**15. 数据中心的监管和法律调查** →

- **现在：** Dec 1 Denton（TX）通过 90 天数据中心暂停令；Orange County（FL）通过 12 个月暂停令（20MW 以上）；Dec 2 Arkansas 提出让数据中心全额承担电费的法案（[Strisker](https://writing.strisker.com/data-centers-daily-notes-december-03-2026/)，Dec 3）。出口管制开始卡融资：Nov 19 起向印尼等东南亚国家出货先进芯片需要许可，ZanKore 贷款部分卡在这一步（见第6项）。美国司法部对 Nvidia 客户 Megaspeed 的芯片走私刑事调查（11月公开）。超过 500 个城镇有本地禁令（上次记录）。升入核心的条件字面上已经碰到，但停住的是美国以外的项目，而且贷款停摆已经计在第6项；为避免同一件事算两次，本周不升。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** 出现新规则或限制，导致项目或贷款停摆。

**16. 轻度滞胀（就业转弱，同时物价居高不下）** →

- **现在：** 条件已出现：11月非农 −6,000，而最新核心通胀环比仍是 0.3%（10月核心 CPI 和核心 PCE）。第3、4项是候选（第4项已触发）。只能算一半，因为失业率降到 4.0%，裁员很少。要看 Dec 10 的 11月核心 CPI 确认。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **出现的条件：** 就业报告转弱，同时核心通胀仍在 0.3% 以上。

**17. 地区银行出问题** →（Nov 28 加入）

- **现在：** 印第安纳州 United Fidelity Bank（资产 $5.9B，Nov 27 倒闭）之后，没查到第二家倒闭或其他地区银行存款外流（Dec 4 周五晚的英文搜索只见 United Fidelity）。它的大部分资产和存款由 First Citizens 接手；FDIC Q3 数据（倒闭前）显示全行业国内存款环比 +0.9%（Zacks）。FDIC 通常周五晚公布倒闭。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** 第二家银行倒闭，或其他地区银行开始出现存款外流。如果到 Dec 11 周五复盘时仍没扩散，就拿掉。

**18. 短期资金市场** →

- **现在：** standing repo facility 的借款在 Nov 27、Nov 30 的 $64.8B 之后延续到 Dec 1–2，Nov 27 到 Dec 2 早上合计约 $101B（作者自己加总，Cardano Capital Substack，Dec 3，二手来源）。SOFR Nov 30 为 4.03%，略高于 facility 利率 4.00%。Dec 3–4 的用量和之后的 SOFR 没查到。分析师认为是月末压力，下一个检验是年底。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** repo 利率连续几天高于 facility 利率，或年底之后借款量继续增加。

**19. Fed 的独立性和白宫的压力** →（Dec 3 加入）

- **为什么要盯：** 如果 Fed 在加息周期里受到政治压力，市场会重新定价利率路径，第1、2项会一起动。
- **现在：** Supreme Court 在 Jun 29 以 5–4 裁定 Cook 可以留任，诉讼继续（CBS）。白宫随后启动新的免职程序，听证定在 Dec 14，Cook 的律师说她可能不出席（IBTimes/Yahoo，Nov 17；之后的进展没查到）。Trump 说 Fed 主席 Warsh 打电话向他讲经济数据很强（Reuters 专栏，Dec 3 转述）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** 法院裁决 Cook 被免职，或白宫采取具体行动阻止加息，并且 10年期收益率或美元因此明显波动。
- **下次检查：** Dec 14 听证。

**20. 美元和日元（USD/JPY）** →（Dec 3 加入）

- **为什么要盯：** 日本在汇市出手可能打乱用日元借钱的交易。
- **现在：** 日元本周跌破 160（USD/JPY 161.17，Dec 2 09:41 UTC，Admirals）。Dec 3 财务大臣片山警告会果断行动，并和 Bessent 通话同意在汇率上密切协调；没查到本周实际干预。DXY Dec 4 早盘 105.28（21个月高点），就业数据后约 104.78；Dec 4 收盘 104.95（Google Sheet）。日本在 2022、2024 年和今年 7月底–8月初都干预过。BoJ Dec 17–18 开会。推断（不是来源结论）：一旦干预让日元急升，carry trade 被迫平仓，可能拖累全球股票。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** 日本实际干预，并且 S&P 500 或 VIX 当天出现明显反应。

**21. AI 终端收入与模型公司融资（OpenAI 等）** →（Dec 4 加入）

- **为什么要盯：** 模型公司的收入是整条 AI 链的付款来源（算力费 → Oracle、CoreWeave、Microsoft → 芯片）。
- **现在：** WSJ 报道（[TNW](https://thenextweb.com/news/openai-revenue-target-wsj-ai-stocks-fall) 等转述）：OpenAI 11月底年化收入约 $50B，两个月几乎没涨，比内部 Q4 目标低近 20%；$20B 新融资（原计划 $30B，投前估值约 $1.25T）还没完成；算力承诺约 $750B（24/7 Wall St）。发言人强调广告收入增长。市场 Dec 4 明显在交易它：Oracle −9.42%、Nvidia −7.81%（Google Sheet），CoreWeave 盘中跌超 8%，Oracle CDS 和长债收益率创新高。另据金十，OpenAI 周四给员工的备忘录把“折现营收”定为上市前的核心指标，并承认 Q4 营收目标还没达到（英文来源没查到）。没查到融资交割或削减算力承诺的消息。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **基准：** 年化收入约 $50B（11月底）；融资目标 $20B / 投前 $1.25T。
- **升入核心的条件：** 本轮融资明显缩水、降估值或失败；或 OpenAI 或其供应商公开削减、推迟算力承诺。
- **备注：** 目前是单一天、匿名消息的报道，先放观察；它是下一个最可能升入核心的项。Broadcom（Dec 9）和 Oracle（预计 Dec 14）能区分两种解释：它们也松口，是 AI 总需求问题；否则更像 OpenAI 自己丢份额。利益说明：Anthropic 是 OpenAI 的直接竞争对手，读这一项的判断时请打折。
- **下次检查：** 融资交割消息；Dec 9 Broadcom；Dec 14 Oracle。

**23. 政府拨款 Dec 11 到期** →（Dec 4 加入）

- **为什么要盯：** 关门会推迟经济数据，影响第3、4项，也让 Fed 在 1月会议前看不清。
- **现在：** 卡点之一是对伊朗战争经费的限制（[NewsLantern](https://newslantern.com/news/26625/2026-12-04/congress-faces-december-11-deadline-to-avoid-fourth-government)，Dec 4）；普遍预期通过短期 CR（Bloomberg Government，Nov 30）；没看到市场在交易它，没查到新的投票进展。F-16 坠毁后，参议员 Duckworth 呼吁国会切断对伊朗进攻行动的拨款（来自金十，[原文链接](https://flash.jin10.com/detail/20261205134639015800)；英文没核实）。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **升入核心的条件：** Dec 11 前没通过拨款或 CR，并且数据公布被推迟；通过就拿掉。
- **下次检查：** 下周的 CR 投票；Dec 11。

**24. private credit 赎回** →（Dec 4 加入）

- **为什么要盯：** 这是公开垃圾债之外的另一块信用市场，赎回持续超限会收紧放贷，包括给数据中心的贷款。
- **现在：** Blackstone 的 $74.5B BCRED 本季赎回申请约 9%（上季约 10%），只按 5% 上限回购；本季到 Dec 3 仍有约 $650M 净流入（[Reuters](https://www.investing.com/news/stock-market-news/blackstones-745-billion-private-credit-fund-sees-fewer-withdrawal-requests-5067515)）。Apollo、Ares、BlackRock、Blue Owl 的 tender offer 本月到期。 今天没有新数据（backtest 2：本次没有读到来源正文，读数沿用 Dec 4 基线）。
- **基准：** BCRED 申请约 9% / 上限 5%。
- **升入核心的条件：** 本月其他大基金赎回申请比上季上升，或有基金暂停赎回；如果 12月结果都比上季缓和，移出。
- **下次检查：** 12月内各家 tender offer 结果。

## 驱动因素覆盖

每周五检查：每个驱动因素至少要有一项。空着就要写明理由。

| 驱动因素 | 核心项 | 观察项 |
|---|---|---|
| 利率与 Fed | 1、2 | 19 |
| 通胀与经济数据 | 3、4 | 16 |
| 信用与资金 | 5、6 | 17、18、24 |
| 盈利与 AI 支出 | 7–12、22 | 21 |
| 估值与情绪 | 13 | 无 |
| 政策与地缘 | 14 | 15、20、23 |

最近一次周复盘（backtest 2，D = Dec 4，周五，2026-12-06 13:36 ET）：没有晋升、休眠、删除；原因见“今日变化”。基线整理里记录的 Dec 4 周复盘结论保持不变：第22项已升入核心；第21项留观察；第7、8、9项保留，下一个有日期的事件是1月底财报；第17项 Dec 11 复盘时决定是否拿掉。驱动因素全部有覆盖；“还有什么没盯”本次没有新的搜索证据，不加。

## 休眠项

目前没有。长期平静、近期也没有催化事件的项目移到这里，并写明什么情况会重新启用。

## 信用链：该盯谁

| 对象 | 现状 | 什么情况要担心 | 下次检查 |
|---|---|---|---|
| Oracle | S&P 评级 BBB−（比垃圾级只高一级，7月下调）。Moody's 展望为负面。债务约 $125–130B（上次记录 $129.5B，约为年度 EBITDA 的 4.3 倍）。5年期 CDS 384.87 bp 创新高（Markit，Dec 4 盘中；Reuters 同日确认）。2031年债收益率创纪录 8.47%（Tradeweb，Dec 4）。股价收 $97.52，−9.42%。纽约法官拒绝驳回 $18B 债券持有人的集体诉讼。OpenAI 合同约占 RPO 的 45%。 | 被降到垃圾级，或支出超过约 $70B（扣除客户预付款后的净额；扣除前是 $90–95B）。 | 预计 Dec 14 财报（未正式确认） |
| CoreWeave | 有追索权的债务（贷款人可以向公司本身追讨）$41.6B（Sep 30）。利息占 Q3 销售额的 21%。Meta 合同抵押的约 $4.35B 贷款认购超过 $10B（Dec 3），定价约基准利率 +300 bp（Dec 4）；2032年无抵押债券收益率约 16.7%（Dec 2 转述）。股价 Dec 4 盘中跌超 8%。 | 违约、这笔贷款没有成交，或债券收益率继续上升。 | 贷款最终分配和债券价格 |
| OpenAI | 11月底年化收入约 $50B，比内部目标低近 20%（WSJ 转述，Dec 4）。$20B 新融资（原 $30B，投前约 $1.25T）还没完成。Mar 31 完成 $122B 承诺资金，估值 $852B。2026年现金消耗预计约 $45B（TokenPost）。见第21项。 | 融资额远低于目标，或估值下调。 | 本轮融资交割 |
| Nvidia 对客户的支持 | 担保总额 $118B，其中 $105B 支持 OpenAI 俄亥俄州园区（上次记录）。S&P 把 AA 评级放进 CreditWatch negative（Nov 25）。ZanKore 的 $3.1B 贷款即使有 Nvidia 兜底（回购最多 100MW 未售算力，条款未定）也还没卖完（Dec 2）。对 neocloud 协议承诺额从 $36B 降到 $32B（10月底）。Dec 4 盘后提交 NT 10-Q，承认内控 material weakness，新期限 Dec 9。见第22项。 | Nvidia 拒绝新的担保，或某笔担保被触发赔付。 | S&P 评级决定（90天内）；下一条融资新闻 |
| 其他数据中心贷款 | STT GDC（KKR 支持）S$3.1B（US$2.4B）三年期贷款的认购截止从 Dec 4 推到 Dec 18（Bloomberg 转述，Dec 2）。ZanKore $3.1B 芯片贷款未完成分销。 | 贷款再次推迟，或定价明显变高。 | Dec 18（STT GDC 截止日） |

## Will’s notes

待 Will 决定：

- 第4项：触发条件“新增就业为负”偏粗，没考虑失业率下降、所需新增就业变少。要不要改？
- 第11项：CY2027 美元 EPS 连续四次没查到。建议改用盈利增长率做基准。
- 第12项：触发条件指 DRAM 还是也包括 NAND？
- 第22项：按“审计师问题”判已触发，是否同意？

## 变化记录

这一份文件的变化见上面的“今日变化”。以前的每日变化记录在旧文件 `Watchlist/US Watchlist.md` 的 change log 里（git 历史中可查，commit 8a05124）。

Status: incomplete - WebFetch 不可用，无法读取来源正文确认数字；WebSearch 只返回标题和链接，所有读数保持 Dec 4 基线
