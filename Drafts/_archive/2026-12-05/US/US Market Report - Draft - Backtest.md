# US Market Report - 2026-12-04 - Draft (Backtest)

回测稿：D = 2026-12-04（周五），于 2026-12-06（周日）撰写，只使用 Dec 4 23:00 ET 之前发生的信息；之后的事件（Dec 5 起的伊朗说法、F-16 坠毁后的报道、Huang 的闭门作证记录等）即使出现在 watchlist 里也不用。输入：`Data Snapshot - 2026-12-04`（Status: complete，无 Closed 行）、`News Summary - 2026-12-04 - Backtest`（Status: complete）、`Watchlist/US/2026-12-04-watchlist-Backtest-3.md`（最后一行 Status: complete；读数大多截至 Dec 4 收盘，Dec 5–6 的内容已剔除）。上一份美股最终报告和上一份周报在 D 之前都不存在（`Market Reports/US/` 为空），所以“上周周报给过本周什么概率”这一项没有可对照的东西。

## 今日速览

**一句话总结：** 周五是一天“AI 链的账单”被同时质疑的日子：WSJ 说 OpenAI 的收入比自己定的 Q4 目标低近 20%，再加上 Nvidia 将推迟交季报的传闻，半导体指数跌 6.4%，S&P 500 跌 1.47% 到 7,297.07，Nasdaq 跌 2.37%。同一天，11 月非农 −6,000（预期约 +90,000）本该是大新闻，市场几乎只把它当成让 10 年期收益率回落约 7bp 的背景。收盘后 Nvidia 正式提交延期通知，承认财务报告内部控制有 material weakness，股价盘后再跌约 2.7%。对 S&P 500 来说，这意味着指数里权重最大的几家公司同时背上了“收入能不能撑住支出”和“治理是不是出了问题”两个还没有答案的问题；这两个问题的答案集中在下周三 Dec 9（Nvidia 新的交表期限、Fed 决议、Broadcom 盘后财报），下周五的 CPI 之前风险偏向下行，但抛售集中在 AI 链而不是全市场，所以我给的是震荡为主、熊市次之。

**重要新闻：** WSJ 报道 OpenAI 11 月底年化收入约 $50B，两个月几乎没涨，比公司对该季度的预期低近 20%（见下面的新闻解读）。解读：整条 AI 链（Oracle、CoreWeave、Nvidia、Broadcom）的收入最终都来自模型公司的付款，这条消息直接打到付款的源头。

**市场：** S&P 500 7,297.07（−1.47%，Sheet tradetime 16:45）；Nasdaq 24,186.78（−2.37%）；Dow 50,760.79（−0.77%，TradingKey 单一来源）；费城半导体指数 −6.4% 到 9,362.48（30 只成分股中 29 只下跌，TradingKey 单一来源）；VIX 21.67（+17.39%）；Nvidia 138.81（−7.81%）；Oracle 97.52（−9.42%）；SPLV +0.45%；10 年期收益率约 5.02%（Sheet TNX 50.22，tradetime 13:59）；WTI $83.15（−$1.21）；Brent $91.63（−$1.31）。盘中 10:10 ET 左右，AP 写“多数股票上涨”（Ulta +6.5%、Lennar +3.3%），说明这是集中在大权重 AI 股的下跌，不是全面抛售。

**我的看法：** 这一天的核心不是非农，而是 AI 链的收入和 Nvidia 的治理；前者要看 Dec 9 Broadcom 的口风，后者要看 Nvidia 能不能在 Dec 9 交出 10-Q 而且没有重述。利率和 Fed 这一头反而缓和了一点：12 月加 25bp 几乎确定，但市场对 2027 年继续加息的押注少了约 9bp。我对 OpenAI 这条新闻的解读有利益冲突（Anthropic 是 OpenAI 的直接竞争对手），请打折看。

**展望：** 本周（Nov 27 收盘到 Dec 4 收盘）S&P 500 −0.01%，落在震荡区间。下周（Dec 4 收盘到 Dec 11 收盘）：🟢 牛市 22% / 🟡 震荡 43% / 🔴 熊市 35%，风险偏下。决定日：Dec 7（周一开盘对 Nvidia 盘后下跌的反应）、Dec 9（Nvidia 10-Q 期限、Fed 14:00 ET、Broadcom 盘后）、Dec 10（11 月 CPI）、Dec 11（政府拨款到期）。

数据时间说明：指数、个股、VIX、TNX、DXY、GLD 来自 Data Snapshot（Sheet 于 2026-12-05 14:50 ET 读取，tradetime 均为 Dec 4；tradetime 的时区未确认，不跨行比较）；其余为 Dec 4 新闻（时间见各条）。10 年期收益率的 Dec 4 收盘值有冲突，见“利率与 Fed”一节。

