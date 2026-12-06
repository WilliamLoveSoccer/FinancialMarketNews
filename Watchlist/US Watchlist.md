> Snapshot of the US Watchlist tab in the Daily Market Review doc (rev 74, copied 2026-12-06). The doc is the master; this file is a copy and does not update itself.

# 美股 Watchlist（草稿）

这是一份会持续更新的 S&P 500 观察清单，全文只有这一份 master。按“影响美股的驱动因素”分组，每一项写清楚：盯什么、现在到哪了、什么情况算亮灯、下次什么时候查。清单由单独的 scheduled task 在每个交易日晚上更新（从 Dec 4 晚上开始），也可以手动触发，或在任何 chat 里按 Instructions 页的规则直接更新。日报不放快照，Daily Brief 只报告清单自上一份 Brief 以来的变化。更新规则在 Watchlists 下面的 Instructions 页。第一版完成于 2026年12月3日，当晚按驱动因素重组，并把利率和信用两项拆开。

灯色：🟢 平静。🟡 半亮（在变坏，但还没到）。🔴 亮灯。⚪ 还没出现。箭头：↑ 比上次检查更糟，↓ 比上次检查缓和，→ 没变，— 首次记录（还没有可比的上次）。标签 [AI支出] 表示这一项属于 AI 支出类，总灯色规则会用到它。

## 总灯色

**🔴 红灯（Dec 5 周六约 05:30 ET 复核，不变；上次计分是 Dec 4 收盘后约 21:50 ET）。** 核心清单里五项亮灯：第1项 Fed 加息、第2项 10年期收益率、第4项就业、第6项 neocloud 融资、第22项 Nvidia 治理与 10-Q（今晚从观察项升入核心并亮灯）。五项都不是 [AI支出] 类，合计 5 分（早上 4 分），总灯仍是红灯。接近亮灯：第5项 Oracle 信用（CDS 384.87 bp，亮灯线 400；长期债收益率创纪录）、第12项内存价格、第3项通胀（看 Dec 10 CPI）。我的判断：红灯比早上更站得住，因为第22项是有官方文件的事实；但第2项收在 5.022%，只比线高约 2 bp，第4项的阈值仍偏粗，比较硬的是第1、6、22项。下周关键日：Dec 9（Fed、Broadcom、Nvidia 10-Q 延期截止）和 Dec 10（CPI）。Dec 5 复核：周末没有新的收盘数据，五项亮灯、5 分都不变。消息面变差的是第22项（Huang 作证记录、安全许可被撤销）和第14项（Trump 暗示可能恢复对伊朗的大规模打击），但都没有碰到新的亮灯或“更糟”条件；周一开盘先看这两项。

灯色规则：只数核心清单里 🔴 亮灯的项目。每项亮灯算 1 分，带 [AI支出] 标签的项目算 2 分（因为它直接打到市场的主要增长故事）。合计 0–1 分是绿灯，2–3 分是黄灯，4 分以上是红灯。半亮（🟡）的不算，但会标出接近亮灯的项目。灯色是风险温度计，不是预测。对未来一周涨跌的判断（上涨概率 / 下跌概率）在 US 日报里单独写。

## 核心清单

第1–6、13、14 项的亮灯条件是我 Dec 3 晚上新定的草稿，请你看一下。以后要改，会在 change log 里写明旧值、新值和理由。

### 利率与 Fed

**1. Fed 加息路径** 🔴 →

- **为什么重要：** 利率是股票估值的分母。Fed 还在加息，说明高利率会持续更久，估值高的股票最先受影响。
- **现在（Dec 4，盘中）：** 联邦基金利率目标区间 3.75–4.00%。Dec 9 加息 25bp 的概率：CME FedWatch 约 88/100（Investopedia，9:19 ET），Polymarket 约 93/100（8:30 ET）；加 50bp 约 6–13/100。非农转负后市场减少了对 2027年继续加息的押注（Reuters，Dec 4），但 swaps 仍定价 2027年至少再加两次，预期只回落约 8bp（Trading Economics，Dec 4）。数据公布后 1月单次加息的概率没查到；公布前 fed funds futures 约 73/100，Kalshi 63/100（Dec 3 12:30 ET）。Reuters 的券商汇总（Dec 1）：多数预计 2027年至少再加一次。Fed 在静默期。Dec 4 晚补充：CME FedWatch 显示 Dec 9 加 25bp 的概率 94.6%，加 50bp 5.4%（约 10:00 ET，前一天 92.5% / 7.5%；GazeWire 转述）。就业数据后 1月单次加息的概率仍没查到。Dec 5（周六复核）：今天没有新数据（周末休市）。
- **怎样算亮灯：** Fed 正在加息，而且期货还在定价至少再加一次。（半亮：这次加息，但之后不再加。绿：暂停。）现在两条都满足。
- **怎样算更糟 / 缓解：** 更糟：Dec 9 加 50 个基点，或声明和记者会暗示 1月、3月还要加。缓解：Fed 暗示暂停。
- **下次检查：** Dec 9 Fed 决议、点阵图和记者会；Dec 10 CPI。

**2. 10年期美债收益率** 🔴 →

- **为什么重要：** 收益率越高，未来利润折算成今天的价值就越少，估值高的 AI 股受影响最大。
- **现在：** Nov 30 收 4.93%，Dec 1 收 5.06%，Dec 2 收 5.07%（FRED）。Dec 3 约 5.06–5.09%（正式收盘没确认）。Dec 4 就业数据后回落：约 5.04%（Reuters），约 5.02%（Yahoo Finance，约 10:11 ET，盘中）。Dec 4 收盘 5.022%（Google Sheet TNX 50.22；Investing.com 行情 5.013%，两者对得上；FRED 还没更新到 Dec 4）。仍在 5.00% 以上，只高出约 2 bp，和盘中读数差不多。Dec 5 复核：今天没有新数据；FRED DGS10 仍只更新到 Dec 2（5.07%）。
- **怎样算亮灯：** 收盘高于 5.00% 并停留。缓解：回落到 4.90% 以下并稳住。
- **下次检查：** Dec 4 收 5.022%，之后每天看。Dec 9、10 是事件日。

### 通胀与经济数据

**3. 通胀（CPI 和核心 PCE）** 🟡 →

- **为什么重要：** 通胀决定 Fed 加多少、加多久。
- **现在（Dec 4 检查）：** 今天没有新数据（Dec 4 晚复核）。10月 CPI（Nov 10 公布）环比 +0.4%，核心环比 +0.3%，连续三个月 0.3%。补记并更正：10月核心 PCE 环比 +0.3%，同比 3.3%（预期 3.2%，前值 3.1%），整体 PCE 同比 3.8%（Nov 25 公布）；上次写的“8月 3.0%，之后没查到”作废。周边数据略偏缓和：11月时薪环比 +0.2%，低于预期的 +0.3%（Dec 4）；密歇根 12月初值的 1年通胀预期 3.5%（Dec 4），11月终值是 3.7%。ISM 制造业价格分项 70.2，前值 75.2（Dec 1）。Dec 5：今天没有新数据。
- **怎样算亮灯：** 核心 CPI 环比达到 0.4% 或更高，或者 Fed 官员公开把加 50 个基点当成基准情形。现在半亮：核心连续三个月 0.3%。
- **下次检查：** 11月 CPI，Dec 10（Fed 决议后一天）。11月核心 PCE，预计 Dec 23。

**4. 就业与增长** 🔴 →

- **为什么重要：** 就业数据太热，Fed 会加得更多。太冷，加息又会拖累增长。两头都是风险。
- **现在（Dec 4）：** 11月非农 −6,000（Reuters 调查预期 +9万）。9月下修到 +3,000，10月下修到 +14.4万，两个月合计少 7.8万。失业率 4.0%（10月 4.1%），参与率从 61.9% 降到 61.8%。时薪环比 +0.2%，同比 +3.0%（BLS，Dec 4）。首次申请失业救济 18.1万（Dec 3）。ISM 制造业 55.4，就业分项 54.2（Dec 1）；服务业 55.8，就业分项 48.9（Dec 3）。密歇根消费者信心 12月初值 55.7，高于预期的 53.0（Dec 4）。Dec 4 晚：今天没有新数据（以上是早上的数字）。我的判断：灯按规则亮，但这更像“招得少、裁得少”，还不是衰退：Reuters 引用的估计是现在每月新增 0–4万就能稳住失业率。Dec 5：今天没有新数据。
- **怎样算亮灯：** 新增就业超过 15万而且失业率没有上升（Fed 会加得更多），或者新增就业为负（增长恐慌）。现在亮灯：满足“新增就业为负”。我对这条线有保留（它没考虑失业率下降、所需新增就业变少），但不在亮灯当天改阈值；要不要改请 Will 定。
- **下次检查：** 每周四的首次申请失业救济（下一次 Dec 10）；12月就业报告，Jan 8, 2027。

### 信用与资金

**5. Oracle 信用** 🟡 →（接近亮灯）

