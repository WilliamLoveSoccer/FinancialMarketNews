# Gold Market Report Audit - 2026-12-07

审计时间：2026-12-07 03:15–03:50 ET（S4，Gold，独立上下文；没有沿用写草稿那一轮的上下文）。
审计对象：`Drafts/2026-12-07/Gold/Gold Market Report - Draft.md`（Status: complete）。对照：`Drafts/2026-12-07/Data Snapshot.md`（Status: complete）、`Drafts/2026-12-07/News Summary.md`（Status: complete）、`Weekly Reports/Weekly Report - 2026-W49.md`、repo 里的金十原文 `code/data/jin10/2026-12-04.md`、`2026-12-06.md`、`2026-12-07.md`，以及英文网页搜索。
开市情况：D = 2026-12-07（周一），美股和 GLD 正常交易；上一个交易日是 12-04（周五），周末休市，所以草稿以 12-04 收盘为准是对的，不需要休市处理。

## 结论：修改后通过

没有发现会推翻主情景（本周 🟡 震荡 41%）的错误。三组概率加起来都是 100，±2% 边界和换算都算对了。需要改的有五类：一个时间标错（把北京时间当成 ET）；几个撑着概率的数字只有金十一个来源，没有第二个独立来源；dot plot 的阈值没有写成能打分的利率水平；中国央行储备缺前值和发布时间；周日晚上金价回落的原因写成了事实，其实只是一个假设。real yield（10Y TIPS）没查到，草稿用名义利率顶替了，这一点要尽量补上。

## 好的地方

- **结构完全合规。** 今日速览五段顺序正确，最后有一行数据时间说明；新闻 5 条；四个叙事都有"变了什么、定价在哪、我的看法和什么会证明我错、下一个检验"；本周还剩 5 个交易日，所以本周展望写全版、下周展望写短版，判断正确；全版的六个部分都有。
- **算术全部对。** GLD 周涨幅 334.40→346.91 = +3.74%；±2% 边界 353.85 / 339.97；现货参考 3,869 / 3,718；TNX ±10bp = 4.92% / 5.12%；DXY ±1% = 103.90 / 106.00；Nasdaq −5% = 22,977；GVZ 29.18÷√52 = 4.05%，正态下 ±2% 内约 38%，打八折后约 46%，都复算过。
- **标的和时间标得清楚。** 打分只用 GLD，现货一律标"参考"；DXY 区分了 12-04 收盘 104.95 和周日晚实时 105.04；TNX 写明 13:59 不是收盘时间；周日夜盘标了"金十，初值"。
- **没用技术分析**，事件表的信号都来自数据、利率、美元、资金流和事件结果。
- **和 W49 的分歧讲清楚了。** W49 把"谈判有进展"算熊市信号，草稿说明了为什么不这么算（避险溢价没了，但通胀预期也会下来）。这正是 W49 自己在开头提出的保留意见，草稿的处理更合理。
- **诚实。** W49 的 TIPS 2.89%（同一页上的两个数对不上）没有照抄，而是写了没查到；金十来源、英文没核到的地方都标了。

## 审计发现

### 错误