## 今日重要新闻解读

- **OpenAI 收入低于自己的目标（WSJ，约 01:51 ET 见报，经 StockAnalysis 和 AP 转述）**：OpenAI 11 月底年化收入约 $50B，和两个月前差不多，比公司对 Q4 的预期低近 20%；WSJ 说主要因为 GPT-6.2 反响平淡；OpenAI 正在以 $1.25T 估值募集 $20B，尚未完成。AP 说 Nvidia 盘中 −8.2%，CoreWeave −12.2%，Broadcom −8.2%，AMD −9.1%（约 10:10 ET）。解读：这是市场第一次拿到“AI 终端付款方没有按计划增长”的具体数字，所以跌的是整条依赖 OpenAI 付款的链条，而不是某一家公司。（WSJ 原文我没读，转述来源都不是独立原始来源。）
- **Nvidia 推迟 10-Q，并承认内控有 material weakness（Dec 4 收盘后，StockAnalysis 17:48 ET，我读了页面正文）**：收盘后提交 NT 10-Q，新的交表期限是 Dec 9（周三）；原因是董事会从 Nov 8 起对 Jensen Huang 的调查，涉及他和 Megaspeed 前高管、员工的关系以及可能的出口管制问题；公司说高管没有按利益冲突政策申报这些关系，“没有树立适当的高层基调”；Dec 3 公司决定，年报里“内控有效”的结论和 PwC 对内控的审计意见“不应再被依赖”；公司说已公布的财报没有错误，页面没有出现“重述”。股价当天 −7.8%（发生在正式通知之前，当时只有 Semafor 引匿名知情人的报道），盘后再跌约 2.7%（17:44 ET）。解读：这不是“账做错了”，是“管账的制度有漏洞”，性质比重述轻；但 Nvidia 是 S&P 500 里权重最大的公司之一，在 Dec 9 之前这个问题没有答案，指数就要带着这个不确定性过周末。
- **11 月非农 −6,000，但失业率降到 4.0%（BLS，08:30 ET）**：预期约 +90,000；9 月下修到 +3,000，10 月下修到 +144,000，两个月合计少 78,000；时薪 +0.2% 环比，+3.0% 同比；参与率 61.8%。10 年期收益率从非农前 5.07% 降到约 5.00%（AP，约 10:10 ET）。解读：数据本身偏弱，但失业率降了、裁员不多，市场没有把它读成衰退，只把它读成“2027 年可能少加一次息”。
- **Oracle 的信用在变差（Reuters 引 Markit，10:20 ET，来自 watchlist 记录）**：5 年期 CDS 创新高 384.87bp，当天约 +21bp（盘中）；2031 年债收益率 8.47%、2036 年债 8.91%，都是纪录；S&P 评级 BBB−。股价收 97.52（−9.42%）。解读：AI 链的压力已经从股价传到了债券，而且是最先借钱最多的 Oracle。距离 watchlist 的 400bp 触发线只有约 15bp。
- **油价下跌，但原因是避险，不是中东缓和（Newsquawk，15:04 ET）**：WTI 结算 $83.15（−$1.21），Brent $91.63（−$1.31）；Newsquawk 把下跌归因于 AI 相关的避险；Reuters 说美国原油和燃料库存上升也缓和了供应担忧。伊朗革命卫队重申 Hormuz 关闭、称三艘油轮触雷（IRGC 的说法，Reuters 无法独立证实）。解读：油价没有给 Fed 添压力，但 Hormuz 仍是周一开盘前的跳空风险，Brent 离 $100 的触发线还有约 $8。

## 市场分析

标记：🔺 担忧上升，🔻 担忧缓和，➖ 没变（相对前一次检查）。

### 1. 市场基本面 🔺

这是对 Will 的 S&P 500 最重要的一块，分四部分写。

**盈利与指引。** 今天变了什么：当天窗口里只有一份有意义的美国财报：Ulta Beauty（Dec 3 盘后）利润和收入好于预期并上调全年预测，Dec 4 +6.5%（AP，盘中）。Dec 3 盘后 Guidewire、UiPath 指引偏弱，Salesforce 指引低于期望（watchlist 记录，我没单独核实）。窗口里没有找到其他巨头的财报（搜索只找到 Ulta）；Broadcom 的旧搜索结果都是 2025 年的，今天没有 Broadcom 新数据。市场押注什么：分析师对 2027 年的预期还没有被下调——FactSet Nov 20 版给出 CY2027 盈利增长 +16.4%，CY2026 +33.7%，Q4 2026 +28.9%（watchlist 记录）；Dec 4 版 FactSet 没查到（watchlist 已连续几次没查到）。我的判断：盈利预期仍然是整个估值的地基，抛售目前打在“收入能不能兑现”这一头，还没有传到普通公司的盈利预期。我错了，如果：下一版 FactSet 把 CY2027 增长从 +16% 下调超过 3–5%（watchlist 触发线），或者 Dec 9 Broadcom 提到客户推迟订单。下次检验：Dec 9 盘后 Broadcom（营收指引约 $34.8B，其中 AI 芯片约 $21.7B，Motley Fool Dec 2 经 watchlist 转述）。

