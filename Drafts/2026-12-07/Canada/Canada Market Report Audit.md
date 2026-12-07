# Canada Market Report Audit - 2026-12-07

**审计说明：** S4 审计，2026-12-07 03:1x–03:4x ET 写成，D = 2026-12-07（周一，TSX 正常交易；报告覆盖到 12-04 周五收盘）。审计对象：`Drafts/2026-12-07/Canada/Canada Market Report - Draft.md`（commit 80cc300，01:20 ET，`Status: complete`）。同时读了 Canada Market Report Instructions、Getting Market Data Instructions、Data Snapshot（`Status: complete`）、News Summary（`Status: complete`）、D 日 watchlist，以及周报 W49 的加股、日历和 PREF 部分。原始来源用英文页面核对；有几个页面（BoC Valet、bankofcanadaodds.com、Trading Economics、Newsweek、RTTNews 收盘稿）这次抓取被拦，没有核对，列在最后。

## 结论：修改后通过

数字基本都对得上（12 项核对里 9 项匹配，没有发现数字错误），结构完整，每个叙事都有结论、证伪条件和下一个检验，概率 20/50/30 和周报一致且说清了为什么不改。要改的是：一处数据解读偏差（Ivey PMI），一处规则误读（watchlist），几处来源不合规（官方数据和收盘价用了金十，其实有英文来源），以及本周窗口里漏掉的美国政府拨款到期（12-11）和 BoC 的数据后定价。这些都不改变主情景，但会影响 🔴 熊市的路标和概率依据。

## 好的地方

- **数字和算术干净。** 牛熊边界 35,902 / 35,016（35,458.83 × 1.0125 / 0.9875，我复算一致）；Nasdaq “收复一半约 +1.2%”（293 点 ÷ 24,186.78 = 1.21%）；PREF 月派年化 6.7%（0.05833 × 12 ÷ 10.38 = 6.74%）；DGS 离停派线 14.9% 都对。基础概率（σ≈2% 时 ±1.25% 内约 47%）正确，并说明是自己的估算。
- **Reuters 调查引用准确**（24/30、15/28、约 40%、14 位里 12 位、10 月 CPI 3.1%、Q3 GDP 2.2% 对 BoC 预测 2.0%、Q2 上修到 4.1%、“市场定价超过三次加息”），逐条和原文一致。
- **诚实标注。** 没查到的写“没查到”（12-04 Valet、OIS 新读数、PREF 基金公司新闻、财报日期），金十来源都标明，TD 预览注明 AI 生成和时间是推断。
- **连续性做得好。** 第一份 Canada 日报，明确以周报 W49 为上一次判断，沿用周报的路标并逐条检查周末消息是否触发，照周报的更正修正了 10Y、BoC 概率时间戳和 RBC。
- **推理链清楚。** “加息已定价、悬念在措辞、市场比经济学家多押一次 → 偏鹰代价大于偏软好处”这条逻辑有证据、有方向、有证伪条件；“12-09 一天四件事”的组合风险写得清楚。
- **日历基本正确。** 加拿大 10 月商品贸易 12-08、建筑许可 12-11、11 月 CPI 和 10 月制造业 12-14、IPPI 12-17、零售 12-18 都和 StatCan 日程一致（周报写“CPI 12-14 未确认”，现在已由 StatCan 确认）。

## 审计发现

### 错误