**E1. FedWatch 92.6% 的时间写成了北京时间。**
- 原文："12 月加息的概率反而从 W49 记的 92.6%（金十引 CME，12-04 22:05）升到 96.6%"。
- 证据：repo 里的金十原文 `code/data/jin10/2026-12-04.md` 这一条标的是 `09:05:39`（ET），时间戳 1796393139 换算成 2026-12-04 09:05:39 ET；链接里的 `20261204220539` 是北京时间（[金十原文](https://flash.jin10.com/detail/20261204220539590800)）。
- 影响：不影响结论，但读者会以为是周五晚上 10 点的读数。而且 09:05 是非农公布后 35 分钟，正好说明"非农弱了，12 月加息概率反而没降"，这一点本身就有信息量。
- 改法：写成"92.6%（CME FedWatch，经金十，12-04 09:05 ET，非农公布后）"。

### 遗漏

**O1. 中国央行 11 月黄金储备：草稿说"日期没确认"，也没给前值，所以这个信号没法判断。**
- 证据：中国央行每月 7 日公布上月储备，10 月数据是 11-07 公布的（[Business Today, 2026-11-07, "China extends gold buying streak despite price decline"](https://www.businesstoday.com.my/2026/11/07/china-extends-gold-buying-streak-despite-price-decline/)）。10 月增持约 25.8 吨（[GKToday 标题](https://www.gktoday.in/china-adds-25-8-tonnes-of-gold-to-reserves-in-october/)，正文没打开）。金十 12-07 日历也列了"待定 中国 11 月外汇储备"。
- 影响：草稿自己的检查点写了"继续买，牛市加 5；停止买，熊市加 5"。S5 在 4:15 ET（北京时间 17:15）开始时，数据很可能已经公布，这一项可能当天就会改变概率。
- 改法：S5 先查央行（PBoC / SAFE 英文页）或 Reuters、Bloomberg 的英文报道，看 11 月数据有没有出。出了就写上数值，并按草稿自己的检查点调整；没出就写"按惯例 12-07 公布，截至 HH:MM ET 未见"，同时把前值写进事件表："10 月 +约 25.8 吨，连续第 N 个月增持（N 以央行或 WGC 数据为准）"。

**O2. 10Y TIPS 收益率没查到，事件表和"定价在哪"都只好用名义 10Y 顶替。**
- 原文："10Y TIPS 收益率：12-04 的值没查到……"；事件表"10Y TIPS 没查到，用名义收益率代替"。
- 证据：Gold Instructions 明确要求"定价在哪"写 real yields（10Y TIPS）。草稿只试了 FRED 和 Trading Economics。美国财政部每天公布 Daily Treasury Par Real Yield Curve Rates，这是官方一手来源，草稿没试。背景值：11-19 的 10 年期 TIPS 拍卖实际收益率 2.903%，是 24 年来最高（[TIPSWatch, 2026-11-19](https://tipswatch.com/2026/11/19/10-year-tips-auction-gets-real-yield-of-2-903-highest-in-24-years/)）。
- 影响：W49 的熊市信号写的是"TIPS 收益率高于 3.00%"，草稿换成了"名义 10Y 高于 5.12%"。名义利率涨，可能是通胀预期在涨（油价、霍尔木兹），这时对黄金未必是利空。用名义利率顶替，会把油价驱动的利率上升也误判成熊市信号。
- 改法：S5 去财政部 real yield curve 页面取 12-04 的 10Y 值（标"Treasury par real yield，12-04"）。取到了，就把事件表这一行换回 TIPS，熊市线沿用 W49 的 3.00%，或者"升 10bp 以上"；取不到，保留名义利率这一行，同时补一句："名义利率上升如果主要来自 break-even（油价），不算熊市信号。"

**O3. BoC 时间和 CPI 时间其实已经有来源。**
- 原文："BoC（……时间没核对）"；"美国 11 月 CPI（W49 记录 8:30 ET，Newsquawk 没给时间）"。
- 证据：W49 的下周事件日历写了"周三 12-09 9:45 BoC 利率决定，BoC 日程确认"，以及"12-10 8:30 CPI，BLS 确认"（[BLS 日程](https://www.bls.gov/schedule/2026/12_sched_list.htm)）。
- 改法：写成"BoC 9:45 ET（BoC 日程，引自 W49）"和"CPI 8:30 ET（BLS 日程）"。

**O4. 连续性：没提 12-04 那份黄金日报对同一个窗口给的概率。**
- 证据：W49 记录，12-04 的黄金日报（9:12 ET）对 12-04→12-11 窗口给的是 牛市 30 / 震荡 45 / 熊市 25。
- 影响：小。不过周报 12-12 打分时会把几份概率放在一起比。
- 改法：在"为什么变"后面加一句："12-04 日报 30/45/25 → W49 30/42/28 → 今天 28/41/31，震荡一路下调，熊市一路上调。"

### 弱点

**W1. 撑着概率的几个数字只有金十一个来源，按规则需要第二个独立来源。**
- 涉及：(a) GLD 持仓 1,034.433 吨（12-04）和 CFTC 投机净多头 92,562 手（12-01）。这两个是"为什么是这些概率"里"支持牛市"的论据，只来自 W49 转引的金十。(b) FedWatch 96.6% / 65.5%（12-06 17:03）。这两个是"风险略偏下"的核心论据之一，只来自金十（新闻摘要）。(c) F-16 友军误击，这是"牛市减 2"的理由，也只有金十。
- 证据：Getting Market Data 的规则说，"If a probability or an alert rests on a figure, check it against a second, independent source"；金十只允许用作发布的共识和前值，以及当天金价、油价的初值。英文核对的结果：(b) 的大方向有独立来源，"Fed rate hike seen next week, with two on tap in 2027"（[Reuters via Kitco, 2026-12-04](https://www.kitco.com/news/off-the-wire/2026-12-04/fed-rate-hike-seen-next-week-two-tap-2027)），以及 Reuters 12-02 调查"Fed to raise interest rates this month and again early next year"（[Kitco off-the-wire, 2026-12-02](https://www.kitco.com/news/off-the-wire/2026-12-02/fed-raise-interest-rates-month-and-again-early-next-year)），但 96.6% 和 65.5% 这两个具体数没有独立核到。(c) 英文搜索只找到 F-16 坠落、飞行员获救的报道（[Air & Space Forces Magazine](https://www.airandspaceforces.com/us-air-force-f-16-downed-near-iran-pilot-rescued-drone-boat/)），没找到"友军误击"的英文确认。
- 影响：(c) 对概率的影响其实不大。不管是不是友军误击，W49 的牛市触发条件"确认被击落**且美方报复**"都没有发生，所以牛市减 2 仍然成立。但"重要新闻"一段把它写成了确认的事实。
- 改法：(a) GLD 持仓用 SPDR 官网的持仓历史（spdrgoldshares.com），CFTC 用 cftc.gov 的 Commitments of Traders（COMEX gold，截至 12-01，12-04 公布）。(b) 用 CME FedWatch 页面或 Investing.com Fed Rate Monitor 的英文页，写上页面更新时间；找不到就写"仅金十（CME 数据），英文核到的是方向：Reuters 12-04 称 2027 年再加两次已定价"。(c) 查 centcom.mil 12-06 的新闻稿；查不到，就写"仅金十，英文未确认"，同时把"牛市减 2"的理由改成"W49 的'击落 + 报复'触发条件周末没有发生"，这样不依赖友军误击这个细节。

**W2. 周日晚上金价回落的原因写成了事实，其实只是一个假设。**
- 原文："随后在亚洲时段又掉回 3,760 以下，原因和上周五早上一样：AI 股和台股、日股的抛售逼着人卖金子换现金"。
- 证据：新闻摘要里，金十 20:47 引用分析师的说法，原因是"美国经济韧性和高通胀强化鹰派预期，AI 资产估值回调的担忧推动资金转向美元避险"，也就是 Fed 预期加美元，不是被迫卖金换现金。另外，同一个夜盘里 KOSPI 21:17 一度涨近 1%，纳指期货 21:15 转涨 0.1%，而 20:15 之后金十没有任何现货报价，所以股市回稳以后金价有没有跟着回来，并不知道。上海金 T+D 周一收涨 1.68%（金十 12-07，这个涨幅包含周五美国时段的涨幅）。另有英文报道说，12-04 那天 AI 方面的担忧推高了美元需求（[Journalarta, 2026-12-04, "Dollar heads for sixth weekly gain as AI jitters lift demand"](https://journalarta.com/en/2026/12/04/dollar-heads-for-sixth-weekly-gain-as-ai-jitters-lift-demand/)）。
- 影响：本周熊市 +3 的理由（2）是"被迫卖盘这条路仍然开着"。如果真正的原因是美元和鹰派预期，那么这个风险已经算在叙事 1 里了，熊市就是重复加分。
- 改法：把原因改成两个假设并列："(a) 亚洲股市抛售带来的被迫卖金；(b) 鹰派预期加上 AI 担忧推高美元（金十 20:47 的分析师说法）"。再写一句怎么区分："如果周一美国时段 DXY 回落而金价没有回来，偏向 (a)；如果 DXY 涨、金价跌，偏向 (b)。"S5 还应该补上周一欧美时段的现货价（Kitco AM 12-07，标初值），因为草稿最后一个现货读数是 12-06 20:15 ET。

**W3. dot plot 阈值写的是"再加几次"，没写成利率水平，打分时会有歧义。**
- 原文："加 25bp，2027 年中位数最多再加一次 / 再加两次 / 三次以上"。
- 证据：SEP 公布的是每年年底的 fed funds 中位数，不是"次数"。D 日 watchlist 记录，目前区间是 3.75–4.00%，草稿自己也写了 12 月加到 4.00–4.25%。
- 改法：在事件表里补上对应的水平："2027 年底中位数 ≤4.375% = 最多再加一次（牛市）；4.625% = 两次（震荡）；≥4.875% = 三次以上（熊市）。"另外加一句：如果 2026 年底中位数本身高于 4.125%，也就是 12 月这次加 50bp，直接算熊市信号。

**W3b. CPI 共识可能偏软。**
- 证据：Continuum Economics 的预览标题是 "Gasoline to slip but core rate to remain firm"（[Continuum, Preview: Due December 10 - U.S. November CPI](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)，正文没打开）。D 日 watchlist 记录，核心 CPI 已经连续三个月 +0.3%（10 月 CPI，11-10 公布）。
- 影响：草稿把 core 0.2% 当作中性的震荡信号，把 ≥0.3% 当作熊市信号。如果有一部分机构预测 0.3%，那 0.3% 就不算多大的意外。
- 改法：共识后面注明"至少一家机构（Continuum）预计 core 偏坚"。如果能打开正文，再写上它的具体预测。熊市信号可以保留 ≥0.3%，但要注明"0.3% 只是延续前三个月，0.4% 才是明确的鹰派意外"。

**W4. "为什么变"第 (3) 点的 −1 是为了凑整。**
- 原文："这两点互相抵消，所以震荡只减 1"。
- 问题："互相抵消"应该是 0。−1 其实是为了让三个数加起来等于 100（−2 + 3 − 1 = 0）。
- 改法：直接写"震荡减 1，是牛市 −2、熊市 +3 之后为了合计 100 的被动调整"，不要再找一个实质理由。

**W5. 重要新闻选得不对。**
- 问题：今日速览的"重要新闻"选的是 F-16 友军误击，而草稿自己的结论是这件事"让一个牛市剧本消失，地缘溢价没有新增"，也就是对价格没有影响。对本周概率影响最大的新闻，按草稿自己的逻辑，是周日夜盘"冲上 3,800 又掉回 3,760 以下"，以及 FedWatch 升到 96.6%、1 月 65.5%。
- 改法：重要新闻换成周日夜盘的反转（同时写上 W2 的两个假设），F-16 降级为新闻解读里的一条。

**W6. 手机阅读。**
- 本周事件表有 5 列，每格都是长句；牛市剧本那一格超过 40 个字。在手机上要左右滑。
- 改法：表格每格压到一句短话，比如"core ≤0.1%"；解释放到表下面的"牛市、震荡、熊市预演"里，那里已经有了。

**W7. 有几个数字没写日期。**
- "Oracle 多只 2031 年到期债券收益率升到 8.55% 附近"没写日期（新闻摘要是 12-06 22:45 的金十文章）。"WTI 83.17 美元/桶（12-06 18:01 开盘）"有日期，可以照这个写。
- 改法：Oracle 这一句补上"（金十文章，12-06 22:45 ET）"。

### 不是问题（检查过）

- 没用 watchlist：D 日的 `Drafts/2026-12-07/watchlist.md` 标题是"美股 Watchlist"，Design 也写了 Gold 清单以后才有。草稿说明了这一点，处理合理。只是这份文件里有现成的交叉核对可以用（10Y 收盘 5.022%，Investing.com 5.013%，两者对得上；当前 fed funds 3.75–4.00%），S5 可以引用来补 W3 的利率水平。
- 下周 PPI 12-15：和 W49（BLS）一致。
- 本周和下周的三组概率各自加起来都是 100。

## 来源核对

| 数据日期 | 指标 | 草稿来源 | 结果 | 依据 |
| --- | --- | --- | --- | --- |
| 12-04 | GLD 收盘 346.91，+1.19% | Sheet 快照 | 匹配 | 快照原样；周涨幅 +3.74% 和 W49 的 334.40 复算一致 |
| 12-04 | 11 月非农 −6,000，失业率 4.0% | FXStreet / W49 | 匹配 | [Fox Business](https://foxbusiness.com/economy/us-jobs-report-november-2026)、[StockAnalysis](https://stockanalysis.com/news/us-jobs-report-november-2026/) 标题 |
| 12-04 | 非农预期 +9 万 | FXStreet | 匹配 | 金十 12-04 09:05 原文"预期的增加 9 万人"；D 日 watchlist 写 Reuters 调查 +9 万 |
| 12-04 | FedWatch 12 月 92.6% | 金十 | 智能体误读（时间） | [金十原文](https://flash.jin10.com/detail/20261204220539590800)：09:05 ET，不是 22:05 |
| 12-06 | FedWatch 96.6%，1 月累计 50bp 65.5% | 金十 | 和金十一致；具体数没有独立核到 | 方向：[Reuters via Kitco 12-04](https://www.kitco.com/news/off-the-wire/2026-12-04/fed-rate-hike-seen-next-week-two-tap-2027) |
| 12-04 | 2027 年再加两次已定价 | Newsquawk / W49 | 匹配 | [Reuters via Kitco 12-04](https://www.kitco.com/news/off-the-wire/2026-12-04/fed-rate-hike-seen-next-week-two-tap-2027) |
| 12-02 | 经济学家一致预期 12 月加 25bp | "Reuters 调查 93 位" | 部分匹配（调查存在，93 这个数没看到） | [Kitco off-the-wire 12-02](https://www.kitco.com/news/off-the-wire/2026-12-02/fed-raise-interest-rates-month-and-again-early-next-year)、[primexbt](https://primexbt.com/news/fed-expected-to-raise-rates-on-december-9-and-again-in-q1-reuters-poll-shows/) |
| 12-04 | 现货约 $3,793.40 | Kitco，经 W49 | 方向匹配（标题写"toward $3,800"），具体数没读到 | [Kitco PM 12-04](https://www.kitco.com/news/article/2026-12-04/gold-climbs-toward-3800-silver-gains-weak-us-jobs-data-lifts-metals-kitco) |
| 12-04 | DXY 收 104.95，日跌、周涨 | Sheet（12-05 快照）/ W49 | 匹配 | [Reuters via Kitco 12-04, "Dollar drops after jobs report but still up for the week"](https://www.kitco.com/news/off-the-wire/2026-12-04/dollar-drops-after-jobs-report-still-week) |
| 12-04 | 10Y 5.022% | Sheet（13:59） | 匹配 | D 日 watchlist：Investing.com 5.013% |
| 12-06 | F-16 友军误击 | 金十 | 未核实（英文只找到坠落和获救） | [Air & Space Forces](https://www.airandspaceforces.com/us-air-force-f-16-downed-near-iran-pilot-rescued-drone-boat/) |
| 10 月 | WGC ETF 流入、欧洲领先 | WGC | 方向匹配，具体数没读到 | [FXStreet 11-08 "ETF gold flows slow in October but remain positive"](https://www.fxstreet.com/analysis/etf-gold-flows-slow-in-october-but-remain-positive-202611082140)、[Livewire "Europe remains in the driver's seat"](https://www.livewiremarkets.com/wires/europe-remains-in-the-driver-s-seat-for-gold-etfs) |
| 10 月 | 中国央行增持（草稿没有前值） | — | 遗漏 | [GKToday：10 月 +25.8 吨](https://www.gktoday.in/china-adds-25-8-tonnes-of-gold-to-reserves-in-october/)；[Business Today 11-07](https://www.businesstoday.com.my/2026/11/07/china-extends-gold-buying-streak-despite-price-decline/) |
| 11-19 | 10Y TIPS（草稿写没查到） | — | 背景值 | [TIPSWatch：拍卖 2.903%](https://tipswatch.com/2026/11/19/10-year-tips-auction-gets-real-yield-of-2-903-highest-in-24-years/) |
| W49 | 本周三情景 30/42/28 | W49 | 匹配 | `Weekly Reports/Weekly Report - 2026-W49.md` 黄金下周展望 |

## 本次没查到的和局限

- **所有网页正文都没打开。** FRED（DFII10、GVZCLS）、BLS、Newsquawk、FXStreet、WGC、Kitco 的网页读取都被权限拦下（无人值守，权限请求没人回应），所以上表的英文核对只来自搜索结果的标题和来源。具体数值（GVZ 29.18、WGC 27 亿美元和 4,275 吨、CPI 共识的细项、RBA 99.6%、BoC 92%、RBNZ 88%、"93 位经济学家"、FXStreet 关于"三次和两次"的说法、Warsh 不提交预测）都**没有核实**。其中 GVZ 是概率基线的起点，S5 应优先核对。
- 没有核到 12-04 的 10Y TIPS、GLD 持仓和 CFTC 的独立数值（见 W1、O2）。
- 中国 11 月储备在本次审计时还没出现在金十文件里（金十 12-07 日历写"待定"）。
- 周日 20:15 ET 之后没有任何现货报价，周一亚洲到欧洲时段的金价走势没查到。
- 没读其他市场的草稿、审计和报告。D 日 watchlist（美股清单）只用来交叉核对利率数字。

Status: complete