- **为什么重要：** Oracle 是借钱建 AI 数据中心最多的公司之一，评级只比垃圾级高一级。它出问题，会拖累其他借款人和它的供应商。
- **现在（Dec 4，盘中）：** 5年期 CDS（为它违约买的保险的价格）创新高 384.87 bp，当天约 +21 bp（Markit 数据，ROIC.ai 和 Business Upturn 转述，约 10:16 ET）；Nov 30 是 371 bp，Nov 25 是 356 bp。另一来源（FinExus，9:42 ET）写“创纪录 305 bp”，和上述数字矛盾，我没用。起因是 WSJ 报道 OpenAI 收入低于内部目标；OpenAI 约 $300B 的合同约占 Oracle 未完成订单（RPO，$664B）的 45%（24/7 Wall St）。股价 9:42 ET 约 −5.7%。Dec 4 晚补充：Reuters（10:20 ET，引 Markit）也报 384.87 bp、+21.27 bp，这个数字现在有第二个独立来源；收盘时的 CDS 没查到。债券也在跟：Tradeweb 数据显示 2031年债收益率创纪录 8.47%，2036年债 8.91%，2050年债 8.729%（Reuters，Dec 4）。股价收 $97.52，−9.42%（Google Sheet，Dec 4），三年多来最低。S&P 评级 BBB−。债务约 $125–130B（来源口径不同）。纽约法官本周拒绝驳回 $18B 债券持有人的集体诉讼。Dec 5 复核：今天没有新数据；Dec 4 收盘时的 CDS 仍没查到（英文搜索只见盘中 384.87 bp），灯不变。
- **怎样算亮灯：** CDS 高于 400 bp，或评级被降到垃圾级。现在半亮，但接近亮灯：离 400 bp 只差约 15 bp。一旦过线，总分从 4 变 5。
- **下次检查：** CDS 每天看，来源是新闻转述。Oracle 财报预计 Dec 14（公司没有正式确认）。

**6. neocloud 融资（CoreWeave 等）** 🔴 →

- **为什么重要：** AI 算力靠借钱建。如果连这些公司都借不到钱，项目就会停，Nvidia 的订单也会受影响。
- **现在（Dec 2–4）：** CoreWeave 2032年到期的无抵押债券价格低于 75 美分，收益率约 16.7%（Bloomberg 数字，Startup Fortune Dec 2 转述，报价日没写）。融资在推迟：STT GDC（KKR 支持）S$3.1B 贷款的认购截止从 Dec 4 推到 Dec 18，银行审批更严（Bloomberg，Dec 2）；印尼 ZanKore 的 $3.1B Nvidia 芯片贷款原定 10月底完成分销，至今没完成（Bloomberg，Dec 2）。反面证据：CoreWeave 以 Meta 合同做抵押的约 $4.35B 贷款认购超过 $10B（Dec 3），定价约为基准利率 +300 bp，比之前的指引低 25 bp（TipRanks，Dec 4）。股价 Dec 4 盘中跌超过 8%（来自金十：开盘后约 −9.1%；收盘没查到）。Dec 4 晚：没有新的融资或债券价格数据，灯和判断不变。它有追索权的债务是 $41.6B（Sep 30）。整个垃圾债市场到 Dec 2 仍平静：high yield 利差 3.48%，CCC 级 13.46%（FRED），比 Nov 27 的 3.68% 和 14.09% 更窄。我的判断：贷款人还愿意借给有大客户合同兜底的结构，其他融资在变难；压力集中在 AI 借款人，还没扩散到整个信用市场。Dec 5：FRED 更新到 Dec 3：high yield 利差 3.48%（和 Dec 2 持平），CCC 级 13.50%（Dec 2 是 13.46%），整体信用仍平静；CoreWeave 债券和贷款今天没有新数据，灯不变。
- **怎样算亮灯：** CoreWeave 无抵押债券收益率高于 15%，或者有数据中心融资被推迟、撤回。现在两条都满足。
- **怎样算更糟：** 违约，或连有 Meta 这类大客户支撑的贷款也卖不出去。
- **下次检查：** STT GDC 的 Dec 18 截止日；ZanKore 贷款分销；CoreWeave 贷款最终分配和债券价格；OpenAI 本轮融资。具体对象见下面的信用链表。

### 盈利与 AI 支出

带 [AI支出] 的项目在总灯色里算 2 分，其他项目算 1 分。

**7. 大型科技公司下调或放缓 2027 年 AI 支出（capex）[AI支出]** 🟢 →

- **为什么重要：** AI 芯片和云公司的收入都来自这笔支出。支出一放缓，它们的利润和 S&P 500 最先受影响。
- **现在（Dec 4）：** 今天没有新数据，没查到任何一家下调。上次记录：Amazon、Alphabet、Microsoft、Meta 和 SpaceX 10–12月的 capex 指引合计 $242–270B，高于 7–9月实际花的 $228B（10月28–29日财报）。Alphabet 2026年的指引是 $195–205B，Meta 是 $135–145B。2027年的官方数字还没公布。Dec 5：今天没有新数据。
- **怎样算亮灯：** 四家里任何一家下调 2027 年支出计划，或明确说增速会放缓。
- **下次检查：** 1月底到2月的财报（日期未确认）。

**8. 云业务增速放缓，而 capex 还在上升 [AI支出]** 🟢 →

- **为什么重要：** 只有客户持续购买算力，这些支出才划算。
- **现在（Dec 4）：** 今天没有新数据。上次记录：增速在加快。7–9月 Azure +48%（Microsoft 指引 10–12月为 49–50%），AWS +39%，Google Cloud +103%。已签约但还没交付的订单：AWS $578B，Google Cloud $561B。Dec 5：今天没有新数据。
- **怎样算亮灯：** 10–12月和1–3月两个季度的云增速都比上一季度低，同时 capex 还在增加。
- **下次检查：** 1月底到2月的财报。

**9. Microsoft 的 free cash flow 转负 [AI支出]** 🟢 →

- **为什么重要：** free cash flow 是付完建设费用后剩下的现金。Microsoft 是唯一还能用自己现金撑住这轮建设的大型云公司。
- **现在（Dec 4）：** 今天没有新数据。上次记录：7–9月仍为正的 $18.6B，低于一年前的 $25.7B。同一季度 Alphabet（−$9.1B）、Meta（−$2.1B）和 Amazon 已经是负的。Dec 5：今天没有新数据。
- **怎样算亮灯：** 任何一个季度低于零。
- **下次检查：** Microsoft 1月底的财报。

**10. Nvidia 的客户推迟或取消订单 [AI支出]** 🟢 →

- **为什么重要：** Nvidia 在 AI 产业链的最上游，订单延迟会最先在它这里出现。
- **现在（Dec 4）：** 没查到 Nvidia 或 Broadcom 提到客户推迟或取消订单。但背景在变坏：WSJ 报道 OpenAI 11月底年化收入约 $50B，比内部目标低近 20%（见第21项）；分析师 Ming-Chi Kuo 称 Google 把 2027年 Broadcom 设计的 TPU 8i 从约 500万颗减到约 400万颗（Nov 20；公司是否确认没查到，分析师说法不算亮灯）。Nvidia 股价 Dec 4 10:12 ET 约 −8.1%（$138.43），同时叠加 10-Q 可能延迟（见第22项）。Nvidia CFO Dec 1 说没有数据显示 AI 支出会在 2027–28年见顶（转述，不是逐字稿）。Dec 4 晚：Nvidia 收 $138.81，−7.81%（Google Sheet）；盘后的 10-Q 延期报道里没看到客户推迟或取消订单（见第22项），灯不变。Dec 5：今天没有新数据。
- **怎样算亮灯：** Broadcom 或 Nvidia 提到客户推迟或取消订单。
- **下次检查：** Broadcom，Dec 9 周三收盘后。市场预期营收约 $34.9B，AI 芯片约 $21.7B（MarketBeat，Dec 2）；options 隐含的财报波动约 ±10%（TipRanks，Dec 4）。要听 Google TPU、OpenAI 相关订单和 2027年指引。

**11. 分析师把 S&P 500 的 2027 年盈利预期下调超过 3–5%** 🟢 →（观察）

- **为什么重要：** 股价跟着预期利润走。大范围下调说明 AI 的担忧已经传到普通公司的盈利上。
- **现在（Dec 4）：** Dec 4 版 FactSet Earnings Insight 仍没查到。补查到 Nov 20 版：CY2027 盈利增长 +16.4%（基准 Nov 13 是 +16.2%，没有下调），CY2026 +33.7%，2026年 Q4 +28.9%（FactSet，Nov 20）。补记基准（FactSet，Nov 13）：CY2027 盈利增长预期 +16.2%，CY2026 +33.3%，2026年 Q4 +28.3%。CY2027 的美元 EPS 预期没查到（连续第三次，按规则提请 Daily Brief 告诉 Will；建议改用增长率做基准）。个别公司的警告信号：Salesforce 指引低于期望，Dec 3 盘后 Guidewire、UiPath 指引偏弱。Dec 5 复核：今天没有新数据。FactSet Dec 4 版连续第三次没查到（搜索只见 Nov 20 版），CY2027 美元 EPS 连续第四次没查到；按规则提请 Daily Brief 告诉 Will。
- **怎样算亮灯：** FactSet 的 S&P 500 2027年盈利预期，比我第一次记录的基准值下降超过 3–5%。目前的基准只有增长率（+16.2%，Nov 13）；查到美元 EPS 后补进基准。
- **下次检查：** 下一次运行补查 Dec 4 版 FactSet Earnings Insight，之后每周一次。