**1. Ivey PMI 被读成“支持加息”，其实低于预期且大幅回落。**
- 原文：“加拿大数据：11 月就业和 PMI 支持加息……Ivey PMI（季调）55.8，前值 58.3”；解读只谈就业。
- 证据：Newsquawk：“Canadian Ivey PMI s.a (Nov) 55.8 vs. Exp. 58 (Prev. 58.3)”（[Newsquawk](https://www.newsquawk.com/headlines/canadian-ivey-pmi-sa-nov-558-vs-exp-58-prev-583)，12-04）。
- 影响：小。就业的结论站得住，但 PMI 是反向信号，正好对应 Desjardins 说的“Q4 有放缓迹象”（[Desjardins](https://www.desjardins.com/en/savings-investment/economic-studies/canada-boc-interest-rates-inflation-4-december-2026.html)，12-04）。它支持“BoC 措辞不会太鹰”，对熊市路径二（BoC 偏鹰）略有削弱。
- 修改：标题改成“就业强、PMI 弱于预期”；写明 Ivey 55.8，预期 58.0，前值 58.3，来源 Newsquawk；解读加一句“PMI 回落给 BoC 留了说‘看数据’的理由”。

**2. 误读 watchlist 规则。**
- 原文：“`Drafts/2026-12-07/watchlist.md` 是 US 的，按规则不用于加股”，所以草稿没有用任何 watchlist。
- 证据：Canada Market Report Instructions 写的是：输入包括“the watchlist for D (`Drafts/[D]/watchlist.md`; Canada and Gold lists will follow). Use the watchlist as a checklist of what could move the market, and cover its items where they matter for this market.” 也就是说，在 Canada 专用清单出来之前，D 日这份 watchlist 就是要用的清单。
- 影响：中等。因为没有拿它逐项对照，漏掉了第 23 项（美国政府拨款 12-11 到期），见遗漏 1。
- 修改：删掉“按规则不用于加股”。写作说明改成“D 日 watchlist（目前只有美股条目）已逐项对照，对加股有影响的是：第 14 项油价和伊朗、第 23 项政府拨款、信用链（Oracle、软银）……”，并把相关条目放进本周事件表。

**3. 来源不合规：官方数据、收盘价和 Fed 概率用了金十，其实有英文来源（数值都对）。**
- 原文：就业和 Ivey 写“（来自金十，12-04）”；“WTI 12-04 收 83.15……Brent 91.63（来自金十，周报英文来源没单独核对）”；“CME FedWatch 12-06 17:03 ET：加 25bp 概率 96.6%，来自金十”。
- 证据：Getting Market Data Instructions 规定官方数据从官方网站取，金十只能用作发布的共识和前值，以及标为初步值的当日金价、油价。英文来源都有，数值一致：
  - 就业：+23.9K（预期 +20K，前值 −4.7K），失业率 6.4%（预期 6.6%，前值 6.7%），全职 +47.2K，参与率 64.7%（前值 64.8%）（[investingLive](https://investinglive.com/news/canada-employment-change-for-november-23-9k-vs-20k-estimate/)，12-04 08:32 ET；[BNN Bloomberg/CP](https://www.bnnbloomberg.ca/business/economics/2026/12/04/unemployment-falls-to-64-amid-gain-of-24000-jobs-in-november-statcan/)）。
  - 油价：“WTI (F7) settles USD 1.21 lower at 83.15/bbl; Brent (G7) settles USD 1.31 lower at 91.63/bbl”（[Newsquawk](https://www.newsquawk.com/headlines/crude-wrap-wti-f7-settles-usd-121-lower-at-8315bbl)，12-04）。
- 影响：不改结论，但 S5 的来源核对会被判不合规。
- 修改：就业改引 StatCan The Daily（12-04 LFS），没取到就引 investingLive 或 CP，标明“非官方转述”；Ivey 引 Newsquawk；油价结算改引 Newsquawk；FedWatch 改成英文来源（CME FedWatch 页面或英文报道），找不到就保留金十，但要写“金十转述，规则外，仅供参考”。兼职那一项：investingLive 头条是 −23.0K，草稿写 −23,200，按 StatCan 原文定。

### 遗漏

**1. 美国政府拨款 12-11 到期（12-12 起可能关门）没有写。**
- 缺口：本周事件表和熊市剧本都没有。
- 证据：D 日 watchlist 第 23 项：截至 12-1/12-2 两院都没有通过 CR，卡点之一是对伊朗战争经费的限制（[NewsLantern](https://newslantern.com/news/26625/2026-12-04/congress-faces-december-11-deadline-to-avoid-fourth-government)，12-04；[Bloomberg Government](https://news.bgov.com/bloomberg-government-news/senate-democrats-pitch-iran-funding-proposal-shutdown-tracker)，12-02）；周报 W49 的下周日历也列了。
- 影响：中等偏小。事件在窗口最后一天（12-11），普遍预期会通过短期 CR；但如果关门，会推迟美国数据，在本来就紧张的风险偏好上再加一层，属于熊市尾部。
- 修改：在本周事件表加一行“周五 12-11：美国政府拨款到期 | 🟢 CR 通过 | 🟡 CR 通过 | 🔴 关门（12-12 起）”，来源用上面两条。

**2. BoC 的定价只用了就业数据之前的读数，有数据之后的英文来源没有用。**
- 原文：“周报引用的 CORRA futures/OIS 概率：12-09 加到 2.75% 约 90%……（bankofcanadaodds.com，12-04 凌晨 1:44 更新，就业数据之前，本次没有重新读）”。
- 证据：CP 稿（12-04 13:06 EST 更新）：LSEG 数据显示，周五中午 12-09 加息的概率“just over 90 per cent”，money markets 定价 2027 年“at least a pair of additional rate hikes”（[BNN Bloomberg/CP](https://www.bnnbloomberg.ca/business/economics/2026/12/04/unemployment-falls-to-64-amid-gain-of-24000-jobs-in-november-statcan/)）。Reuters 同日：“more than three hikes, including the December one, by end-2027”（[Kitco/Reuters](https://www.kitco.com/news/off-the-wire/2026-12-04/bank-canada-raise-interest-rates-december-9-and-again-next-year)，14:06 ET）。两个来源互相独立，结论一致。
- 影响：BoC 叙事和“加息已定价”的判断有了数据之后的第二来源，结论不变，可信度更高。
- 修改：“价格里是什么”改成“LSEG（12-04 中午，就业数据后，据 CP）：12-09 加息概率略高于 90%；2027 年至少再加两次”，bankofcanadaodds 那一条留作数据前参考。

**3. 本周 TSX 大公司财报没有查。**
- 原文：Sources 里写“本周大型 TSX 公司（如 Dollarama、Couche-Tard、Celestica 等）的财报日期……没查到”。
- 证据：Instructions 要求每天检查六大银行和大型 TSX 公司的财报。Dollarama 去年的 Q3 在 12 月第二周发布（[Dollarama fiscal 2026 Q3 公告](https://www.prnewswire.com/news-releases/dollarama-reports-fiscal-2026-third-quarter-results-302638664.html)，2025-12），所以今年很可能落在本周窗口；我这次也没能确认今年的日期。
- 影响：小到中等（Dollarama 是 consumer staples 的大权重，草稿把 staples 列为熊市里的抗跌板块）。
- 修改：在 newswire.ca 搜“to report third quarter fiscal 2027 results”（Dollarama）和 Empire、Laurentian Bank 的公告，查到就把日期加进事件表；查不到就写“没查到”。

**4. 日历小遗漏。**
- 12-11 除了建筑许可，还有 Q3 National balance sheet（家庭负债），StatCan 日程已确认（[StatCan release schedule](https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm)；[2026 年发布日程 PDF](https://www150.statcan.gc.ca/n1/release-diffusion/2026-eng.pdf)），周报也列了。12-10 还有 Q3 国际投资头寸（影响小）。
- 周报列的 CIBC investor day（12-09，未独立核实）草稿没有提。
- 修改：12-11 那行加上 National balance sheet；CIBC investor day 写进银行叙事的“下一个检验”，注明未核实。

### 弱点

**1. 美国 CPI 的路标和共识太近，共识本身也不一致。**
- 原文：“Trading Economics 预期：整体 y/y 3.7%，核心 y/y 2.9%，月率整体 0.0%、核心 +0.2%”；路标“核心月率 ≤0.2% 牛 / 0.2–0.3% 震荡 / ≥0.3% 熊”。
- 证据：Continuum Economics 预测整体月率持平（未四舍五入 +0.04%），核心月率 0.28%（第三个月 0.3%），整体 y/y 3.9%，核心 y/y 3.0%（[Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)，11-20 发布，12-05 修改）。Trading Economics 页面我这次没能打开，所以 3.7%/2.9% 没法确认，两个 y/y 数和 Continuum 差 0.1–0.2 点。
- 影响：如果核心月率按四舍五入印出 0.3%，就是 Continuum 眼里的“符合预期”，但草稿会判成熊市信号。
- 修改：写出共识的范围（“核心月率 0.2–0.3%，TE 0.2%，Continuum 0.28%”）；熊市信号改成“核心月率 ≥0.4%，或高于共识 0.1 点以上”，牛市信号改成“≤0.1%”。y/y 共识用 BLS 发布前的主流英文汇总（如 Reuters 调查）再确认一次。

**2. 金价路标没写出价位。**
- 原文：“金价从 12-04 收盘跌超 3% → 熊市 +5”，同时周日已经回落到 3,760 以下。
- 修改：直接写价位：现货 ≤ 约 3,680（3,793.40 × 0.97）触发；牛市 ≥ 约 3,869（× 1.02）。周日 20:15 的 3,760（来自金十，初步值）离触发线还有约 2.1%，写一句就能让读者在手机上一眼判断。

**3. PREF 基金公司新闻没有重新检查。**
- 原文：“本次没有重新搜索 Quadravest、Brompton、Mulvihill、Middlefield 的公告……没查到（不等于没有）”。
- 我的快速搜索（12-07 03:3x ET）没有找到 12-05 以后的新公告，但这不算完整检查。只隔了一个周末，风险低，而且草稿诚实写了“没查到”，所以不算错误。
- 修改（可选）：S5 去 Brompton 和 Quadravest 的新闻页各看一眼，有新公告就写一行，没有就写“12-07 查过，无新公告”。

**4. 小格式。** 今日速览的第一段标签写成“一句话总结”，Instructions 的名字是“一段话总结”（内容本身是完整的一段，没问题）。改标签即可。

**（不算问题，说明一下）** 草稿说 Trump 12-04 晚上那几句话“英文来源没查到”，我也没查到当天的英文报道；搜索只找到 2025-05 他说过类似的话（[Yahoo/Reuters](https://www.yahoo.com/news/trump-ahead-carney-meeting-says-153639179.html)，2025-05-06）。草稿保留“来自金十、未核实”的标注是对的，可以加一句“类似说法 2025-05 出现过”，帮读者判断这是老调重弹。“1 月 1 日汽车关税升到 50%（Trump 8 月宣布）”和 Al Jazeera 2026-08-24 的标题一致（[Al Jazeera](https://aljazeera.com/economy/2026/8/24/trump-slams-canada-with-new-50-percent-auto-tariffs-for-2027)）；是否已有行政命令我没有核实。

## 来源核对

| 日期 | 指标 | 草稿来源 | 结果 | 证据 |
| --- | --- | --- | --- | --- |
| 12-04 | S&P/TSX 收盘 35,458.83（−0.04%） | Google Sheet（snapshot） | 匹配 | 12-03 收 35,471.63（[ad-hoc-news](https://www.ad-hoc-news.de/boerse/news/marktberichte/s-p-tsx-composite-rises-to-35-525-on-telecom-strength/70641910)，写的是前收盘）→ 35,458.83 = −0.036%；RTTNews 12-04 16:28 ET 标题“Canadian Stocks Ends Roughly Flat”（正文没打开）；周报 W49 和 Trading Economics 一致 |
| 12-04 | TSX 盘中电信领涨 | BNN（CP） | 匹配 | ad-hoc-news：12:35 ET 35,525.44（+0.15%），“on Telecom Strength” |
| 12-04 | BoC 调查 24/30、15/28、约 40%、12/14 | Reuters via Kitco | 匹配 | [Kitco/Reuters](https://www.kitco.com/news/off-the-wire/2026-12-04/bank-canada-raise-interest-rates-december-9-and-again-next-year)，14:06 ET |
| 12-04 | 10 月 CPI 3.1%；Q3 GDP 2.2% 对 BoC 预测 2.0%；Q2 上修到 4.1% | Reuters via Kitco | 匹配 | 同上（Q2 从 3.3% 上修） |
| 12-04 | 市场定价：12 月加息 + 2027 年再加 | Reuters；bankofcanadaodds（数据前） | 匹配（来源偏旧） | Reuters 同上；[BNN/CP](https://www.bnnbloomberg.ca/business/economics/2026/12/04/unemployment-falls-to-64-amid-gain-of-24000-jobs-in-november-statcan/)：LSEG 中午略高于 90%，2027 年至少再加两次 |
| 12-04 | TD：12 月加到 2.75%，强调看数据、不明确暗示暂停 | FXStreet（TD） | 匹配 | [Mitrade 转载 FXStreet](https://www.mitrade.com/insights/news/live-news/article-6-2296845-20261205)（没有发布时间） |
| 12-04 | 就业 +23.9K、失业率 6.4%、全职 +47.2K、参与率 64.7% | 金十 | 匹配（来源不合规） | [investingLive](https://investinglive.com/news/canada-employment-change-for-november-23-9k-vs-20k-estimate/)；兼职 −23.0K 对草稿的 −23.2K，没定 |
| 12-04 | Ivey PMI 55.8，前值 58.3 | 金十 | 数值匹配；草稿漏了预期 58.0，解读有偏差 | [Newsquawk](https://www.newsquawk.com/headlines/canadian-ivey-pmi-sa-nov-558-vs-exp-58-prev-583) |
| 12-04 | WTI 83.15、Brent 91.63 结算 | 金十 | 匹配（来源不合规） | [Newsquawk](https://www.newsquawk.com/headlines/crude-wrap-wti-f7-settles-usd-121-lower-at-8315bbl) |
| 12-08 至 12-18 | 加拿大发布日历（贸易 12-08，建筑许可 12-11，CPI 和制造业 12-14，IPPI 12-17，零售 12-18） | Scotiabank 日历 | 匹配；漏了 12-11 National balance sheet | [StatCan release schedule](https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm)（8:30 ET） |
| 12-10 | 美国 11 月 CPI 共识（y/y 3.7%、核心 2.9%，核心月率 0.2%） | Trading Economics | 存疑：TE 页面没打开；Continuum 给的是 3.9% / 3.0% / 0.28% | [Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm) |
| 2026-08 | 1 月 1 日加拿大汽车关税 50%（8 月宣布） | Newsweek | 匹配（只核对了标题） | [Al Jazeera](https://aljazeera.com/economy/2026/8/24/trump-slams-canada-with-new-50-percent-auto-tariffs-for-2027)，2026-08-24 |

## 本次没查到的和局限

- **没能打开（抓取被拦）：** BoC Valet（所以 Canada 2Y 3.45%、5Y 3.61%、10Y 3.84% 的 12-03 值，以及 12-04 值，都没核对）；bankofcanadaodds.com；Trading Economics（TSX 页面、Week Ahead 的 CPI 共识、10Y 约 3.75%）；Newsweek 贸易稿（“约两周”“G20 Miami 12-14–15”“Charette 不保证”都没核对）；RTTNews 12-04 收盘稿正文。
- **没有核对：** 现货黄金 12-04 约 3,793.40（Kitco）；Oracle CDS 384.87bp、软银 CDS 约 585bp；HY 利差（草稿自己标了旧数据 12-02）；VIX 和美股收盘（Sheet 数据，按规则不另查）；PREF 持仓 NAV 和 DBRS（来自周报）；12-15 CMHC 住房开工的时间；BoC 记者会时刻；本周 TSX 大公司财报日期；12-04 晚 Trump 发言的英文原文。
- **覆盖检查：** 我对加拿大周末新闻和贸易的快速搜索，没有发现 12-05 到 12-06 有足以影响市场的新加拿大消息（新闻摘要里也没有）；这不等于完整排查。
- 审计只读了 Canada 的文件和共享输入（snapshot、新闻摘要、watchlist、周报），没有读其他市场的草稿、审计或报告。

Status: complete