**AI 支出。** 今天变了什么：没有任何一家大型云公司下调支出。已知的背景是：Amazon、Alphabet、Microsoft、Meta 等在 10–12 月的 capex 指引合计约 $242–270B，高于 7–9 月实际的 $228B（watchlist，10 月底财报）；Alphabet 2026 年指引 $195–205B，Meta $135–145B。2027 年的数字还没公布。新增的是需求端的警告：OpenAI 的算力承诺约 $750B（24/7 Wall St 经 watchlist），而它的年化收入只有约 $50B；Oracle 的 RPO（未完成订单）$664B 里 OpenAI 约占 45%。市场押注什么：Dec 4 的价格说明市场开始给“OpenAI 付不起”定价，但还没有给“云公司削减 capex”定价。我的判断：今天的价格已经比基本面走得更快，真正能区分“AI 总需求问题”还是“OpenAI 个别问题”的，是 Broadcom（Dec 9）和 Oracle（预计 Dec 14，公司未确认）会不会也松口。我错了，如果：四家大云公司里有任何一家在下一次财报前明确说 2027 年增速放缓。下次检验：Dec 9 Broadcom；1 月底到 2 月的云公司财报。

**估值。** 今天变了什么：S&P 500 比 Dec 3 低 1.47%（Dec 3 收盘约 7,405.9，我由 −1.47% 倒推）。forward P/E 约 17 倍（Reuters，Dec 1；FactSet Nov 20 是 17.1），没有 Dec 4 的新读数。按 17 倍算，盈利收益率约 5.9%，比 10 年期 5.02% 只高约 0.9 个百分点（我的算术，不是来源值），也就是说，股票相对债券的缓冲很薄。市场押注什么：Reuters 周前瞻（Dec 3 收盘数据）称 S&P 500 比 Oct 6 的纪录高点低约 5%，11 月曾收在高点下方 10% 以上。我的判断：估值不是便宜到可以无视风险，而且它对利率非常敏感：10 年期在 5% 上方停留得越久，AI 这种远期利润占比高的股票越吃亏。我错了，如果：10 年期回落到 4.90% 以下并稳住，同时盈利预期不下调——那时 17 倍就是真正的缓冲。下次检验：Dec 9 Fed 点阵图和 Dec 10 CPI。

**波动率与情绪。** 今天变了什么：VIX 21.67（+17.39%，Dec 3 收 18.46，来自 watchlist 的 FRED 记录）；SPLV +0.45%、Dow 只跌 0.77%，说明下跌集中在大权重 AI 股，而不是全面恐慌。市场押注什么：VIX 离 30 的触发线还远。我的判断：现在的情绪是“集中的恐慌”，还不是“全面的恐慌”；但 VIX 一天涨 17%，说明期权市场已经开始给 Dec 9 的事件定价。我错了，如果：VIX 收盘高于 30，或者 SPLV 这类防御资产也开始跟着跌。下次检验：每天看 VIX；Dec 9 之后看事件是否释放了波动。

**四部分怎么连：** 盈利和 AI 支出都取决于 OpenAI 这类终端付款方；付款方的问题通过 Oracle 和 CoreWeave 的融资成本传到信用；利率（10 年期 5%）压住估值，让指数没有缓冲来吸收这些消息；这些在 VIX 里合起来表现为一天 +17%。

### 2. AI 链的收入与 Nvidia 治理（新增驱动因素）🔺

今天它压过了其他所有驱动因素，所以单列。

今天变了什么：见上面两条新闻。要补充的是时间顺序：Nvidia −7.81% 的大部分发生在收盘前，当时只有 Semafor 引匿名人士的报道（经 TradingKey 转述，我没读 Semafor 原文）；收盘后才有官方的 NT 10-Q，盘后再跌约 2.7%（约 $135.06，我按 138.81 × 0.973 算的，不是报价）。市场押注什么：Dec 9 交表期限能按时满足，而且不重述。watchlist 第 22 项的触发条件“审计师问题”已经被 PwC 内控意见被撤回依赖触发（watchlist 的判断，等 Will 确认）。我的判断：这里有两件容易混在一起的事——OpenAI 收入是“钱从哪来”的问题，Nvidia 内控是“公司怎么管”的问题，它们互相独立，今天恰好同一天发生，放大了跌幅；真正危险的情形是两者互相印证（例如 Nvidia 的调查里出现和 OpenAI 或其融资相关的新事实）。我错了，如果：Dec 9 Nvidia 按时交表，没有重述，PwC 没有新的意见，那这就只是一个治理事件，市场会很快把它消化。下次检验：Dec 9 的 10-Q；S&P 对 Nvidia AA 评级的 CreditWatch 决定（Nov 25 起 90 天内）。