**12. 内存芯片价格不再上涨** 🟡 →

- **为什么重要：** 内存涨价说明 AI 服务器仍在大量采购。价格持平或下跌，说明需求在降温。
- **现在（Dec 4 检查，数据是 Nov 19–27）：** Dec 4 晚：今天没有新数据。TrendForce Nov 19 预测：NAND Flash 整体合约价 2027年 Q1 环比下跌 0–5%，2Q27 起所有品类进入下行；2026年 Q4 NAND 涨幅下调到 8–13%（上次清单漏了这条）。主因是中国 CSP 削减 enterprise SSD 订单，超过美国 CSP 的增量。DRAM（Nov 27）：2027年涨幅逐步收窄，下半年可能持平，基准情景 1Q28 开始下跌，悲观情景 4Q27；没有给 1Q27 的百分比。Q4 常规 DRAM 合约价预测 +10–15%（Sep 30）。Dec 5：合约价没有新数据。另据金十，高盛把 Micron 从中性上调到买入，理由包括 AI 服务器需求、DRAM 供应偏紧和长期供应协议，但目标价下调到 $1,100（来自金十，[原文链接](https://xnews.jin10.com/details/236879)；英文没核实，不是合约价，不改灯）。
- **怎样算亮灯：** 2027年 Q1 合约价持平或下跌。说明（Dec 4）：原条件没写是 DRAM 还是 NAND。我按记录基准时用的 DRAM 判断，所以现在是半亮；如果任何一类下跌都算，这项应该亮灯（总分 4→5，总灯仍是红）。请 Will 定。阈值文字没有改。
- **下次检查：** TrendForce 的 2027年 Q1 整体价格预测（含 DRAM），预计 12月下旬。

**22. Nvidia 的治理、内控和 10-Q** 🔴 ↑（Dec 4 晚从观察项升入核心）

- **为什么重要：** Nvidia 是 S&P 500 权重最大的公司之一，也给很多 neocloud 和客户的融资做担保；内控、治理或评级出问题，会同时打到指数和第6项。不带 [AI支出] 标签（它不是支出、云增长、现金流或订单），算 1 分。
- **现在（Dec 4 收盘后）：** Nvidia 盘后提交 NT 10-Q（延期通知），fiscal Q3（截至 Oct 25）的 10-Q 没有按时交，新期限 Dec 9。公司承认财务报告内部控制（ICFR）有 material weakness：高管没有按利益冲突政策申报相关关系，管理层“没有树立适当的高层基调”。Dec 3 公司决定，上一份年报里“内控有效”的结论和 PwC 对内控的审计意见都“不应再被依赖”，4月和7月 10-Q 的披露控制结论也不再成立。公司说这些缺陷没有造成已公布财报的错报（不是重述）（StockAnalysis，Dec 4）。公司还在重新评估部分受管制产品在台湾的出货，并在 Huang 国会作证后复查披露（The National，Dec 4）。股价收 $138.81，−7.81%（Google Sheet），盘后再跌约 2.7%（5:44 PM ET，StockAnalysis）。背景：董事会 Nov 8 启动对 Huang 的独立调查；S&P Nov 25 把 AA 评级放进 CreditWatch negative，90天内决定。Dec 5 补充（Dec 4 盘后到周六早）：众议院公布 Huang 的闭门作证记录，他说“I do not recall”超过 100 次（[MarketWatch 标题](https://www.marketwatch.com/story/jensen-huang-said-i-do-not-recall-more-than-100-times-in-house-testimony-and-other-new-takeaways-3fbb2560)，Dec 4 19:41；金十写 138 次）；记录还显示作证前白宫法律顾问办公室给过他的律师团队“指导”（来自金十，[原文链接](https://flash.jin10.com/detail/20261205101951945800)；英文只在搜索标题里看到，没打开）。能源部长 Wright 证实 Huang 的安全许可已被撤销，但说他仍应领导 Nvidia（[NewsNation](https://www.newsnationnow.com/politics/impeachment-nvidia-scandal-trump-cabinet-member/)，Dec 4，转引自 12-05 周报）。另据金十，NT 10-Q 首次披露公司在调查前销售主管 Jay（Ajay K.）Puri 与 Super Micro 一名前销售负责人的往来（[原文链接](https://flash.jin10.com/detail/20261205094015485800)）；两人的关系 WSJ 在 Nov 27 已报道（[Deccan Chronicle/PTI](https://www.deccanchronicle.com/technology/ex-nvidia-executive-under-scanner-for-alleged-server-sales-to-china-2008498)），但“公司内部调查”这一点英文没核实。我的判断：这些都没碰到“更糟”的硬条件（Dec 9 交不出 10-Q、重述、针对公司的 SEC/DOJ 立案、S&P 降级），但政治和合规风险在加深，箭头保持 ↑；Dec 9 能否交出 10-Q 仍是关键。
- **怎样算亮灯：** 10-Q 过了延期期限仍未交；或出现财报重述、审计师问题、针对 Nvidia 本身的 SEC/DOJ 调查得到确认；或 S&P 实际降级（加入时定的条件，没有改）。现在亮灯：PwC 的内控审计意见被撤回依赖，我按“审计师问题”算。
- **怎样算更糟 / 缓解：** 更糟：Dec 9 仍交不出 10-Q，出现重述，SEC/DOJ 立案针对公司，或 S&P 降级。缓解：Dec 9 前交出 10-Q，而且没有新的问题。
- **我的判断：** 这是有官方文件的事实，不再是匿名报道。它和 OpenAI 消息叠在同一天，日内跌幅分不开，但盘后再跌 2.7% 是它单独的反应。目前的性质是内控和治理问题，不是账做错了；如果 Dec 9 顺利交表，可以考虑转回半亮。
- **下次检查：** Dec 9 的 10-Q 延期截止；S&P 评级决定（Feb 下旬前）；国会后续传唤。

### 估值与情绪

**13. 估值与波动率** 🟢 →

- **为什么重要：** 估值低，说明缓冲更厚。但利率继续上升时，估值还会被压低。波动率（VIX，市场的恐慌指数）飙升说明大家在慌。
- **现在（Dec 4，盘中）：** S&P 500 约 10:11 ET 7,323（−1.1%），Dec 3 收 7,405.98。Nasdaq Composite 约 −2.3%。VIX 约 20.0（+8.5%），Dec 3 收 18.46。收盘（Google Sheet，Dec 4）：S&P 500 7,297.07（−1.47%），Nasdaq 24,186.78（−2.37%），VIX 21.67（+17.39%），离 30 的亮灯线还远。Forward P/E 约 17 倍（Reuters，Dec 1）；FactSet 口径 Nov 20 是 17.1（FactSet Earnings Insight）；Nov 13 记录的 18.3 和 Nov 5 的 17.7、Nov 20 的 17.1 差得多，可能当时记错，待核对（年初 22.0）。两个来源的算法可能不同，不能直接比。11月 S&P 500 −3.1%。我的判断：这是集中在 AI 链的抛售（Dow 基本持平），还不是全面恐慌。Dec 5：今天没有新数据（FRED VIXCLS 更新到 Dec 3：18.46，和之前记录一致）。
- **怎样算亮灯：** VIX 收盘高于 30，或者 forward P/E 跌破 16 而且 2027 年盈利预期在下调。
- **下次检查：** VIX 每天看。FactSet Earnings Insight 每周一次（Dec 4 版运行时没查到）。

### 政策与地缘

**14. 油价与伊朗战争** 🟡 ↑

- **为什么重要：** 油价推高通胀，逼 Fed 加息。
- **现在（Dec 4）：** 美国和伊朗自 2月28日起开战。Dec 3 收盘：Brent $92.94（−2.5%），WTI $84.36。Dec 4 继续跌：Brent $90.56（−2.6%），WTI $82.29（8:40 ET）。更正：上次写的“Dec 3 到 $84.25”不是 Brent，价位对应 WTI。Strait of Hormuz 对油轮的袭击在 11月到 12月初持续；11月海湾出口超过战前的 80%（Vortexa，Reuters 转述）。OPEC+ Nov 29 维持产量不变，2027年产量决定推到 2027年6月。汽油价格同比 +37.4%（10月，未季调）。Dec 4 晚：Brent 结算 $91.63（−1.41%，来自金十），比早上记录的 $90.56 高，但低于前一天。伊朗革命卫队称 Dec 3 夜里三艘油轮在海峡触雷起火，Reuters 无法独立证实（3News 转述）。收盘后一架美军 F-16 在海峡附近坠毁，飞行员获救；《华盛顿邮报》引官员称很可能是被伊朗地对空导弹击落（来自金十，英文来源没核实）。同时巴基斯坦邀请美伊再到伊斯兰堡谈判。我的判断：油价对触雷消息反应很小，市场更看重供给过剩；但击落如果属实是升级信号，下周看 Brent 会不会重新逼近 $100。Dec 5 补充（周末，没有新的油价）：Trump 对鹰派听众说，中期选举失利是对伊朗开战“微不足道的代价”，并暗示可能全面开战，美国可以“finish them off whenever we want”（[NYT 转载](https://politomix.com/nyt/2419136/trump-calls-iran-wars-political-toll-small-price-to-pay/)，Dec 4 22:11）。但 Rubio 说美国“没有参与针对伊朗的大规模作战”，也没有美国报复的报道（[Times of Israel](https://www.timesofisrael.com/us-f-16-crashes-near-strait-of-hormuz-pentagon-said-to-suspect-iran-downed-it-with-missile/)，转引自 12-05 周报）。F-16 原因说法矛盾：伊朗 Mehr 先称是伊朗防空击落，伊朗军方随后改称是美机误击，Mehr 撤回报道（来自金十，[原文链接](https://flash.jin10.com/detail/20261205173933407800)），CENTCOM 说仍在调查。伊朗革命卫队称夜里俘获一艘美国无人艇（Reuters via [Business Recorder](https://www.brecorder.com/news/40452201/irans-revolutionary-guards-navy-says-it-captured-us-unmanned-vessel)，Dec 5）。两个方向的供给信号：沙特阿美把 1月销往亚洲的 Arab Light 官方售价定为较 Oman/Dubai 贴水 $8，至少 2003 年以来最低（来自金十，[原文链接](https://flash.jin10.com/detail/20261205160807447800)）；对冲基金在截至 Dec 1 的一周把 Brent 净多头增加 45,351 手到 175,264 手（ICE 数据，来自金十，[原文链接](https://flash.jin10.com/detail/20261205114002772800)）。我的判断：升级的言辞多了一层（箭头 ↑），但白宫内部口径不一，沙特降价说明市场仍担心卖不出去而不是缺油；周日晚期货开盘才看得到反应，灯仍看 Brent 是否持续高于 $100（Dec 4 结算 $91.63，来自金十）。
- **怎样算亮灯：** Brent 持续高于 $100。缓解：战事缓和，海峡重新开放。
- **下次检查：** Brent 每天看。EIA 周三的原油库存。战事新闻。

## 其他观察项

这些项目在升入核心清单之前，不计入灯色。

**15. 数据中心的监管和法律调查** 🟡 →

- **现在（Dec 4）：** Dec 1 Denton（TX）通过 90 天数据中心暂停令；Orange County（FL）通过 12 个月暂停令（20MW 以上）；Dec 2 Arkansas 提出让数据中心全额承担电费的法案（Strisker Daily Notes，Dec 3）。出口管制开始卡融资：Nov 19 起向印尼等东南亚国家出货先进芯片需要许可，ZanKore 贷款部分卡在这一步（见第6项）。美国司法部对 Nvidia 客户 Megaspeed 的芯片走私刑事调查（11月公开）。超过 500 个城镇有本地禁令（上次记录）。我的判断：“升入核心”的条件字面上已经碰到，但停住的是美国以外的项目，而且贷款停摆已经计在第6项；为避免同一件事算两次，本周不升。Dec 5：今天没有新数据。
- **升入核心的条件：** 出现新规则或限制，导致项目或贷款停摆。

**16. 轻度滞胀（就业转弱，同时物价居高不下）** 🟡 →

- **现在（Dec 4）：** 按写好的条件出现了：11月非农 −6,000，而最新核心通胀环比仍是 0.3%（10月核心 CPI 和核心 PCE）。所以按黄灯处理，第3、4项是亮灯候选（第4项已经亮）。我的判断：只能算半个，因为失业率降到 4.0%，裁员很少。真正的确认要看 Dec 10 的 11月核心 CPI。Dec 5：今天没有新数据。
- **出现的条件：** Dec 4 的就业报告转弱，同时核心通胀仍在 0.3% 以上。出现的话我会按黄灯处理，并把第3、4项一起标成亮灯候选。

**17. 地区银行出问题** ⚪ →（Nov 28 加入）

- **现在（Dec 4，盘中）：** 印第安纳州 United Fidelity Bank（资产 $5.9B，Nov 27 倒闭）之后，没查到第二家倒闭或其他地区银行存款外流。它的大部分资产和存款由 First Citizens 接手；FDIC Q3 数据（倒闭前）显示全行业国内存款环比 +0.9%（Zacks）。Dec 11 周五复盘时如果仍没扩散就拿掉（FDIC 通常周五晚公布倒闭，今天盘中还看不到）。Dec 5 复核：Dec 4 周五晚没查到新的银行倒闭（英文搜索只见 United Fidelity）。
- **升入核心的条件：** 第二家银行倒闭，或其他地区银行开始出现存款外流。如果到 Dec 10 左右没有扩散，就拿掉。

**18. 短期资金市场** 🟡 →

- **现在（Dec 4）：** standing repo facility 的借款在 Nov 27、Nov 30 的 $64.8B 之后延续到 Dec 1–2，Nov 27 到 Dec 2 早上合计约 $101B（作者自己加总，Cardano Capital Substack，Dec 3，二手来源）。SOFR Nov 30 为 4.03%，略高于 facility 利率 4.00%。Dec 3–4 的用量和之后的 SOFR 没查到。分析师认为是月末压力，下一个检验是年底。Dec 5：今天没有新数据。
- **升入核心的条件：** repo 利率连续几天高于 facility 利率，或年底之后借款量继续增加。

**19. Fed 的独立性和白宫的压力** ⚪ →（Dec 3 加入）

- **为什么要盯：** 如果 Fed 在加息周期里受到政治压力，市场会重新定价利率路径，第1、2项会一起动。
- **现在（Dec 4）：** 更正上次写法：Supreme Court 在 Jun 29 以 5–4 裁定 Cook 可以留任，诉讼继续（CBS）。白宫随后启动新的免职程序，听证定在 Dec 14，Cook 的律师说她可能不出席（IBTimes/Yahoo，Nov 17；之后的进展没查到）。另外，Trump 说 Fed 主席 Warsh 打电话向他讲经济数据很强（Reuters 专栏，Dec 3 转述）。下次检查：Dec 14 听证。Dec 5：今天没有新数据。
- **升入核心的条件：** 法院裁决 Cook 被免职，或白宫采取具体行动阻止加息，并且 10年期收益率或美元因此明显波动。

**20. 美元和日元（USD/JPY）** 🟡 →（Dec 3 加入）

- **为什么要盯：** 日本在汇市出手可能打乱用日元借钱的交易。**现在（Dec 4）：** 日元本周跌破 160（USD/JPY 161.17，Dec 2 09:41 UTC，Admirals）。Dec 3 财务大臣片山警告会果断行动，并和 Bessent 通话同意在汇率上密切协调；没查到本周实际干预。DXY Dec 4 早盘 105.28（21个月高点），就业数据后约 104.78。更正：日本在 2022、2024 年和今年 7月底–8月初都干预过。BoJ Dec 17–18 开会。我的判断（推断，不是来源结论）：一旦干预让日元急升，carry trade 被迫平仓，可能拖累全球股票。Dec 5：今天没有新数据，没查到实际干预。
- **升入核心的条件：** 日本实际干预，并且 S&P 500 或 VIX 当天出现明显反应。

**21. AI 终端收入与模型公司融资（OpenAI 等）** 🟡 →（Dec 4 加入）

- **为什么要盯：** 模型公司的收入是整条 AI 链的付款来源（算力费 → Oracle、CoreWeave、Microsoft → 芯片）。
- **现在（Dec 4）：** WSJ 报道（TNW、TokenPost 等转述）：OpenAI 11月底年化收入约 $50B，两个月几乎没涨，比内部 Q4 目标低近 20%；$20B 新融资（原计划 $30B，投前估值约 $1.25T）还没完成；算力承诺约 $750B（24/7 Wall St）。发言人强调广告收入增长。市场当天明显在交易：盘中 Nvidia 约 −8%（叠加 10-Q 消息）、CoreWeave 跌超 8%、Oracle CDS 创新高。Dec 4 晚：收盘 Oracle −9.42%、Nvidia −7.81%（Google Sheet），Oracle 长债收益率创纪录（Reuters）。另据金十，OpenAI 周四给员工的备忘录把“折现营收”定为上市前的核心指标，并承认 Q4 营收目标还没达到（英文来源没查到，不改灯）。升入核心的条件（融资缩水或削减算力承诺）还没出现。Dec 5：今天没有新数据，没查到融资交割或削减算力承诺的消息。
- **基准：** 年化收入约 $50B（11月底）；融资目标 $20B / 投前 $1.25T。
- **亮灯/升入核心的条件：** 本轮融资明显缩水、降估值或失败；或 OpenAI 或其供应商公开削减、推迟算力承诺。
- **我的判断：** 市场已经在交易，但目前是单一天、匿名消息的报道，先放观察；它是下一个最可能升入核心的项（是否算 [AI支出] 请 Will 定）。能区分两种解释的是 Broadcom（Dec 9）和 Oracle（预计 Dec 14）：如果它们也松口，是 AI 总需求问题；否则更像 OpenAI 自己丢份额。利益说明：我由 Anthropic 开发，Anthropic 是 OpenAI 的直接竞争对手，这个判断请打折看。
- **下次检查：** 融资交割消息；Dec 9 Broadcom；Dec 14 Oracle。

**23. 政府拨款 Dec 11 到期** ⚪ →（Dec 4 加入）

- **为什么要盯：** 关门会推迟经济数据，影响第3、4项，也让 Fed 在 1月会议前看不清。
- **现在（Dec 4）：** 卡点之一是对伊朗战争经费的限制（NewsLantern，Dec 4）；普遍预期通过短期 CR（Bloomberg Government，Nov 30）；没看到市场在交易它。Dec 5：没查到新的投票进展。F-16 坠毁后，参议员 Duckworth 呼吁国会切断对伊朗进攻行动的拨款（来自金十，[原文链接](https://flash.jin10.com/detail/20261205134639015800)；英文没核实），伊朗战争经费仍是卡点。
- **升入核心的条件：** Dec 11 前没通过拨款或 CR，并且数据公布被推迟；通过就拿掉。
- **下次检查：** 下周的 CR 投票；Dec 11。

**24. private credit 赎回** 🟡 →（Dec 4 加入）

- **为什么要盯：** 这是公开垃圾债之外的另一块信用市场，赎回持续超限会收紧放贷，包括给数据中心的贷款。
- **现在（Dec 4）：** Blackstone 的 $74.5B BCRED 本季赎回申请约 9%（上季约 10%），只按 5% 上限回购；本季到 Dec 3 仍有约 $650M 净流入（Reuters）。Apollo、Ares、BlackRock、Blue Owl 的 tender offer 本月到期。Dec 5：今天没有新数据。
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

**本周复盘（Dec 4，周五）：** 清单 Dec 3 刚建立，本周没有删除、休眠或晋升。改变看法的项：4、5、6、10、12 和新增的 21、22。当周没有变化的 7、8、9，下一个有日期的事件是 1月底财报，保留。第17项 Dec 11 复盘时决定是否拿掉。清单到 24 项，21、22 和第6、10项相连，但可以单独变化。总灯色我信方向、不太信精度：4 分刚好过红线，第2项只比 5.00% 高几个 bp，第4项靠一条偏粗的阈值；反过来，市场正在交易的 AI 收入主线还没计分，第5项离亮灯只差约 15 bp。驱动因素全部有覆盖。“还有什么没盯”：加了 private credit 和政府拨款；消费者（密歇根信心回升）、住房、US-China 贸易休战（延到 2027年1月10日）、Bitcoin 大跌，本周没看到明显传到 S&P 500、VIX 或信用利差，暂不加。

**本周复盘补充（Dec 4 晚，周五收盘后的正式运行）：** 早上的复盘在开盘前做，看不到收盘和盘后消息，这里补上。晋升一项：第22项 Nvidia 治理、内控和 10-Q 升入核心并亮灯（官方延期通知证实了早上的报道，市场盘后再跌）。第21项 AI 收入仍留在观察项：市场在交易它，但升入核心的条件（融资缩水、削减算力承诺）还没出现。没有删除或休眠；第17项地区银行仍按 Dec 11 决定。驱动因素仍全部有覆盖，第22项归入“盈利与 AI 支出”。总灯：5 分，我信“红”，因为不再只靠第2项那 2 bp。“还有什么没盯”：霍尔木兹的升级（触雷、F-16）放在第14项里看，不另加；Oracle 债券收益率创纪录放在第5项里看。需要 Will 定的事（Daily Brief 请转告）：第11项 CY2027 美元 EPS 连续三次没查到；第12项阈值指 DRAM 还是也算 NAND；第21项算不算 [AI支出]；第22项按“审计师问题”判亮灯是否同意。

## 休眠项

目前没有。长期平静、近期也没有催化事件的项目移到这里，并写明什么情况会重新启用。休眠项不计入灯色，也不删除。

## 信用链：该盯谁

| 对象 | 现状 | 什么情况要担心 | 下次检查 |
|---|---|---|---|
| Oracle | S&P 评级 BBB−（比垃圾级只高一级，7月下调）。Moody's 展望为负面。债务约 $125–130B（上次记录 $129.5B，约为年度 EBITDA 的 4.3 倍）。5年期 CDS 384.87 bp 创新高（Markit，Dec 4 盘中；Reuters 同日确认）。2031年债收益率创纪录 8.47%（Tradeweb，Dec 4）。股价收 $97.52，−9.42%。纽约法官拒绝驳回 $18B 债券持有人的集体诉讼。OpenAI 合同约占 RPO 的 45%。 | 被降到垃圾级，或支出超过约 $70B（扣除客户预付款后的净额；扣除前是 $90–95B）。 | 预计 Dec 14 财报（未正式确认） |
| CoreWeave | 有追索权的债务（贷款人可以向公司本身追讨）$41.6B（Sep 30）。利息占 Q3 销售额的 21%。Meta 合同抵押的约 $4.35B 贷款认购超过 $10B（Dec 3），定价约基准利率 +300 bp（Dec 4）；2032年无抵押债券收益率约 16.7%（Dec 2 转述）。股价 Dec 4 盘中跌超 8%。 | 违约、这笔贷款没有成交，或债券收益率继续上升。 | 贷款最终分配和债券价格 |
| OpenAI | 11月底年化收入约 $50B，比内部目标低近 20%（WSJ 转述，Dec 4）。$20B 新融资（原 $30B，投前约 $1.25T）还没完成。Mar 31 完成 $122B 承诺资金，估值 $852B。2026年现金消耗预计约 $45B（TokenPost）。见第21项。 | 融资额远低于目标，或估值下调。 | 本轮融资交割 |
| Nvidia 对客户的支持 | 担保总额 $118B，其中 $105B 支持 OpenAI 俄亥俄州园区（上次记录）。S&P 把 AA 评级放进 CreditWatch negative（Nov 25）。ZanKore 的 $3.1B 贷款即使有 Nvidia 兜底（回购最多 100MW 未售算力，条款未定）也还没卖完（Dec 2）。对 neocloud 协议承诺额从 $36B 降到 $32B（10月底）。Dec 4 盘后提交 NT 10-Q，承认内控 material weakness，新期限 Dec 9。见第22项。 | Nvidia 拒绝新的担保，或某笔担保被触发赔付。 | S&P 评级决定（90天内）；下一条融资新闻 |
| 其他数据中心贷款 | STT GDC（KKR 支持）S$3.1B（US$2.4B）三年期贷款的认购截止从 Dec 4 推到 Dec 18（Bloomberg 转述，Dec 2）。ZanKore $3.1B 芯片贷款未完成分销。 | 贷款再次推迟，或定价明显变高。 | Dec 18（STT GDC 截止日） |

## 这个页面怎么更新

更新规则（什么时候加、怎么升级、什么时候去掉、总灯规则、change log 的写法等）都在 Watchlists 下面的 Instructions 页里，这里不重复，以免两处不一致。

**Change log**

- Dec 3：第一版草稿，共 13 项。Nov 27 银行倒闭后加入了地区银行。
- Dec 3：写入维护规则（三关准入、试用期、休眠项、周一复盘）。每日任务从 Dec 4 起使用本清单。
- Dec 3（晚）：按驱动因素重组。原第7项（AI 信用）拆成现在的第5、6项，原第8项（利率）拆成第1、2项。新增第3、4、13、14项和观察项 19、20。原“Fed 暂停加息”并入第1项（和它是同一件事）。原第1–6项改为第7–12项。总灯色从 2 项亮灯变成 3 项亮灯，仍是绿灯，因为没有 [AI支出] 项亮灯。Oracle 单独成项后，我把它定为半亮而不是亮灯（CDS 356 bp，亮灯线 400 bp），这是新定的阈值。
- Dec 3（晚，requested by Will）：维护方式改了。清单改由单独的 scheduled task 在每个交易日晚上更新（首次 Dec 4 晚），也可以手动触发；日报只读总灯色和变化，不再碰清单；规则搬到 Watchlists 下的 Instructions 页；周复盘从周一改到周五晚的那次运行（让周一的周报能报告结果）。总灯规则改成加权：[AI支出] 项算 2 分，其他项算 1 分；0–1 分绿，2–3 分黄，4 分以上红。按新规则，现有 3 项亮灯（第1、2、6项）合计 3 分，总灯从“绿灯偏黄”变成 🟡 黄灯。这条规则是我提议的，等 Will 确认。各项灯色没有变化。
- Dec 4，约 10:16 ET 起（scheduled run；盘中运行，当天收盘数据还没出来；含周五复盘）
  - **变严重：** 第4项就业 🟡→🔴 ↑：11月非农 −6,000，按写好的条件亮灯（[BLS](https://www.bls.gov/news.release/archives/empsit_12042026.htm)）；保留意见：失业率降到 4.0%、裁员很少，请 Will 看这条阈值是否太粗。第5项 Oracle CDS 🟡 ↑（接近亮灯）：356（Nov 24）/ 371（Nov 30）→ 384.87 bp 创新高，亮灯线 400（[ROIC.ai](https://www.roic.ai/news/oracles-credit-default-swaps-hit-record-high-as-bondholder-lawsuit-and-ai-spending-weigh-12-04-2026)）。第6项 neocloud 融资 🔴 ↑：STT GDC 贷款截止推到 Dec 18（[FourWeekMBA](https://fourweekmba.com/ai-kkr-backed-stt-gdcs-2-4b-loan-deadline-slips-14-days/)），ZanKore 贷款停摆（[StockAnalysis](https://stockanalysis.com/news/nvidia-backed-zankore-chip-loan-stalls/)）；反向证据是 CoreWeave 的 Meta 贷款超额认购。第12项内存价格 🟡 ↑：TrendForce 预测 NAND 1Q27 下跌 0–5%（[TrendForce](https://www.trendforce.com/presscenter/news/20261119-13314.html)）；请 Will 定阈值指 DRAM 还是包括 NAND。第13项 🟢 ↑：VIX 约 20，S&P 500 盘中约 −1.1%。第15项 🟡 ↑：两个地方暂停令，出口许可卡住一笔贷款（[Strisker](https://writing.strisker.com/data-centers-daily-notes-december-03-2026/)）；为避免和第6项重复计算，不升核心。第16项轻度滞胀 ⚪→🟡 ↑：非农转负且核心通胀环比 0.3%。第20项 🟡 ↑：USD/JPY 破 160，片山发出警告（[FinScans](https://finscans.com/news/2026/12/04/japanese-yen-gains-as-finance-minister-katayama-warns-of)）。
  - **变轻松：** 第1项 🔴 ↓：市场减少了对 2027年继续加息的押注（[Reuters/Investing.com](https://www.investing.com/news/economic-indicators/instant-view-soft-november-jobs-report-complicates-fed-math-5067510)）。第2项 🔴 ↓：10年期盘中约 5.02%（[Trading Economics](https://tradingeconomics.com/united-states/government-bond-yield)）。第14项 🟡 ↓：Brent 约 $90.6（[LB.ua/Reuters](https://en.lb.ua/news/2026/12/04/52758_reuters_oil_prices_extend_losses.html)）。
  - **新增（都在观察项，不计分）：** 第21项 AI 终端收入与模型公司融资：OpenAI 收入低于内部目标，市场当天在交易（[TNW](https://thenextweb.com/news/openai-revenue-target-wsj-ai-stocks-fall)）；今天的 US Macro 报告也建议加。第22项 Nvidia 治理、评级和 10-Q：报道称 10-Q 预计延交（[Investing.com](https://za.investing.com/news/stock-market-news/nvidia-shares-slide-as-semafor-reports-company-expected-to-delay-10q-filing-4611596)），S&P CreditWatch（[StockAnalysis](https://stockanalysis.com/news/nvidia-sp-rating-creditwatch-negative/)）。第23项政府拨款 Dec 11 到期（[Bloomberg Government](https://news.bgov.com/bloomberg-government-news/congress-returns-for-two-week-funding-sprint-shutdown-tracker)）。第24项 private credit 赎回（[Reuters/Investing.com](https://www.investing.com/news/stock-market-news/blackstones-745-billion-private-credit-fund-sees-fewer-withdrawal-requests-5067515)）。
  - **更正与补记（不改灯色规则）：** 最新核心 PCE（10月）同比 3.3%。上次的油价 $84.25 不是 Brent。Cook 案：Supreme Court Jun 29 已裁定她可留任，新的听证在 Dec 14。ISM 制造业 11月 55.4。第11项基准补记：FactSet CY2027 盈利增速 +16.2%（Nov 13）。TrendForce Nov 19 的 NAND 预测上次漏了。日本今年夏天也干预过汇市。STT GDC 的 Dec 18 已确认。没查到：FactSet Dec 4 版、今天收盘数据（下次运行复核第2项、第5项、Nvidia 10-Q）；CY2027 美元 EPS 连续两次没查到。
  - **总灯色：** 🟡 黄灯（3 分）→ 🔴 红灯（4 分：第1、2、4、6项）。
- Dec 4，约 21:50 ET（scheduled run；周五收盘后的正式运行，补充早上的复盘）
  - **变严重：** 第5项 Oracle 信用 🟡 ↑（接近亮灯）：CDS 384.87 bp 由 Reuters 独立确认，2031年债收益率创纪录 8.47%、2036年债 8.91%（Tradeweb）（[Reuters/KFGO](https://kfgo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/)）；股价收 −9.42%（Google Sheet）；离 400 bp 仍差约 15 bp。第13项 🟢 ↑：VIX 收 21.67（+17.39%），S&P 500 收 7,297.07（−1.47%）（Google Sheet），亮灯线是 VIX 30。第14项 🟡 ↓→↑：Brent 结算 $91.63，高于早上的 $90.56（来自金十，[原文链接](https://flash.jin10.com/detail/20261205034736782800)）；伊朗称三艘油轮触雷（[3News/Reuters](https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls)）；收盘后 F-16 在海峡附近坠毁，可能被击落（来自金十，[原文链接](https://flash.jin10.com/detail/20261205075821373800)，英文没核实）。第21项 🟡 —→↑：收盘跌幅扩大；另据金十，OpenAI 内部备忘录承认 Q4 营收目标未达（[原文链接](https://flash.jin10.com/detail/20261205031655230800)，英文没查到，不改灯）。
  - **晋升：** 第22项 Nvidia 治理、内控和 10-Q：观察项 → 核心，🟡 → 🔴 ↑。Nvidia 盘后提交 NT 10-Q，承认 ICFR material weakness，年报的内控结论和 PwC 的内控审计意见“不应再被依赖”，新期限 Dec 9（[StockAnalysis](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/)，[The National](https://www.thenationalnews.com/future/technology/2026/12/04/nvidia-misses-10q-deadline-sec/)）。理由：官方文件证实了早上的报道（第二个数据点），市场也确认（收 −7.81%，盘后再约 −2.7%）。按加入时定的“审计师问题”判亮灯，不算 [AI支出]，计 1 分。Will 可以撤回。
  - **复核（灯不变，箭头改 →）：** 第1项（FedWatch Dec 9 加 25bp 94.6%，[GazeWire](https://gazewire.com/economy/macroeconomics/us-economy-sheds-6-000-jobs-in-november-as-fed-hike-odds-hold)）、第2项（收 5.022%，Google Sheet TNX）、第4、6、12项（今晚没有新数据）。第11项：补查到 FactSet Nov 20 版，CY2027 增长 +16.4%，没有下调（[FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf)）；Dec 4 版没查到；CY2027 美元 EPS 连续第三次没查到，请 Daily Brief 告诉 Will。
  - **总灯色：** 🔴 红灯，4 分 → 5 分（第1、2、4、6、22项）。
  - **来源备注：** Google Sheet 正常（S&P、Nasdaq、VIX、TNX、ORCL、NVDA 都是 Dec 4 tradetime）；FRED 的 Dec 4 10年期和利差还没更新。
- Dec 5，约 05:30 ET（scheduled run；周六早上触发，周末休市，没有新的收盘数据；不是周五，不做周复盘，昨晚的周复盘仍有效）
  - 变严重： 第22项 Nvidia 治理 🔴 ↑（保持 ↑）：Huang 闭门作证记录公布，“I do not recall”超过 100 次（[MarketWatch](https://www.marketwatch.com/story/jensen-huang-said-i-do-not-recall-more-than-100-times-in-house-testimony-and-other-new-takeaways-3fbb2560)）；能源部长证实他的安全许可被撤销（[NewsNation](https://www.newsnationnow.com/politics/impeachment-nvidia-scandal-trump-cabinet-member/)）；另据金十，NT 10-Q 披露公司在调查前销售主管 Puri 与 Super Micro 前高管的往来（[原文链接](https://flash.jin10.com/detail/20261205094015485800)，英文没核实）。没有碰到 Dec 9 交表、重述、SEC/DOJ 立案、降级这些硬条件。第14项油价与伊朗 🟡 ↑（保持 ↑）：Trump 暗示可能全面开战、“finish them off whenever we want”（[NYT 转载](https://politomix.com/nyt/2419136/trump-calls-iran-wars-political-toll-small-price-to-pay/)）；伊朗革命卫队称俘获美国无人艇（[Business Recorder/Reuters](https://www.brecorder.com/news/40452201/irans-revolutionary-guards-navy-says-it-captured-us-unmanned-vessel)）；F-16 原因说法矛盾（来自金十，[原文链接](https://flash.jin10.com/detail/20261205173933407800)）。Brent 没有新报价（Dec 4 结算 $91.63），离 $100 亮灯线还远。
  - 复核（灯不变，箭头改 →）： 第5项 Oracle（↑→→，Dec 4 收盘 CDS 仍没查到）、第13项（↑→→，[FRED VIXCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=VIXCLS&cosd=2026-11-25) Dec 3 为 18.46）；观察项第15、16、20、21项（↑→→）、第23、24项（—→→），都是今天没有新数据。第6项：[FRED](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2) high yield 利差 Dec 3 为 3.48%（持平），CCC 13.50%（[FRED](https://fred.stlouisfed.org/series/BAMLH0A3HYC)），灯仍 🔴。第17项：Dec 4 周五晚没查到新的银行倒闭。第1–4、7–10、12、18、19项今天没有新数据（第12项补记高盛上调 Micron，来自金十，不改灯）。
  - 需要 Will 知道（Daily Brief 请转告）： 第11项 FactSet Dec 4 版连续第三次没查到，CY2027 美元 EPS 连续第四次没查到。
  - 新增：无。考虑过：加密货币大跌（周报已判断没传到 S&P 500，不加）；超大规模公司发债推宽 AA 利差（报告没给日期和数字，过不了“可查”这一关，不加）；伊朗新动态并入第14项，Huang 的消息并入第22项。
  - 总灯色： 🔴 红灯，5 分，不变（第1、2、4、6、22项）。
  - 来源备注： FRED DGS10、DFII10 只到 Dec 2，HY、CCC、VIX 到 Dec 3；Google Sheet 周末不会更新，本次没读；MarketWatch 和 NBC 页面工具打不开，只用了标题。

## 草稿备注（定稿后删除）

上次没能确认的几项，现在的状态（Dec 4）：Oracle CDS 371 bp（Nov 30）和 STT GDC 的 Dec 18 截止日已在英文来源里查到。OpenAI 本轮 $20B 目标现在有 WSJ 转述。CoreWeave 1,314 bp 仍没查到。Oracle capex 上限仍用 8月报道的 $70B 净额口径。

Dec 4 仍没查到：Dec 3 的 10年期正式收盘、就业数据后 1月加息的单次概率、FactSet Dec 4 版和 CY2027 美元 EPS、Dec 3–4 的 repo 用量。Fed 加息概率各来源不同，所以写成区间。

- Sources（Dec 3, 2026 打开过的页面）
  - [FourWeekMBA: Q4 capex guides of Big Tech and SpaceX](https://fourweekmba.com/ai-big-tech-and-spacex-guide-q4-capex-up-to-270b-above-q3/)
  - [FourWeekMBA: Microsoft Azure +48%, free cash flow $18.6B](https://fourweekmba.com/ai-microsoft-azure-grows-48-as-free-cash-flow-falls-to-18-6b/)
  - [Tech Insider: Alphabet, Meta and Amazon free cash flow](https://tech-insider.org/?p=48258)
  - [TelecomTV: Q3 cloud growth, AWS, Azure, Google Cloud](https://www.telecomtv.com/content/digital-platforms-services/ai-drives-cloud-services-sector-growth-to-55-in-q3-56566/amp/)
  - [CIO Dive: AWS growth and $578B backlog](https://www.ciodive.com/news/jassy-sees-aws-hitting-1t-revenue/873369/)
  - [NextMSC: cloud backlogs, Google Cloud $561B](https://www.nextmsc.com/news/microsoft-amazon-google-cloud-backlogs-each-top-half-a-trillion-dollars)
  - [FourWeekMBA: Nvidia CFO at UBS, Dec 1](https://fourweekmba.com/ai-nvidia-cfo-demand-beats-supply-on-top-of-75-planned-growth/)
  - [CFO Dive: Nvidia fiscal 2028 outlook](https://www.cfodive.com/news/nvidia-cfo-predicts-70-percent-revenue-jump-fiscal-2028-ai/828989/)
  - [Nasdaq: Broadcom report on Dec 9, AI revenue guide](https://www.nasdaq.com/articles/1-thing-ill-be-watching-when-broadcom-reports-dec-9)
  - [FactSet Earnings Insight, Nov 13](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_111326.pdf)
  - [TrendForce: 4Q26 memory price forecast, Sep 30](https://www.trendforce.com/presscenter/news/20260930-13258.html)
  - [TrendForce: DRAM price risk in 2028, Nov 27](https://trendforce.com/presscenter/news/20261127-13327.html)
  - [FourWeekMBA: Oracle CDS 356 bp, CoreWeave over 1,200 bp](https://fourweekmba.com/ai-oracle-default-insurance-jumps-7-to-356-basis-points/)
  - [Zacks: Oracle rating cut to BBB−](https://www.zacks.com/stock/news/2957408/)
  - [Euronext: Oracle debt and ratings](https://live.euronext.com/en/financial-news/analysis-oracle-corp-goes-high-stakes-ratings-gamble-ai-strategy)
  - [The Motley Fool: Oracle net and gross capex](https://www.fool.com/investing/2026/08/03/microsoft-and-amazon-won-the-ai-spending-week/)
  - [FourWeekMBA: CoreWeave interest costs and bond vs loan yield](https://fourweekmba.com/ai-coreweave-credit-tightened-as-interest-hits-21-of-sales/)
  - [TIKR: CoreWeave Meta-backed loan vs 18% bonds](https://www.tikr.com/blog/coreweave-can-borrow-at-about-7-against-metas-contract-its-unsecured-bonds-yield-nearly-18)
  - [FourWeekMBA: CoreWeave recourse debt](https://fourweekmba.com/ai-coreweave-plans-4b-investment-grade-loan-bonds-yield-14/)
  - [OpenAI: $122B round, Mar 31](https://openai.com/blog/accelerating-the-next-phase-ai)
  - [ROIC.ai: OpenAI $15B at $1.25T, CNBC report](https://www.roic.ai/news/openai-raises-15-billion-at-125-trillion-valuation-cnbc-reports-11-12-2026)
  - [Capacity: Nvidia guarantees and neocloud commitments](https://capacityglobal.com/news/nvidia-trims-neocloud-commitments/)
  - [RecordOwl: STT GDC loan talks](https://recordowl.com/news/stt-gdc-3-1-billion-syndicated-loan-talks)
  - [Banking Dive: United Fidelity failure](https://www.bankingdive.com/news/indiana-bank-failure-united-fidelity-first-citizens-fdic/875877/)
  - [247 Wall St: standing repo facility draw](https://247wallst.com/investing/2026/12/01/banks-just-pulled-65-billion-from-the-feds-standing-repo-facility-in-2-days/)
  - [SCMP: Megaspeed criminal probe](https://scmp.com/tech/tech-war/article/3374742/us-details-criminal-probe-nvidia-customer-megaspeed-over-potential-chip-diversion)
  - [The Next Web: local data-center bans](https://thenextweb.com/news/ai-buildout-capital-consent-nvidia-lenders-saudi-backlash)
  - 美股宏观报告，Dec 3（10年期收益率、Fed 概率、首次申请失业救济人数、Salesforce）
  - [XTB: week ahead, Nov 27（Fed 概率、就业预期、Brent、USD/JPY）](https://www.xtb.com/ae-en/market-analysis/news-and-research/three-markets-to-watch-next-week-27-11-2026)
  - [TheStreet: Nov 30 收盘（S&P、VIX、10年期收益率）](https://pro.thestreet.com/market-commentary/stocks-build-on-best-week-since-april-2025-but-still-close-out-the-worst-november-since-2008)
  - [Journal Arta: Dec 1 收盘，10年期 5.054%](https://journalarta.com/en/2026/12/02/nasdaq-leads-wall-street-higher-at-close-as-chip-shares-rally/)
  - [Finviz: Dec 1，VIX 收在 20 以下](https://finviz.com/news/428862/tech-rally-drives-dow-to-6th-straight-win)
  - [stockanalysis: Fed 在 Oct 28 按兵不动，10–2 投票](https://stockanalysis.com/news/fed-holds-rates-steady-oct-2026/)
  - [Fortune: Oct 28 Fed 会议，Cook 和 Hammack 的异议](https://fortune.com/2026/10/28/fed-rates-steady-kevin-warsh-president-governor-laura-ullrich/)
  - [stockanalysis: 10月 CPI](https://stockanalysis.com/news/us-cpi-rises-october-2026/)
  - [PIMCO: 通胀偏黏，12月可能加 50 个基点](https://pimco.com/us/en/insights/inflation-is-sticky-but-this-isnt-2022-all-over-again)
  - [Kalshi: 12月 Fed 决议概率](https://kalshi.com/markets/kxfeddecision/fed-meeting/kxfeddecision-26dec)
  - [FactSet: S&P 500 forward P/E 17.7，三年多来最低](https://insight.factset.com/lowest-forward-12-month-p/e-ratio-for-the-sp-500-in-more-than-3-years)
  - [All India Radio: OPEC+ Nov 29 决定](https://newsonair.gov.in/opec-keeps-oil-production-policy-unchanged-defers-decision-on-2027-targets-to-june/)
  - [Irish Examiner: Brent 接近 $118](https://www.irishexaminer.com/business/companies/arid-41931750.html)
  - [TheStreet Pro: 信用利差（Dec 1）](https://pro.thestreet.com/stock-market-today/credit-is-now-giving-the-rally-a-partial-pass-but-a-gap-remains-in-the-riskiest-bonds)
  - [Daily market summary: Dec 3 收盘、VIX、ISM 服务业](https://vistapglobal.com/stocks-traded-choppy-finish-mixed-as-encryption-fears-rattled-crypto-and-lifted-cybersecurity-daily-market-summary-for-thursday-december-3-2026-amd-amzn-ant-biib-crm-eprx-googl/)
- Sources（Dec 4, 2026 打开过的页面）
  [BLS employment report](https://www.bls.gov/news.release/archives/empsit_12042026.htm) · [Reuters instant view](https://www.investing.com/news/economic-indicators/instant-view-soft-november-jobs-report-complicates-fed-math-5067510) · [AOL: November jobs report](https://www.aol.com/articles/november-jobs-report-says-us-141930000.html) · [Trading Economics: US 10Y](https://tradingeconomics.com/united-states/government-bond-yield) · [PredictionMarketsPicks: Fed odds](https://predictionmarketspicks.com/articles/jobless-claims-challenger-layoffs-fed-january-hike-odds-kalshi-polymarket-futures) · [Yahoo: brokerage factbox](https://finance.yahoo.com/economy/policy/articles/factbox-wall-st-brokerages-expect-122155060.html) · [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) · [FRED HY spread](https://fred.stlouisfed.org/series/BAMLH0A0HYM2) · [FRED CCC spread](https://fred.stlouisfed.org/series/BAMLH0A3HYC) · [Yahoo: OpenAI revenue worries](https://finance.yahoo.com/markets/article/openai-revenue-worries-rattles-ai-trade-chips-and-neocloud-stocks-tumble-132809991.html) · [ROIC.ai: Oracle CDS](https://www.roic.ai/news/oracles-credit-default-swaps-hit-record-high-as-bondholder-lawsuit-and-ai-spending-weigh-12-04-2026) · [Business Upturn: Oracle CDS](https://businessupturn.com/usa/money/us-markets/oracle-credit-default-swaps-hit-fresh-record-concerns-over-ai-debt-pile-intensify) · [FinExus](https://api.finexus.net/api/news/earnings/132886/html) · [FourWeekMBA: STT GDC](https://fourweekmba.com/ai-kkr-backed-stt-gdcs-2-4b-loan-deadline-slips-14-days/) · [StockAnalysis: ZanKore](https://stockanalysis.com/news/nvidia-backed-zankore-chip-loan-stalls/) · [TipRanks: CoreWeave, Oracle](https://www.tipranks.com/news/openais-revenue-warning-hits-coreweave-oracle-and-dell-stocks-heres-why) · [CryptoBriefing: CoreWeave loan](https://cryptobriefing.com/coreweave-cuts-43b-loan-cost-as-orders-top-10b/) · [StartupFortune: CoreWeave loan](https://startupfortune.com/coreweave-speeds-up-43-billion-loan-sale-after-lenders-offer-more-than-8-billion/) · [TrendForce NAND](https://www.trendforce.com/presscenter/news/20261119-13314.html) · [TrendForce DRAM](https://www.trendforce.com/presscenter/news/20261127-13327.html) · [Trading Economics: Brent](https://tradingeconomics.com/commodity/brent-crude-oil) · [LB.ua/Reuters: oil](https://en.lb.ua/news/2026/12/04/52758_reuters_oil_prices_extend_losses.html) · [Strisker: data centers](https://writing.strisker.com/data-centers-daily-notes-december-03-2026/) · [FinScans: yen](https://finscans.com/news/2026/12/04/japanese-yen-gains-as-finance-minister-katayama-warns-of) · [Admirals: USD/JPY](https://admiralmarkets.com/analytics/traders-blog/usd-jpy-intervention-161-fed-boj-december-2026) · [TNW: OpenAI](https://thenextweb.com/news/openai-revenue-target-wsj-ai-stocks-fall) · [TokenPost: OpenAI](https://www.tokenpost.com/news/business/68487) · [24/7 Wall St](https://247wallst.com/investing/2026/12/04/why-nvidia-stock-is-down-today-and-broadcom-oracle-and-amd-are-falling-with-it-after-a-report-that-openais-revenue-stalled-at-50-billion/) · [Investing.com: Nvidia 10-Q](https://za.investing.com/news/stock-market-news/nvidia-shares-slide-as-semafor-reports-company-expected-to-delay-10q-filing-4611596) · [StockAnalysis: S&P CreditWatch](https://stockanalysis.com/news/nvidia-sp-rating-creditwatch-negative/) · [SEC: Nvidia 8-K, CEO transition](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000082/nvidiaannouncesceotransiti.htm) · [SEC: Nvidia Nov 23 release](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000090/nov23pressrelease.htm) · [Fortune: Senate hearing](https://fortune.com/2026/12/03/jensen-huang-senate-hearing-biggest-revelations-nvidia-alice-huang/) · [NewsLantern: funding deadline](https://newslantern.com/news/26625/2026-12-04/congress-faces-december-11-deadline-to-avoid-fourth-government) · [Bloomberg Government: shutdown tracker](https://news.bgov.com/bloomberg-government-news/congress-returns-for-two-week-funding-sprint-shutdown-tracker) · [Reuters/Investing.com: BCRED](https://www.investing.com/news/stock-market-news/blackstones-745-billion-private-credit-fund-sees-fewer-withdrawal-requests-5067515) · [CBS: Cook ruling](https://www.cbsnews.com/news/supreme-court-federal-reserve-lisa-cook-firing/) · [Yahoo: Cook hearing](https://www.yahoo.com/news/politics/articles/unfair-hearing-lisa-cook-threatens-183725355.html) · [InvestingLive: core PCE](https://investinglive.com/news/us-october-pce-core-inflation-m-m-vs-0-3-expected/) · [InvestingLive: UMich](https://investinglive.com/news/us-december-umich-prelim-consumer-sentiment-vs-53-0-expected/) · [UMich survey](https://www.sca.isr.umich.edu/) · [InvestingLive: ISM](https://investinglive.com/news/us-ism-manufacturing-pmi-for-november-55-4-versus-55-0-expected/) · [Cardano Capital: repo](https://cardanocapital.substack.com/p/fed-repo-spike-is-the-101-billion) · [Zacks: regional banks](https://www.tradingview.com/news/zacks:fe2ff5b86094b:0-united-fidelity-s-collapse-puts-regional-bank-s-cre-loans-in-focus/) · [FactSet Earnings Insight Nov 13](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_111326.pdf) · [Yahoo: Broadcom preview](https://finance.yahoo.com/technology/ai/articles/broadcom-earnings-preview-repeat-nvidia-171000371.html) · [TipRanks: Broadcom preview](https://www.tipranks.com/news/broadcom-q4-earnings-preview-heres-what-options-traders-and-analysts-expect-from-avgo-stock) · [The Inference: Google TPU](https://theinference.org/article/google-cuts-1-million-broadcom-designed-tpu-chips-from-2027-plans-survey-says) · [Yahoo: US-China trade truce](https://finance.yahoo.com/economy/policy/articles/us-china-officially-extend-trade-140000886.html)（两个 SEC 链接只在搜索结果里看到标题，没有打开）

  Sources（Dec 4 晚打开过的页面）：[Google Sheet](https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit) · [StockAnalysis: Nvidia 10-Q delay](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses/) · [The National: Nvidia misses 10-Q deadline](https://www.thenationalnews.com/future/technology/2026/12/04/nvidia-misses-10q-deadline-sec/) · [Reuters/KFGO: Oracle CDS and bond yields](https://kfgo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/) · [GazeWire: FedWatch odds](https://gazewire.com/economy/macroeconomics/us-economy-sheds-6-000-jobs-in-november-as-fed-hike-odds-hold) · [FactSet Earnings Insight Nov 20](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf) · [3News: Hormuz tanker mines](https://3news.com/news/world/iran-hormuz-tanker-mines-oil-falls) · 金十（来自金十）：[Brent 结算](https://flash.jin10.com/detail/20261205034736782800)、[F-16 坠毁](https://flash.jin10.com/detail/20261205075821373800)、[OpenAI 备忘录](https://flash.jin10.com/detail/20261205031655230800)、[Nvidia 确认延期](https://flash.jin10.com/detail/20261205061439089800)

  Sources（Dec 5 早）：打开过的页面：[FRED DGS10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2026-11-25) · [FRED HY OAS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2) · [FRED CCC](https://fred.stlouisfed.org/series/BAMLH0A3HYC) · [FRED VIXCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=VIXCLS&cosd=2026-11-25) · [FRED DFII10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFII10&cosd=2026-11-25) · [NYT 转载：Trump on Iran](https://politomix.com/nyt/2419136/trump-calls-iran-wars-political-toll-small-price-to-pay/) · [Deccan Chronicle/PTI：Jay Puri](https://www.deccanchronicle.com/technology/ex-nvidia-executive-under-scanner-for-alleged-server-sales-to-china-2008498)。只看到标题或转引：[MarketWatch：Huang 作证记录](https://www.marketwatch.com/story/jensen-huang-said-i-do-not-recall-more-than-100-times-in-house-testimony-and-other-new-takeaways-3fbb2560)（Will 的 repo 标题）· [NewsNation](https://www.newsnationnow.com/politics/impeachment-nvidia-scandal-trump-cabinet-member/) · [Times of Israel](https://www.timesofisrael.com/us-f-16-crashes-near-strait-of-hormuz-pentagon-said-to-suspect-iran-downed-it-with-missile/) · [Business Recorder](https://www.brecorder.com/news/40452201/irans-revolutionary-guards-navy-says-it-captured-us-unmanned-vessel)（这三条转引自 12-05 周报）· 金十（来自金十）：[Huang 律师获白宫指导](https://flash.jin10.com/detail/20261205101951945800)、[Puri 调查](https://flash.jin10.com/detail/20261205094015485800)、[F-16 撤回](https://flash.jin10.com/detail/20261205173933407800)、[沙特官方售价](https://flash.jin10.com/detail/20261205160807447800)、[Brent 净多头](https://flash.jin10.com/detail/20261205114002772800)、[Duckworth](https://flash.jin10.com/detail/20261205134639015800)、[高盛 Micron](https://xnews.jin10.com/details/236879)