### 3. 信用与资金 🔺

今天变了什么：Oracle CDS 384.87bp（创纪录，+21bp，盘中，Dec 4 收盘值没查到），债券收益率创纪录（见上）；CoreWeave 盘中跌 11–12%（watchlist 记录，Unusual Whales 9:48 ET 为 −11.2% 到 $48.49，AP 约 10:10 ET 为 −12.2%）；整体 high yield 利差（FRED，Dec 3）3.48%，对比 Nov 27 的 3.68%，没有走阔；Dec 4 的数 FRED 还没发布。市场押注什么：压力是否扩散到整个垃圾债市场；到 Dec 3 为止没有。融资端还在拖：STT GDC（KKR 支持）S$3.1B 贷款的认购截止从 Dec 4 推到 Dec 18，印尼 ZanKore $3.1B 芯片贷款原定 10 月底的分销仍未完成（Bloomberg 经 watchlist，均 Dec 2）；反例是 CoreWeave 以 Meta 合同做抵押的约 $4.35B 贷款认购超过 $10B（Dec 3）。我的判断：信用压力集中在“借钱建数据中心、又依赖 OpenAI”的这一小块，没有扩散；但 Oracle 是这一块的龙头，CDS 到 400bp 或评级到垃圾级都会让“集中”变成“扩散”的风险上升。我错了，如果：Dec 4 或 Dec 7 的 high yield 利差明显走阔（例如超过 3.8%），那说明压力已经出了 AI 圈。下次检验：Oracle CDS 是否过 400bp；FRED 的 Dec 4、Dec 7 利差；Dec 18 STT GDC；Oracle 财报（预计 Dec 14）。

### 4. 利率与 Fed ➖

今天变了什么：Fed 在加息周期里（目标区间 3.75–4.00%），Dec 9 加 25bp 几乎确定。CME FedWatch：25bp 概率 96.9%、50bp 3.1%（Fox Business，08:33 ET 盘中快照）；另一份引用显示 94.6%/5.4%（约 10:00 ET，GazeWire 转述，来自 watchlist）；Reuters 说至少 25bp“已完全定价”。非农之后市场对 2027 年的押注降温：到明年 9 月累计加息约 81.5bp，数据前约 90.5bp（Newsquawk Treasury wrap，Dec 4 20:50 UTC，来自 watchlist，我没读原页）。10 年期：非农前 5.07%，AP 约 10:10 ET 为 5.00%，Sheet TNX 50.22 即 5.022%（tradetime 13:59，时区未确认，可能不是收盘）；另一份来源（Newsquawk Treasury wrap）写结算 5.076%，差约 5bp，而且该页自己的方向前后矛盾（T-note 期货涨、收益率却写上升），我不采用，仍以 Sheet 为准；FRED 的 Dec 4 值 Dec 7 才发布，到时核对。两个读数都在 5.00% 上方，触发判断不变。市场押注什么：Dec 9 加 25bp；2027 年约再加两次，超过两次会被看成鹰派信号（Reuters 周前瞻引 AllianceBernstein）。我的判断：非农转负之后，Fed 暗示一长串加息的空间变小，所以今天这一头的担忧略有缓和，但 10 年期仍在 5% 上方，估值的压力没有解除；我把它标成 ➖ 而不是 🔻，是因为 Dec 9 才是真正的检验。我错了，如果：Dec 9 加 50bp，或点阵图显示 2027 年再加三次以上。下次检验：Dec 9 14:00 ET（FOMC 声明和点阵图，时间按惯例）；Dec 7 的 FRED 10 年期。

### 5. 通胀与经济数据 ➖

今天变了什么：时薪 +0.2% 环比（预期 +0.3%），+3.0% 同比；UMich 12 月初值 55.7（预期 53.0），1 年通胀预期 3.5%，5 年 3.2%（前值各来源不一致，不采用）；ISM 服务业（Dec 3 公布，我读了 ISM 官方页）55.8，前值 54.5，Business Activity 59.4，New Orders 61.9，Employment 48.9（前值 51.4，三个月来第一次收缩），Prices 68.5（前值 73.0）；首次申请失业救济 18.1 万（Dec 3，watchlist）。市场押注什么：Nov CPI（Dec 10）的单一机构预测是整体环比约 0.0%、核心环比约 0.28%（Continuum Economics，Nov 20 发布、Dec 5 修订，页面被截断，来自 watchlist；市场一致预期没查到）。我的判断：就业“不招人也不裁人”，通胀预期在松，服务业价格分项下降，但服务业需求很强；这是“两头都不确定”的组合，不是衰退也不是过热，所以标记不变。我错了，如果：Dec 10 核心 CPI 环比 ≥ 0.4%（Fed 会被迫更鹰），或者 Dec 18 之前的数据显示就业转为持续负增长。下次检验：Dec 10 08:30 ET 的 Nov CPI；Dec 10 首次申请失业救济；Jan 8, 2027 的 12 月就业报告。

### 6. 政策与地缘 ➖

今天变了什么：Brent 结算 $91.63，WTI $83.15，均下跌；Kpler 数据：区域石油流量为战前的 81%，Hormuz 流量为战前的 53%（Dow Jones 经 Morningstar，01:48 ET）；IRGC 重申海峡关闭（Newsquawk，15:04 ET，部分内容来自周四）；巴基斯坦邀请美伊在 Islamabad 谈判（Newsquawk）。OPEC+ 推迟 2027 年产量目标（Dow Jones）。国内政治：政府拨款到 Dec 11 到期，12 个 FY2027 拨款法案 Nov 30 时一个都没成为法律（WJLA，Dec 1，经 watchlist），卡点是对伊朗战争经费的限制；Fed 独立性：Cook 的免职听证定在 Dec 14（Axios，Nov 17）。市场押注什么：没有看到市场在交易拨款和 Cook；油价的下跌是 AI 避险带动的。我的判断：地缘仍是“僵持”，它今天没有加压，但它是周一开盘前唯一不由我们控制的跳空风险；拨款和 Cook 听证都在下周之后或边缘，对下周影响有限。我错了，如果：Brent 持续高于 $100，或者 Dec 11 前没有通过拨款或 CR 并且数据发布被推迟。下次检验：周日晚油价期货开盘；Dec 11 拨款期限；Dec 14 听证。

### 这些驱动因素怎么连起来

利率是分母，AI 链是分子：10 年期在 5% 上方，意味着估值已经没有缓冲，所以分子上的任何坏消息（OpenAI 收入、Nvidia 治理）都会被放大。信用是传导的管道：AI 公司靠借钱建设，所以 Oracle 的 CDS 和债券收益率是“分子的坏消息有没有变成融资问题”的实时读数；今天它在恶化，但整体垃圾债利差（到 Dec 3）还平静。通胀和就业数据决定 Fed 这一头有没有帮手：今天数据偏弱，让“分母”缓和了一点，但被 AI 的新闻盖住。地缘（油价）通过通胀预期进入 Fed 的路径，今天因为 AI 避险而没有起作用，但它仍是尾部风险。

### 结论

- **市场基本面 🔺**：AI 收入和 Nvidia 治理两个新问题没有答案，估值缓冲薄（约 0.9 个百分点）。关注：Dec 9 Broadcom、Nvidia 10-Q、FactSet 2027 年盈利预期。
- **AI 链的收入与 Nvidia 治理（新增）🔺**：官方通知已确认；性质是内控而非重述。关注：Dec 9 期限；S&P CreditWatch；OpenAI $20B 融资能否完成。
- **信用与资金 🔺**：Oracle CDS 384.87bp 创纪录，离 400bp 约 15bp；整体 high yield 利差 3.48%（Dec 3）还平静。关注：Oracle CDS、Dec 4/Dec 7 的利差、Dec 18 STT GDC。
- **利率与 Fed ➖**：Dec 9 加 25bp 已定价，2027 年的押注降了约 9bp；10 年期约 5.02%（Sheet，未经 FRED 确认）。关注：Dec 9 点阵图；Dec 7 FRED。
- **通胀与经济数据 ➖**：非农 −6,000 但失业率 4.0%；ISM 服务业强而价格分项在降；核心 CPI 是下一关。关注：Dec 10 CPI。
- **政策与地缘 ➖**：油价因避险而降，Hormuz 僵持，拨款 Dec 11 到期。检查了 Brent、Hormuz 流量、拨款和 Cook 听证，今天都没有新增压力。关注：周日晚油价开盘；Dec 11。
- watchlist 里的 Fed 独立性、美元/日元（USD/JPY 约 161，日本财务大臣警告会行动，没有实际干预）、private credit 赎回、地区银行（United Fidelity 倒闭后没有第二家）今天都没有读到新的坏消息，不单独成节。

## 市场展望

### 本周展望

Dec 4 是本周最后一个交易日，所以只记结果。从 Nov 27 收盘 7,297.49（ad-hoc-news 的收盘标题，我没读页面正文）到 Dec 4 收盘 7,297.07（Sheet），S&P 500 本周 −0.01%，落在 🟡 震荡区间（−1.5% 到 +1.5%）。注意两端来自不同来源（同一个指数）。D 之前没有上一份周报，所以没有“上周给本周的概率”可以对照。周内走势：周一到周四累计约 +1.5%（Dec 3 收盘约 7,405.9，由 Dec 4 的 −1.47% 倒推），周五一天全部吐回。

### 下周展望

**判断：风险偏向下方，但主情景仍是震荡。** 🟡 震荡 43%（主情景）> 🔴 熊市 35% > 🟢 牛市 22%。

窗口：Dec 4 收盘 7,297.07 → Dec 11 收盘。牛市线 7,406.5（+1.5%），熊市线 7,187.6（−1.5%）。牛市线差不多就是周四收盘，也就是说牛市要把周五的跌幅全部收回再多一点。

| 情景 | 概率 | 到 Dec 11 收盘 | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 牛市 | 22% | 高于 7,406.5 | Nvidia 按时交表且没有新问题，Fed 加 25bp 且点阵图不鹰，Broadcom 口风强，CPI 不热 |
| 🟡 震荡 | **43%（主情景）** | 7,187.6 到 7,406.5 | 事件各自过关但没有一个足够让市场定心，板块之间换手，日内波动大、周度收敛 |
| 🔴 熊市 | 35% | 低于 7,187.6 | Nvidia 再出问题，或 AI 信用扩散，或 Fed/CPI 偏鹰，或 Hormuz 升级 |

**日期和信号（美东时间）：**

| 日期 / 事件 | 🟢 牛市信号 | 🟡 震荡信号 | 🔴 熊市信号 |
| --- | --- | --- | --- |
| Dec 7（周一）开盘：对 Nvidia 盘后 −2.7%（约 $135.06）和周末消息的反应；Dec 7 FRED 发布 Dec 4 的 10 年期 | Nvidia 收复到 Dec 4 收盘 $138.81 以上；10 年期确认 ≤ 5.02% | Nvidia 在 $130–138 之间；FRED 值在 5.02–5.08% | Nvidia 低于 $130（再跌约 6%）且半导体指数再跌超 3%；Brent 逼近 $100 |
| Dec 9（周三）：Nvidia 10-Q 新期限 | 按时交表，没有重述、没有新的审计师问题 | 交表但披露更多内控问题，性质仍是治理 | 没交、重述，或 SEC/DOJ 针对公司立案 |
| Dec 9 14:00：Fed 决议和点阵图（时间按惯例） | 加 25bp，点阵图 2027 年再加 ≤ 2 次 | 加 25bp，约 2 次 | 加 50bp，或点阵图显示再加 3 次以上 |
| Dec 9 盘后：Broadcom | AI 芯片营收高于指引约 $21.7B，下季指引上调，没有客户推迟 | 符合预期，指引持平 | 客户推迟订单，或指引低于预期（期权隐含波动约 ±10%） |
| Dec 10 08:30：11 月 CPI | 核心环比 ≤ 0.2% | 0.3% | ≥ 0.4% |
| Dec 11：政府拨款到期 | 通过 CR | 短期延期仍在谈 | 没通过且数据发布被推迟 |
| 全周：Oracle CDS、high yield 利差 | CDS 回到 370bp 以下，利差 ≤ 3.5% | CDS 在 370–400bp | CDS > 400bp，或利差 > 3.8%，或评级降到垃圾级 |

（以上阈值是我的判断，不是来源值；全部是基本面或事件，不是技术位。Dec 14 的 Cook 听证、Oracle 财报预计 Dec 14、BoJ Dec 17–18 都在窗口之后。）

**情景推演：**

🟢 牛市（22%）：怎么发生：周末没有新的坏消息，周一 Nvidia 的盘后下跌被收回；Dec 9 它按时交表，而且重点是“治理问题，不是账错”；Fed 加 25bp，点阵图承认就业转弱，2027 年最多再加两次；Broadcom 的 AI 营收超过 $21.7B，没有客户推迟；Dec 10 核心 CPI 不超过 0.2%。市场逻辑：周五的抛售集中在大权重 AI 股，Dow 只跌 0.77%、多数股票盘中在涨，说明“空头仓位”已经很重，一旦不确定性出清就是快速修复。谁领涨：半导体（周五 −6.4%）、Nvidia、Broadcom。我的看法：可能，但需要五件事同时顺利，1/5 左右。

🟡 震荡（43%，主情景）：怎么发生：每个事件各自“不坏”，但没有一个让市场安心——Nvidia 交表但披露更多细节，Fed 加 25bp 且点阵图中性，Broadcom 符合预期，CPI 核心 0.3%。市场逻辑：S&P 500 里 AI 权重大，指数一旦在两个方向上被拉扯，一周内更像区间震荡；VIX 在 20 附近。谁领涨或下跌：防御板块和等权重指数相对占优；AI 链内部继续分化。我的看法：这是最可能的单一结局，但它的“可能”建立在“没有大事出错”上，而下周恰恰事件最密。

🔴 熊市（35%）：怎么发生：Dec 9 Nvidia 没交或出现重述；或 Oracle CDS 过 400bp、HY 利差走阔；或 Fed 加 50bp / 点阵图偏鹰；或 CPI 偏热；或 Hormuz 升级让 Brent 逼近 $100。其中任何一件发生，叠加 10 年期 5% 的估值压力，指数跌 1.5% 以上并不难。谁下跌：AI 链（Nvidia、Broadcom、Oracle、CoreWeave），信用敏感的公司。我的看法：不是主情景，但比正常周的熊市概率高得多。

**为什么是这个概率：** 起点：VIX 21.67 对应的周度标准差约 3.0%（21.67 ÷ √52）；如果实际波动低于隐含波动（常见），按 2.4% 算。在正态近似下，一周落在 ±1.5% 以内的概率约 38%–47%，两边各约 26%–31%（我的粗算，没有历史统计来源）。调整：上调下行——下周同时有 Nvidia 10-Q、Fed、Broadcom、CPI 和拨款到期五个事件，尾部更厚；AI 信用在恶化；10 年期在 5% 上方，估值没有缓冲。下调下行——非农 −6,000 降低了 Fed 说硬话的空间；周五的下跌已经很集中，空头仓位重，修复可以很快；多数股票并没有跟着跌。净结果：震荡取区间中部（43%），熊市比牛市高 13 个点。

**改变概率的检查点：** Dec 7 开盘 Nvidia 的反应（先看它能不能回到 $138.81）；Dec 7 FRED 的 10 年期（5.02% 还是 5.08%）；Dec 9 三件事的结果（谁先公布谁就先改变概率）；Oracle CDS 是否过 400bp；Dec 10 核心 CPI。

<details>
<summary>Sources</summary>

英文来源（我自己读过页面正文的标 ★）：

- ★ [ISM Services PMI 报告，November 2026（ISM 官方页，Dec 3 发布，日期为推断）](https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/services/november/?d=20261203)
- ★ [StockAnalysis：Nvidia delays its 10-Q and reports material weaknesses（Dec 4 5:48 PM ET）](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses)
- [BLS/DOL 11 月就业报告（经 News Summary）](https://www.dol.gov/newsroom/economicdata/empsit_12042026.pdf)
- [Fox Business：11 月就业报告和 CME FedWatch（经 News Summary）](https://www.foxbusiness.com/economy/us-jobs-report-november-2026)
- [Reuters via Kitco：美元和加元外汇稿，Dec 4（经 News Summary）](https://www.kitco.com/news/off-the-wire/2026-12-04/dollar-drops-after-jobs-report-still-week)
- [AP via ADN：Nvidia and other AI stocks drag down Wall Street（经 News Summary）](https://www.adn.com/business-economy/2026/12/04/nvidia-other-ai-stocks-drag-down-wall-street-even-as-most-stocks-rise/)
- [TradingKey：Nasdaq falls as Nvidia drops（经 News Summary）](https://www.tradingkey.com/analysis/stocks/us-stocks/262335824-nasdaq-falls-as-nvidia-drops-on-possible-10-q-delay-tradingkey)
- [StockAnalysis：OpenAI trails Q4 revenue targets（转述 WSJ，经 News Summary）](https://stockanalysis.com/news/openai-trails-q4-revenue-targets/)
- [investinglive：UMich 12 月初值（经 News Summary）](https://investinglive.com/news/us-december-umich-prelim-consumer-sentiment-vs-53-0-expected/)
- [Newsquawk：Crude wrap, Dec 4（经 News Summary）](https://www.newsquawk.com/headlines/crude-wrap-wti-f7-settles-usd-121-lower-at-8315bbl)
- [Dow Jones via Morningstar：油价和 Hormuz（经 News Summary）](https://www.morningstar.com/news/dow-jones/20261204932/oil-prices-extend-losses-as-global-supply-concerns-ease)
- [Reuters via KFGO：Oracle 5 年期 CDS 创新高（经 Watchlist）](https://kfgo.com/2026/12/04/oracles-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high/)
- [Newsquawk：Treasury wrap, Dec 4（经 Watchlist，未采用其 10 年期结算值）](https://www.newsquawk.com/headlines/treasury-wrap-t-note-futures-h7-settles-12-ticks-higher-at-105-28)
- [ad-hoc-news：S&P 500 closed Friday at 7,297.49（Nov 27，仅见搜索结果标题）](https://www.ad-hoc-news.de/boerse/news/marktberichte/s-p-500-closed-friday-at-7-297-49-up-1-60/70569120)
- [Broadcom 新闻稿：Dec 9, 2026 发布 FY2026 Q4 业绩（仅见搜索结果标题）](https://finviz.com/news/418980/broadcom-inc-to-announce-fourth-quarter-and-fiscal-year-2026-financial-results-on-wednesday-december-9-2026)
- [FactSet Earnings Insight Nov 20 版（经 Watchlist）](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_112026A.pdf)
- [BLS Employment Situation（经 Watchlist）](https://www.bls.gov/news.release/archives/empsit_12042026.htm)
- Data Snapshot - 2026-12-04（Google Sheet，2026-12-05 14:50 ET 读取）

</details>

## 测试记录

- **WebSearch 调用：** 共 10 次，全部 standard 模式（S&P 500 Nov 27 收盘、ISM 服务业、Dec 4 国债收益率、Nvidia NT 10-Q、forward P/E、下周财报日历、Fed 12 月会议前瞻、Broadcom 财报日、Nov CPI 预览、high yield 利差）。
- **逐页读全文的页面：** 2 个，都通过 web-fetch 子代理，一次一个 URL，URL 都来自我自己的 WebSearch 结果：ISM 官方 Services PMI 页（存档副本，页面本身没有发布日期，Dec 3 是按“每月第三个工作日”规则和 URL 里的 d=20261203 推断）；StockAnalysis 的 Nvidia 10-Q 稿（页面日期 Dec 4 5:48 PM ET，存档取回时间 Dec 6 18:08 UTC）。其他数字来自快照、News Summary（Backtest）和 Watchlist（Backtest-3）里已有的内容，我没有重读那些页面，已在文中标注。
- **没有读：** 其他搜索结果只看到标题，没读正文，也没有拿来作为主要来源。Nov 27 的 S&P 500 收盘 7,297.49 只来自一个搜索结果的网址标题，没读页面；同一搜索中另有两个标题只证明那一周是“一年多来最好的一周”，不能证明点位。
- **没查到：** Dec 4 的 10 年期收盘（Sheet 5.022% 对 Newsquawk 5.076% 的冲突没有解决，FRED Dec 4 要 Dec 7 发布）；2 年期收盘（只有 Kitco 的近似表述“below 4.80%”，没采用）；10 年期 TIPS 收益率；Dec 4 的 high yield 利差（只用 Dec 3 的 3.48%）；Dec 4 的 forward P/E 和 FactSet 版本（搜索结果只有到 Nov 6 的 PDF 和旧年份的）；Nov CPI 的市场一致预期（只有 Continuum 一家的预测，经 watchlist，页面被截断）；Fed 12 月会议前瞻（搜索只返回 2025 年的页面，没有找到 2026 年 12 月的点阵图预期）；Dec 7（下一个交易日）的主要财报（财报周历的搜索结果混有 2025 年，年份无法确认，没有采用）；Dec 4 盘前除 Ulta（Dec 3 盘后）以外的美国巨头财报。
- **失败或异常步骤：** 没有任何抓取被拒绝或要求授权。上面的搜索有几次返回的是过期或错年份的页面（Fed 前瞻、国债收益率、财报周历），我没有使用。
- **污染说明（需要 Will 知道）：** 我在读输入文件时，为了“Continuity”这一条（读最新的周报）打开了 `Weekly Reports/Weekly Report - 2026-12-05.md` 的前 343 行，之后才意识到它写于 D 之后，里面有 Dec 5 的信息和它自己对下周的概率（20 / 45 / 35）。这不在回测指定的输入里。我没有读完它，也没有引用它的任何数字或来源；本稿的数字和来源都来自快照、News Summary（Backtest）、Watchlist（Backtest-3）和我自己的搜索。但我已经看到过那份周报的概率，不能保证我的 22 / 43 / 35 完全没有受它影响；我的推导过程写在“为什么是这个概率”里，供你判断。如果要严格的回测，这一稿的下周概率应当视为可能受污染。
- **Watchlist 的剔除：** Watchlist（Backtest-3）里有 Dec 5–6 才发生或才出现的内容（F-16 坠毁后的报道、伊朗对击落的说法、Huang 作证记录、Trump 周五夜里关于战争的表态等），按 Dec 4 23:00 ET 的窗口剔除，没有写进本稿。来自 Jin10 的条目我也没有使用；没有读 Blind 和 Jin10 文件，没有调用 Jin10 工具，没有使用记忆工具，没有启动 web-fetch 以外的子代理。

Status: complete
