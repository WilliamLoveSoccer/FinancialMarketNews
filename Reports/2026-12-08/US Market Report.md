# US Market Report - 2026-12-08

输入状态：草稿（S3，`Drafts/2026-12-08/US/US Market Report - Draft.md`，Status: complete）和审计（S4，`Drafts/2026-12-08/US/US Market Report Audit.md`，Status: complete，结论“修改后通过”）都在，本稿是终稿。草稿用的 Data Snapshot（12/7 18:05 ET 读取）、News Summary（窗口 12/7 00:20–17:45 ET）、watchlist（D = 2026-12-08，12/7 18:12 ET 更新）都是 Status: complete。本稿是重写版：写于 12/7（周一）约 21:35–22:30 ET，D 是 12/8（周二）。Will 在 21:33 ET 更新了 `Instructions/US Market Report Instructions.md`（commit 4c6a4c9：方向判断改成 看涨 / 震荡 / 看跌 的概率，不设固定百分比线，每个展望部分先写一行加粗的趋势判断），删掉了 19:20 ET 那一版终稿，要求按新规则重写。草稿和审计没有重跑，仍是旧规则下写的，所以“市场展望”由我按新口径换算重写，改了什么、为什么改，见文末“审计跟进”。12/7 美股正常交易，下面的收盘价都是 12/7 收盘。新闻摘要只有金十一个来源，没找到英文来源的条目标 (Jin10)。来源核对见 `Drafts/2026-12-08/US/US Source Notes.md`。

## 今日速览

**一句话总结：** S&P 500 周一收 7,222.54（−1.02%），连续两天下跌，比上周五收盘 7,297.07 低 1.02%。和周五不同，这次跌得更广：成分股约 131 涨、350 跌（单一来源），等权重指数几乎跌得一样多，科技、工业、可选消费三个板块都跌了约 2.2%。同时 AI 内部出现分叉：花钱建数据中心的公司（Meta、Microsoft、Amazon、Alphabet）收涨，卖铲子的公司（芯片、存储、电力设备、neocloud）重挫。我的读法：市场开始给“AI capex 见顶”定价，这对指数的威胁比 Nvidia 一家的治理问题大。对 S&P 500 的含义：周三到周四的 Nvidia 10-Q、Fed、Broadcom、CPI 之前，风险偏下。从周一收盘到周五收盘，最可能是在事件之间来回震荡，但如果走出方向，向下的可能比向上大，而且向下的尾部更厚：本周剩下四天 🟢 看涨 24% / 🟡 震荡 43% / 🔴 看跌 33%。

**重要新闻：** AI 支出的“见顶”说法一天里从两个独立的卖方/研究机构冒出来：Bloomberg Intelligence 把 neocloud 2027–30 年 capex 预测砍约 40%（$1.27T → $754.8B），并预计大型数据中心运营商的 capex 增速从 2027 年约 40% 降到 2028 年高个位数；JPMorgan 以“电力设备订单接近见顶”为由下调 GE Vernova，股价盘中（12:30 ET）−8.1%。解读：这些还是预测，不是任何一家大厂的指引，但它们打中的正是 2027 年盈利预期里最大的一块增量，周三盘后 Broadcom 是第一个公司层面的检验。

**市场（12/7 收盘）：**
- S&P 500 7,222.54（−1.02%，16:37），Nasdaq 23,826.04（−1.49%，17:15），VIX 23.26（+7.34%，15:15），10 年期 5.004%（TNX 50.04，13:59），DXY 104.68（−0.25%，17:50）。Dow 约 50,421（−0.67%）；Russell 2000 −1.7% 到 −1.8%（两家来源不同）。
- 个股：NVDA 130.87（−5.72%），Tesla −10.4%（和 SpaceX 的合并谈判终止），Micron −6.7%，SanDisk −11.4%，CoreWeave −5.7%，ORCL 94.80（−2.79%）；反向 Meta +4.0%，Microsoft +1.9%，Apple +1.0%，Alphabet +0.8%，Amazon +0.3%。费城半导体指数 −3.96%（只有一个 AP 转载来源，审计和我都没能打开核对，当作参考）。
- 避险端：SPLV 77.68（−0.56%），比指数少跌约一半；Brent 结算 $89.89（−1.9%），WTI $81.59（Jin10，初值）。
- 盘后：Toll Brothers 业绩和 FY2027 指引不及预期，股价盘后跌 7.5%（TokenPost，17:05 ET）到近 9%（Investing.com）。今晚指数期货：Crypto Briefing 20:23 ET 引 CNBC 说 S&P 500 期货“基本没变”，Nasdaq 100 和 Dow 期货“涨跌不一、略偏低”，没给点位；CNBC 直播页本身打不开。23 小时交易下夜盘流动性薄，这个读数不当信号。

**我的看法：** 昨天的报告说“市场把这当成 Nvidia 和台湾供应链的问题，还没当成指数的问题”，这个判断到收盘就错了。Nvidia 按 11 月中的权重（约 6.1–6.3%，11/10–11/13 的读数）算只贡献了指数跌幅里不到 0.36 个百分点；12/4 和 12/7 两次大跌后权重已经更低，所以实际贡献不到三分之一。但我也不把周一读成恐慌：VIX 23 离 30 很远，低波动股只跌一半，最大的几家平台公司反而在涨。更像是“AI 供应链重新定价 + 事件前减仓”。接下来要分清的是：这是只对卖铲子的公司不利，还是对整个指数的盈利不利。如果大厂真的少花钱，它们自己的 free cash flow 会变好，但供应商的收入和 2027 年指数盈利会变差，后者对 Will 持有的市值加权指数更重要。

**展望：**
- **本周剩下四天（12/7 收盘 7,222.54 → 12/11 收盘）：** 风险偏下，最可能是震荡。🟢 看涨 24% / 🟡 震荡 43% / 🔴 看跌 33%（这里震荡大约指 ±1.5% 以内，看涨、看跌指超出这个幅度）。本周至今 −1.02%。决定性日期：12/9（Nvidia 10-Q、Fed 和点阵图、Broadcom）、12/10（CPI）、12/11（拨款到期）。
- **下周（12/11 收盘 → 12/18 收盘）：** 略偏下。🟢 21% / 🟡 47% / 🔴 32%（同样大约以 ±1.5% 为界）。关键日期：12/14 Oracle，12/15–16 PPI 和零售销售，12/17–18 BoJ。

数据时间：指数、VIX、10 年期、NVDA、ORCL、SPLV、DXY 是 12/7 收盘或 Sheet 所示时间（Data Snapshot）；2 年期、real yield 是 12/4（Fed H.15）；high yield 利差是 12/4（FRED）；油价是 12/7 结算（Jin10 初值）；期货是 12/7 20:23 ET 的文字描述；FedWatch 见第 4 节的时间说明。

## 今日重要新闻解读

- **AI capex 的“见顶”预测集中出现（12/7）。** Bloomberg Intelligence 下调 neocloud capex 预测约 40%，原因是融资、审批、施工困难和中期选举后限建数据中心的政治阻力；JPMorgan 把 GE Vernova 从 Overweight 降到 Neutral（目标价 $1,000 → $950），称全球 10 大 AI capex 支出方里有 3 家暗示支出可能两年内见顶。解读：还没有大厂下调指引，但市场已经先卖供应链，工业板块 −2.2% 说明这件事已经走出了科技股。
- **Nvidia 的麻烦在叠加（12/7）。** 总法律顾问 Teter 的国会作证记录公布，两位委员会主席称公司是否有基本的出口合规体系“有实实在在的疑问”；股东在 Delaware 起诉董事会让 Huang 复职 (Jin10)；Citi 目标价 $240 → $190，UBS $220 → $170 (Jin10)。解读：每一条单独看都不致命，但在 12/9 的 10-Q 之前，没人愿意接这只股票。
- **Toll Brothers：加息开始咬到实体经济（12/7 盘后）。** diluted EPS $4.11（GAAP；去年同期 $4.58），共识 $4.85（Investing.com；TokenPost 写“miss by 74 cents”）；净签约 $2.11B / 2,217 套，去年同期 $2.53B / 2,598 套；FY2027 交付指引 8,500–9,500 套；CEO 原话是 “a meaningful slowdown in buyer demand as mortgage rates rapidly increased”（公司 8-K）。解读：这是本周第一个公司层面的“利率伤到需求”的证据。
- **通胀预期回落，但家庭对工作和股市都更悲观（12/7，NY Fed 11 月调查）。** 1 年期 3.5%（前值 3.9%），3 年期 3.2%（−0.1pp），5 年期 3.0% 不变；个人丢工作概率 15.4%，2025 年 3 月以来最高；认为一年后股价更高的平均概率降 1.6pp 到 38.4%，低于 12 个月均值 39.1%。解读：对周三的 Fed 是缓和信号，但它来自“担心工作”，不是纯粹的好消息。
- **油价回落，但海峡没有变安全（12/7）。** Brent $89.89（Jin10，初值）；同一天仍有油轮和一艘 LNG 船在霍尔木兹附近被不明发射物击中（UKMTO，(Jin10)）；美军初步判断上周的 F-16 是另一架美机误击（Reuters）。解读：市场在押“不升级”，离 $100 的触发线还有约 11%。

## 市场分析

标记图例（相对 12/7 终稿）：🔺 担忧上升，🔻 担忧缓解，➖ 没变。

### 1. 市场基本面（盈利与指引、AI 支出、估值、波动率与情绪）🔺

这是对 Will 的 S&P 500 最重要的驱动因素。今天标 🔺：盈利预期还没被下调，但支撑它的两个假设（AI 支出继续增长、需求端付得起钱）同时受到质疑，下跌也从 AI 股扩散到了更多股票。

**1a. 盈利与指引**

- **今天变了什么：**
  - Toll Brothers（财季截至 10/31，公司 8-K）：home sales revenue $3.55B（去年 $3.41B），略超共识 $3.51B（Investing.com）；diluted EPS $4.11（GAAP，公司没有单列 adjusted EPS），低于共识 $4.85；adjusted home sales gross margin 25.3%（去年 27.1%）；backlog $4.81B（去年 $5.49B）；净签约金额同比约 −16.6%（我方算术）。FY2027 交付指引 8,500–9,500 套、均价 $1.00–1.01M，共识 10,649 套（GuruFocus、TokenPost）。盘后跌 7.5%（TokenPost）到近 9%（Investing.com）。
  - Eli Lilly（S&P 500 权重前十）：retatrutide 和 Zepbound 头对头的 III 期 TRIUMPH-5（80 周，863 人）减重 25.7% 对 20.3%，但不良事件停药率 7.9% 对 3.9%，计划 2027 年 Q1 前提交 FDA（GuruFocus 经 TradingView）；同日 8-K 宣布季度股息上调 15% 到 $1.99，新授权最多 $30B 回购。股价早盘 9:45 ET −0.31%（同上），医疗板块全天大致持平（审计引 Unusual Whales 收盘稿）。我的读法：非 AI 权重股有自己的支撑，但耐受性的问号让这条好消息没能变成板块上涨，所以它缓冲不了 AI 链的下跌，只能让医疗少跌。
  - FactSet（12/7 文章，经 watchlist）：2026 年 Q4 EPS 预期在 9/30–11/30 上调 1.6%（$93.52 → $95.05），CY2026 上调 1.5%（$361.95 → $367.20）。
- **市场押注什么：** CY2027 自下而上 EPS $427.70（FactSet，12/3 的值），增长率最新读到的是 +16.4%（11/20 版）；12/4 版的增长率没查到。也就是说，现有的预期数据大多是在 OpenAI 收入报道和 Nvidia 延交（都是 12/4）之前形成的。
- **我的判断：** “预期还在上调”这句话现在价值有限，因为它是后视镜。真正的盈利风险在 2027 年：AI 链既是增长最快的部分，也是现在被打折的部分。Toll 是另一类问题，它不在 AI 链上，说明高利率开始压非 AI 的需求。如果这两条同时成立，指数就失去了“AI 弱一点、其他板块补上”的缓冲；Lilly 这类有自身催化剂的权重股能稳住，但不够大到替代 AI 链的盈利增量。**我错了，如果：** 周三 Broadcom 指引强、周四 Costco 显示消费稳，而 12/11 版 FactSet 的 CY2027 EPS 没有低于 $427.70；那么周一的下跌就是估值和仓位问题，不是盈利问题。
- **下次检验（美东时间）：** 12/8 盘前 AutoZone（EPS 共识 $35.24、营收 $4.94B，Investing.com；昨天引的 Stocktitan 是 $36.06）；盘后 Synopsys（共识 EPS $4.12、营收 $2.56B；公司 8/26 指引营收 $2.53–2.58B、non-GAAP EPS $4.10–4.16，17:00 电话会）和 Lululemon（EPS $1.00、营收 $2.31B）。更正：昨天报告写的 Synopsys EPS 共识 $3.09 和公司指引对不上，不应再用。12/9 盘后 Broadcom、Adobe；12/10 Ciena、Costco；12/14 Oracle（公司没正式确认日期）。

**1b. AI 支出**

- **今天变了什么：**
  - 预测端：Bloomberg Intelligence 的下调（见重要新闻）；金十称其中 Microsoft −11%、Amazon −2% (Jin10，对应年份不清楚)。JPMorgan 对 GE Vernova 的下调还提到有一家 AI 云公司已经削减 2027 年 capex 预算（Unusual Whales 转述，没点名，单一来源）。
  - 公司端相反：CoreWeave 公布超过 $9.5B 的融资（$3B 股权按 $60、比 12/4 收盘高 25%，$4.3B delayed draw term loan，约 $650M ATM，超过 $1.5B 客户预付款），称到 2027 年现有订单的资金已覆盖；全年 capex 指引 $37–39B，高于市场预期的 $33.1B (Jin10)。股价仍跌 5.7%。
  - 供应链端：Bernstein 下调 Micron（目标价 $1,300 → $760），认为 NAND 价格 2027 年年中、DRAM 2027 年底见顶；StoneX 把 Broadcom 目标价从 $545 降到 $425 (Jin10)。
- **没变的（硬数据）：** 大厂 10–12 月 capex 指引合计 $242–270B，高于 7–9 月实际的 $228B；7–9 月云增速 Azure +48%、AWS +39%、Google Cloud +103%（watchlist）。没有任何一家大厂下调过指引。
- **市场押注什么：** 周一的价格组合很清楚：花钱的涨、收钱的跌。市场在押“大厂会放慢花钱”，并认为这对大厂股东是好事（free cash flow 回来），对供应商是坏事。CoreWeave 融到钱还跌，说明现在市场不缺“钱有没有”的答案，缺的是“建出来有没有人付租金”的答案。
- **我的判断：** 我认为“增速见顶”是对的方向，但时间被提前交易了：2026 年 Q4 的指引还在往上走，真正的下调窗口是 1 月底到 2 月的财报。一天的分叉也不能读太重，Meta 当天有自己的利好（在欧盟推出 AI agent，(Jin10)）。对指数来说最坏的组合不是“大厂少花钱”本身，而是少花钱的原因是终端收入跟不上（OpenAI 年化约 $50B、比内部目标低近 20%，$20B 新融资未完成），那样大厂的云收入也会跟着掉，现在涨的这几家也躲不开。声明：我由 Anthropic 开发，Anthropic 是 OpenAI 的直接竞争对手，而且本身也是上市公司（12/7 −8.2%，watchlist；其 CEO 周末呼吁全球协调放慢 AI 开发，这类呼吁如果变成政策，也会影响算力需求）。我对这一块的解读请打折，用 Broadcom 和 Oracle 的话来检验。
- **我错了，如果：** Broadcom 周三重申 2027 财年 AI 收入约 $115B（9 月电话会的说法）且没有提到客户推迟订单，半导体指数一周内收回周一跌幅。
- **下次检验：** 12/9 Broadcom：本季指引营收约 $34.8B、AI 半导体收入 $21.7B（公司 9/2），共识营收约 $34.9B、adjusted EPS $3.82–3.83，options 隐含财报后约 ±10%（Gotrade、Admirals）。下一季营收共识约 $37.3B 是周报引用的数，今天没能重新核对。更正：昨天报告写的 Broadcom EPS 共识 $3.45 和这两个来源不一致。

**1c. 估值**

- **今天变了什么：** 指数跌到比 10/6 收盘高点 7,818.93 低约 7.6%（我方算术）；10 年期基本没动（5.004%）。
- **市场押注什么：** 按 CY2027 EPS $427.70 算约 16.9 倍（我方算术，日历年口径）；forward 12 个月 P/E 最新读到的仍是约 17 倍（Reuters，12/1）。盈利收益率约 5.9%，只比 10 年期高约 0.9 个百分点；比 10 年期 real yield 2.90%（12/4，Fed H.15）高约 3.0 个百分点。如果 CY2027 EPS 下调 3–5%，同样点位变成约 17.4–17.8 倍。
- **我的判断：** 便宜了一点，但还不够便宜到能无视盈利风险。支撑估值的只有盈利预期，而它正是现在被质疑的那一项；利率没有帮忙。所以我不认为“跌了 7.6%”本身是买入理由，也不认为 17 倍是泡沫式的贵。
- **我错了，如果：** 10 年期回到 4.90% 以下，同时 FactSet 的 CY2027 EPS 不降。
- **下次检验：** 12/9 点阵图；12/10 CPI；12/11 FactSet Earnings Insight。

**1d. 波动率与情绪**

- **今天变了什么：** VIX 21.67 → 23.26。广度明显变差：S&P 500 约 131 涨、350 跌（FXBrokerTrust，单一来源）；等权重 ETF RSP −0.91%，几乎等于 SPY 的 −0.97%（The Company Chronicle）。板块：科技 −2.24%、工业 −2.20%、可选消费 −2.19%，通信服务 +1.70%（同上）。软件和网络安全股回吐上周涨幅（CrowdStrike、Okta 约 −8%）。家庭层面：NY Fed 11 月调查里认为一年后股价更高的平均概率降 1.6pp 到 38.4%，低于 12 个月均值 39.1%（NY Fed，12/7 发布，11 月 1–30 日调查）。
- **市场押注什么：** VIX 23.26 对应一周约 3.2%、本周剩下四天约 2.9% 的一个标准差（我的粗算）。散户在这轮下跌前偏乐观：AAII 看多 42.7%、看空 34.7%（12/2 公布；历史平均 37.5% / 31.5%）。机构面上，Florida 公共养老金 10 月底因 AI 持仓集中把约 $3.4B 股票转到固定收益 (Jin10)；Morgan Stanley 的 Wilson 说如果周三下跌会逢低买 (Jin10)。
- **我的判断：** 紧张在扩散，但还没有恐慌。家庭的股市预期在往下走，但只比一年均值低 0.7pp，这是变差，不是投降；AAII 的最新读数也是下跌前的。所以我认为还有下跌空间。事件过去后，如果结果只是“不差”，VIX 回落本身会带来一次反弹，所以我把本周的主情景放在震荡，看跌只比看涨高 9 个点。
- **我错了，如果：** VIX 周二周三回到 20 以下而指数还没有任何坏消息落地，说明市场比我想的更有把握。
- **下次检验：** VIX 每天（30 是触发线）；周四的 AAII 新读数；下跌日 SPLV 是否继续只跌一半左右。

### 2. Nvidia：延交的 10-Q 周三到期，出口合规问题在扩大 🔺

- **今天变了什么：** 股价 −5.72% 到 130.87。Teter 作证记录公布（House Foreign Affairs）；记录显示公司叫停了与 Super Micro 的多项潜在交易，董事会在让 Huang 复职时问过 Teter 会不会因此辞职 (Jin10)；股东起诉董事会 (Jin10)；Vance 说 Huang 没有在被调查 (Jin10)。截至约 22:00 ET 没查到 10-Q 已提交（搜索没有新的 10-Q；Reuters 经 Kitco 的早盘稿也说期限是周三）。
- **市场押注什么：** 10-Q 延期期限是 12/9。公司 12/4 的 NT 10-Q 说在复查台湾部分管制产品出货是否合规，以及对会计和内控的影响；约 $30.3B / $115.8B（约 26%）的单季收入来自总部在台湾的客户（按客户总部，不是最终去向）。S&P 的 AA 评级在 CreditWatch negative。金十引 WSJ 称预测市场给 Huang 明年底前离任约 50%。
- **我的判断：** 交不交得出表是低门槛，市场要看的是台湾复查那一段怎么写。我估计最可能的结果是按时交表、复查“仍在进行、金额未定”：这会解除“交不出”的尾部风险，但解除不了收入的不确定性，股价能反弹，却难以收回全部失地。对指数更重要的是第二层：Nvidia 给客户和 neocloud 提供了大量担保（watchlist 记 $118B，其中 $105B 支持 OpenAI 的俄亥俄园区），它自己的信用和治理出问题，会直接传到第 3 节的融资链。
- **我错了，如果：** 10-Q 写明没有发现违规、不影响收入确认，股价收回 138.81（12/4 收盘）。反过来，附带违规发现、向 BIS 自愿披露或暂停出货，就比我估的差得多。
- **下次检验：** 12/9 10-Q；12/10 Huang 的众议院情报委员会闭门会议；12/17 Lutnick 参议院听证。

### 3. 信用与资金：压力还在 AI 借款人身上，整体利差开始动了一点 🔺

- **今天变了什么：** high yield 利差 12/4 是 3.55%，前一天 3.48%（FRED），这是上周五抛售后的第一个读数。Oracle 5 年期 CDS 有两处报道称 12/7 接近或达到约 400bp（SYZ 博客转述 Bloomberg 数据，没写观测时间；Tilt 写 399.7bp，没写数据来源），我不当作已确认；最后可核实的是 12/4 384.87bp（Markit，经 Reuters）。CoreWeave 融资是好消息（见 1b）。国债需求不差：12/7 的 $58B 3 年期标售得标 4.819%（上次 4.627%），bid-to-cover 2.74（上次 2.53），比 when-issued 低 0.8bp（stop-through），indirect 占 70.2%（Wisevoter 14:15 ET、Helious）。
- **市场押注什么：** 借钱建数据中心的那一小块很贵：CoreWeave 2032 年无抵押债券交易前收益率约 17%，SoftBank 5 年期 CDS 约 585bp（12/5），STT GDC 和 ZanKore 的贷款还没落地。整体 high yield 3.55% 离 3.8% 的警戒线还有 25bp。
- **我的判断：** 仍然是行业问题，不是信用危机，但“整体利差纹丝不动”这个安慰需要降级。CoreWeave 能融到钱，靠的是客户出钱入股和预付款，这说明公开信用市场对这类公司已经很苛刻。国债标售强，说明问题不在“没人买美国的债”，而在“谁借钱建 AI”。Oracle 是风向标：400bp 如果被可靠来源确认，下周财报前市场会把“评级降到垃圾”当成真实可能。
- **我错了，如果：** Oracle CDS 回到 370bp 以下、high yield 回到 3.5% 以下。反过来，利差到 3.8% 以上，说明问题已经出了 AI 链。
- **下次检验：** Oracle CDS 每天；high yield 利差每天；12/14 Oracle 财报；12/18 STT GDC 截止；private credit 各基金 tender offer。

### 4. 利率与 Fed：周三加息几乎确定，胜负在点阵图和记者会 ➖

- **今天变了什么：** 周三加 25bp 的定价约 94–95%：TokenPost 12/7 早盘读 CME FedWatch 94.3% / 50bp 5.7%（经 watchlist），CME 自己 12/4 的页面是 94.6% / 5.4%；金十 12/7 17:03 ET 给出同样的 94.6% / 5.4% 和到 1 月累计 25bp 31.6%、50bp 64.8%、75bp 3.6% (Jin10)，但数字和 CME 12/4 页面完全一样，时间戳存疑。10 年期 5.004%（12/4 是 5.022%）。
- **市场押注什么：** 目标区间从 3.75–4.00% 加到 4.00–4.25%，1 月大约三分之二的概率再加（Jin10 读数，时间戳存疑）。2 年期 4.79%、10 年期 5.01%、real yield 2.90%（都是 12/4，Fed H.15；昨天 2 年期用的是 Mortgage News Daily，今天改用官方 H.15，两者不要直接相比）。
- **我的判断：** 25bp 本身不会动市场。风险在两头：点阵图显示 2027 年加得比期货定价多，或者 Warsh 像 Timiraos 描述的那样少给指引、让市场看到内部分裂 (Jin10)。反过来，非农为负、通胀预期回落、油价下行，给了一个“加完看看”的台阶，我认为 Fed 有一定概率借用它，这是本周看涨和震荡最现实的支撑。Trump 的降息施压和 12/14 的 Cook 听证让“偏鸽”容易被读成屈服，所以长端未必跟着下。
- **我错了，如果：** 点阵图 2027 年再加三次以上，或出现支持 50bp 的多张异议票，10 年期冲过 5.15%。
- **下次检验：** 12/8 13:00 10 年期标售；12/9 14:00 决议和点阵图、14:30 记者会；12/10 30 年期标售（经济日历页面列为暂定）。

### 5. 通胀与经济数据：通胀端缓和，增长端变弱 ➖

- **今天变了什么：** NY Fed 通胀预期回落（见重要新闻）；Conference Board 就业趋势指数 109.12，高于前值 108.36 (Jin10)；零售柴油自 8 月以来首次跌破 $5.50 (Jin10)。10 月消费信贷：金十报 +$6.15B、预期 $14B，但 Fed G.19 官网我读到的仍是 11/6 版（9 月数据），10 月数字没能从官方核实，下面的判断不依赖它。
- **市场押注什么：** 12/10 的 11 月 CPI。Dow Jones / WSJ 调查原文（Morningstar 转载，12/4 14:15 ET）：整体环比 −0.1%（11 位经济学家），**核心环比 +0.3%**（10 位），同比 3.7% / 2.9%（5 位、4 位）。Wisevoter 转述成核心 +0.2% 是错的，草稿用的正是这个转述。其他预测：Continuum 整体 0.0%（未四舍五入 0.04%）、核心 0.3%（0.28%），同比 3.9% / 3.0%，shelter +0.26%（12/5 更新）；Bloomberg 调查核心 +0.2%（fattail 经 MUFG 转述，本次没重开）；Cleveland Fed nowcast 核心约 0.21%（12/7 页面，经 19:20 那次核对）。10 月核心环比 +0.3%。10 月同比没有公布（2025 年 10 月停摆没采价），同比只能和 9 月比：9 月整体 3.7%、核心 2.6%。
- **我的判断：** 标 ➖ 是两股力量抵消：通胀担忧在减轻，增长担忧在加重（非农 −6,000、NY Fed 个人失业概率升到 15.4%、Toll 的需求评论）。主流共识就是核心 0.3%，所以 0.3% 是“符合预期”，不是看跌信号；0.2% 反而是小小的好消息。真正的坏结果是 0.4% 或以上，或者 0.3% 而且 shelter / supercore 明显加速（Continuum 估 shelter 0.26%，高于 0.35% 算加速，这条线是我定的）。下行不对称仍然在（Fed 前一天刚做完决定，偏热的数会让市场觉得它说得不够鹰），但比草稿写的小得多。
- **我错了，如果：** 核心 0.1% 或更低、10 年期跌破 4.90%，市场把它当成明年少加的确认并大幅反弹。
- **下次检验：** 12/8 6:00 NFIB、8:15 ADP 周度、8:30 贸易帐和 Q3 生产率修正值（是否在日程上没核实）；12/10 8:30 CPI 和初请。

### 6. 政策与地缘：油价和停摆缓和，AI 监管在升温 🔻

- **今天变了什么：** Brent −1.9% 到 $89.89（Jin10，初值）；两院都在推到 3 月的临时拨款（版本不同，还没通过；thisnewsroom）；Vance 说目前不到大规模军事行动的程度（Reuters）。另一边：伊朗称停战和解除封锁是对话前提，海峡内船只仍在遇袭 (Jin10)；参议院民主党领袖 Schumer 公布的议程里包含约束 AI 和数据中心 (Jin10)；众议院民主党人 Raskin 追查数据中心保密协议（The Hill）。
- **市场押注什么：** 油价在押不升级；拨款在押拖到最后但能过。AI 监管还没有进到公司指引，但已经进了分析师的 capex 预测。
- **我的判断：** 对本周指数，这一块是缓和的。对 2027 年的 AI 支出，政治阻力是新的、慢的、实打实的风险：1 月起参议院换成民主党多数 (Jin10；众议院的情况我没核实)，州和地方已经有暂停令。伊朗这条线我仍当尾部风险：一次击中美军或大型油轮沉没就能让 Brent 重回上行。
- **我错了，如果：** Brent 回到 $95 以上并继续走，或 12/11 拨款谈崩。
- **下次检验：** 12/8 12:00 EIA STEO；12/9 EIA 原油库存；12/11 拨款期限。

### 这些驱动因素怎么连起来

链条的起点是“AI 的钱最后谁付”。终端收入（OpenAI）不及目标 → 靠它的融资人变贵（Oracle、SoftBank、CoreWeave 的债）→ 融资难加上政治阻力 → 分析师下调 capex 预测 → 供应链股价下跌（芯片、存储、电力设备，所以工业板块也跌）→ 如果大厂真的下调指引，2027 年 +16% 的盈利预期松动。利率是整条链的放大器：10 年期 5% 让借钱更贵，也让 17 倍的估值缺少缓冲；同一个利率还在另一头压住房需求（Toll）。Nvidia 的 10-Q 和出口复查是横插进来的第二条线，直接碰指数里最大的公司之一。缓冲有三个：油价下行和通胀预期回落给 Fed 留台阶；整体 high yield 利差还在 3.55%，国债标售需求强；大厂平台股和低波动股在周一没有跟着崩。

### 结论

- **市场基本面 🔺：** 盈利预期还没下调，但数据多在 12/4 之前；AI capex 见顶的预测集中出现，下跌扩散到约七成成分股；约 16.9 倍 CY2027 EPS，缓冲薄；VIX 23 紧张不恐慌，家庭股市预期变差但未投降。盯 12/9 Broadcom、12/11 FactSet、12/14 Oracle。
- **Nvidia 监管与治理 🔺：** 作证记录和股东诉讼叠加；12/9 看 10-Q 里台湾出货复查怎么写。
- **信用与资金 🔺：** high yield 3.55%（12/4，+7bp）；Oracle CDS 约 400bp 的报道未确认；3 年期标售需求强。盯 3.8% 和 400bp。
- **利率与 Fed ➖：** 周三 25bp 已定价（约 94–95%）；盯点阵图、记者会和 10 年期 5.15% / 4.90%。
- **通胀与经济数据 ➖：** 通胀预期回落，增长信号变弱；核心 CPI 共识是 0.3%（WSJ 调查原文），盯 0.4% 和 shelter。
- **政策与地缘 🔻：** Brent $89.89，拨款有进展；AI 监管升温归到基本面里跟。盯 Brent $100 和 12/11。

其他项：日元和 BoJ（USD/JPY 160.31，(Jin10)；BoJ 12/17–18 预计加息到 1.5%）和 Fed 独立性没有推动今天的价格，放在利率里跟，不单列。

## 市场展望

### 本周展望（12/7 收盘 7,222.54 → 12/11 收盘，剩下四天）

**判断：风险偏下，但最可能是震荡。🟢 看涨 24% / 🟡 震荡 43% / 🔴 看跌 33%。震荡比看跌高 10 个点，不算很接近；看跌比看涨高 9 个点，这是“偏下”的意思。**

“偏下”不是因为看跌是最大的一格，而是因为三件事：下跌从 AI 股扩散到了约七成成分股，坏消息的来源（Nvidia 10-Q、Broadcom 对 2027 年的说法、Oracle 信用）都是单向尾部，而且还没看到投降式抛售。反过来，25bp 已定价、CPI 共识不高、油价回落、VIX 在事件后有回落空间，所以我不认为本周会单边下跌。

- 本周至今：−1.02%（12/4 收盘 7,297.07 → 12/7 收盘 7,222.54）。
- 周报给的本周概率：20 / 45 / 35（W49，旧口径：12/4 收盘 → 12/11 收盘，±1.5% 为界）。昨天：19 / 45 / 36（同一旧口径）。今天：24 / 43 / 33（新口径：从 12/7 收盘起算，剩下四天）。
- 为什么变了：主要是口径变了，不是看法变了。旧口径的起点是上周五，周一已经跌掉的 1.02% 算在里面，所以离“熊市线”只差 0.48%；新口径从周一收盘重新起算，同样的看法换算过来就是 24 / 43 / 33。反过来把今天的分布换回旧口径，大约是 14 / 41 / 45，和草稿在旧口径下给的 15 / 41 / 44 相差 1 个点左右。和昨天比，看法本身确实更偏下了：价格又跌了一截，下跌变广，Toll 的指引，Oracle CDS 的新报道；抵消项是油价和通胀预期回落、拨款有进展、CoreWeave 融到钱。
- 哪个剧本在走：看跌剧本一（AI 到信用）的前半段，信用端还没有给出确认。
- 昨天的路标检查：“周一常规时段第一小时 NVDA 再跌 5% 以上并带着 Nasdaq 跌超 1.5%，熊市 +5”没有触发：第一小时 NVDA 跌超 6%（条件满足），Nasdaq 上午约 −1.2% 到 −1.3%（审计引 Dimsum 上午稿），没到 1.5%；收盘 −1.49% 也差 0.01 个百分点。Brent 没过 $100。昨天预测“小幅低开、压力集中在半导体”：开盘对，收盘时压力远不止半导体，这半句错了。
- 剩下的交易日：周二到周五四天。

| 情景 | 概率 | 大致幅度（相对 12/7 收盘 7,222.54） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 24% | 涨 1.5% 以上，12/11 收盘高于约 7,330，也就是收回上周五 7,297.07 还多一点 | Nvidia 干净交表、Fed 给台阶、Broadcom 强、CPI 不热，四个里至少对三个 |
| 🟡 震荡 | **43%（主情景）** | ±1.5% 以内，约 7,114–7,330 | 事件有好有坏，指数在周一收盘附近来回，内部继续换手 |
| 🔴 看跌 | 33% | 跌 1.5% 以上，12/11 收盘低于约 7,114，本周累计约 −2.5% 或更多 | 至少一个大事件明显偏坏，AI 供应链和信用再下一台阶 |

±1.5% 这条界是我按本周情况定的，不是固定规则：VIX 23.26 对应四天约 2.9% 的一个标准差，实际波动通常低一些（约 2.5%），在这种波动下 1.5% 以内的来回只是事件噪音，超出 1.5% 才说明市场对事件结果下了结论。

**事件与信号（美东时间；阈值是我定的，除非另注）**

| 事件 | 🟢 看涨信号 | 🟡 震荡信号 | 🔴 看跌信号 |
| --- | --- | --- | --- |
| 周二 12/8：13:00 10 年期标售；盘后 Synopsys | 收益率跌到 4.95% 以下；Synopsys 超指引且 FY2027 展望稳 | 4.95–5.10%；大致符合 | 高于 5.10%；Synopsys 展望弱或提 AI 客户放缓 |
| 周三 12/9：Nvidia 10-Q | 按时交，无重述，台湾复查无违规或金额很小 | 按时交，复查仍在进行 | 逾期、重述、违规发现、出货暂停 |
| 周三 14:00 / 14:30：Fed | 25bp，2027 年点阵图比期货少，措辞留暂停余地 | 25bp，2027 年再加两次左右 | 50bp，或 2027 年三次以上 |
| 周三盘后：Broadcom、Adobe | 下季营收指引明显高于 $37.3B，重申 FY2027 AI 目标 | 小超预期，目标只重申 | 指引低于 $37.3B，或提到客户推迟订单 |
| 周四 8:30：CPI、初请 | 核心环比 ≤0.2%（低于 WSJ 共识 0.3%），初请低于 20 万 | 核心 0.3% 且 shelter 不加速；初请 20–23 万 | 核心 ≥0.4%，或 0.3% 且 shelter 高于 0.35% / supercore 加速；或初请高于 23 万 |
| 周四：Costco、Ciena；Huang 闭门会议 | 消费和光通信指引稳，无新披露 | 好坏参半 | Ciena 指引弱，或出现新传唤 |
| 周五 12/11：拨款期限 | CR 提前通过 | 最后一刻通过 | 谈判破裂 |
| 全周：信用和油 | Oracle CDS <370bp，high yield <3.5% | 370–400bp，3.5–3.8% | CDS >400bp（可靠来源），利差 ≥3.8%，Brent >$100 |

**三种情景的预演**

- **🟡 震荡（43%，主情景）：** Fed 照预期，CPI 核心 0.3% 左右，Nvidia 按时交表但复查没结论，Broadcom 好但不够惊喜。指数在约 7,114–7,330 之间来回，钱在大厂平台股、防御股和半导体之间换。谁相对强：平台股和低波动；谁相对弱：电力设备和 neocloud。市场逻辑：每个事件都只解决一半的问题，“AI capex 见顶”这个说法既没被证实也没被推翻，要等 1 月底的大厂财报。我的看法：周中上下 2% 的波动不代表情景改变，看周五收盘。
- **🔴 看跌（33%）：** 最可能的走法是周三之后确认供应链担忧：Broadcom 指引只是符合预期或对 2027 年含糊，股价大跌，芯片、存储、电力设备再下一台阶，Oracle CDS 站上 400bp。第二条路是 CPI 核心 0.4% 以上（或 0.3% 带 shelter 加速）加上偏鹰点阵图，跌得更广，SPLV 保护变弱。第三条是 10-Q 出现新问题，这一条单独就可能让指数跌 2–3%。市场逻辑：还没看到投降式抛售，任何一个坏结果都可能引发第二轮减仓。领跌：半导体、AI 电力和工业、neocloud；相对抗跌：必需消费、医疗、低波动。我的看法：要从周一收盘再跌 1.5% 以上，需要一个事件真的偏坏，不只是“不够好”，所以它不是主情景；但它的尾部比看涨厚，这是我判断偏下的主要原因。
- **🟢 看涨（24%）：** 10-Q 干净、点阵图温和、Broadcom 重申甚至上调 AI 目标、CPI 核心 0.2% 或更低。逻辑是不确定性折价快速回吐，VIX 从 23 掉回 20 以下，被砸最狠的半导体和 neocloud 领涨，SPLV 跑输。我的看法：两天跌了 2.5%，超卖后的反弹不需要四个事件全对，三个对就够，所以给 24%；但只要 Broadcom 对 2027 年含糊，这个情景基本就没了。

**为什么是这些概率**

- 起点：普通的四个交易日，S&P 500 的波动大约 2%，±1.5% 以内大约占五成半（我的粗估，按年化 16% 的波动算，没回测）。
- 调整一，本周的波动：VIX 23.26 隐含四天约 2.9%，实际通常低于隐含，打 85 折后约 2.5%；在这个波动下 ±1.5% 以内约 45%，两边各约 27%（我的简化正态模型）。
- 调整二，方向：给 −0.2% 左右的向下漂移（下跌变广、事件前没看到情绪出清、NY Fed 家庭股市预期也在变差），变成约 看涨 25 / 震荡 45 / 看跌 30。
- 调整三，尾部：10-Q 和 Broadcom 是二元事件，坏结果的幅度比好结果大，再从中间和看涨各挪一点到看跌：看涨 −1、震荡 −2、看跌 +3，得到 24 / 43 / 33。没有挪更多，是因为 25bp 已定价、CPI 共识不高、油价下行、Nvidia 按时交表就会带来反弹。
- 打分提醒：模型只是起点，加减是我的判断。周报给本周打分时要注意口径：W49 和昨天的概率是旧口径（12/4 起算、±1.5% 固定），今天的是新口径（12/7 起算、±1.5% 是我这次的判断）。

**什么情况会改概率**

1. 周二：Nasdaq 收复周一跌幅一半以上且广度转正，看跌 −5（主要加到看涨）；S&P 收在 7,150 以下（再跌约 1%），看跌 +10。
2. 周三 10-Q：干净且台湾复查无违规，看跌 −8；逾期或披露违规，看跌 +12。
3. 周三晚到周四早（Broadcom 加 CPI）：两个都好，看涨升到 35 以上；两个都差（Broadcom 指引低于 $37.3B，且核心 ≥0.4% 或 0.3% 带 shelter 加速），看跌升到 55 以上；核心只是 0.3%（等于共识）而 Broadcom 中性，概率基本不变。
4. 任何一天 Oracle CDS 被可靠来源确认高于 400bp：看跌 +5；high yield 到 3.8%：看跌 +8。
5. Brent 站上 $100：看跌 +8；USD/JPY 一周内跌破 155：看跌 +3。

### 下周展望（12/11 收盘 → 12/18 收盘，短版）

**判断：略偏下，方向不算明确。🟢 看涨 21% / 🟡 震荡 47% / 🔴 看跌 32%。震荡领先看跌 15 个点，不接近；本周结果出来后要重写。**

| 情景 | 概率 | 大致幅度（相对 12/11 收盘） | 一句话剧本 |
| --- | --- | --- | --- |
| 🟢 看涨 | 21% | 涨 1.5% 以上 | 本周事件过关后超跌反弹，Oracle 融资计划让信用缓和 |
| 🟡 震荡 | **47%（主情景）** | ±1.5% 以内 | 消化 Fed 和 CPI，Oracle 好坏参半 |
| 🔴 看跌 | 32% | 跌 1.5% 以上 | Oracle 指引或融资出问题，BoJ 引发日元套利平仓 |

界线同样是 ±1.5%：如果本周事件过后 VIX 回到 20 左右，一周的实际波动约 2.4%，±1.5% 以内约 47%，和这组概率一致。

**什么改变了概率：** 比昨天（22 / 48 / 30，旧口径，界线同为 ±1.5%，所以可以直接比）看跌 +2：Oracle 的信用在财报前继续变差，下跌广度扩大。
**关键日期：** 12/14 Oracle 财报（未正式确认）、Cook 免职听证；12/15 PPI 8:30；12/16 零售销售 8:30；12/17 Lutnick 听证、进口价格和新屋开工；12/17–18 BoJ；12/18 STT GDC 贷款截止、季度期权期货到期。

**审计跟进：** 审计 10 项我在这次重写时重新核对：9 项采纳、1 项部分采纳。另外按新规则改写了市场展望。逐项：E1 同意，我重读了 Toll 8-K 原文：$4.11 是 diluted EPS（去年 $4.58），全文没有 adjusted EPS，已改。E2 部分同意：3 年期标售用 Wisevoter（14:15 ET）和 Helious 两个英文来源核实为 4.819% / 2.74，并补上 stop-through 0.8bp。这一项是 19:20 ET 那次 S5 核对的，这次抓取工具拒绝重开这两页，证据在 Source Notes。消费信贷：Fed G.19 官网这次读到的仍是 11/6 版（9 月数据，抓取到的是 12/7 早上的缓存），10 月数字没核实，改标“只有 Jin10”，不让论证依赖它。O1 同意，Lilly 的 8-K（股息 +15% 到 $1.99、$30B 回购）和 TRIUMPH-5 数据已补进 1a（19:20 那次核对，这次没重开）。O2 同意，NY Fed 原文的 38.4%（−1.6pp，低于 12 个月均值 39.1%）已补进 1d（同上）。O3 同意，这次找到一个晚间读数：Crypto Briefing 20:23 ET 引 CNBC，S&P 期货“基本没变”，没有点位，已写进并注明夜盘流动性薄。W1 同意，而且比审计说的更明确：我读到了 Dow Jones / WSJ 调查原文（Morningstar 12/4 14:15 ET），核心是 +0.3%，所以草稿依赖的 Wisevoter“+0.2%”是转述错误。核心 0.3% 现在当作共识，看跌信号改为核心 ≥0.4% 或 0.3% 带 shelter 加速，0.2% 改成看涨信号。W2 同意，改为“不到 0.36pp、不到三分之一”。W3 同意，路标改按第一小时检查，结论仍是未触发。W4 同意：涨跌家数和费城半导体仍只有单一来源（这次读到的 Kitco/Reuters 是早盘稿，没有收盘数），保留标记。W5 同意，FedWatch 写成约 94–95%，金十 17:03 读数注明时间戳存疑。

市场展望按新规则（commit 4c6a4c9）改写，不是审计项，是 Will 的要求。草稿是按旧规则写的：本周窗口从 12/4 收盘起算，以 ±1.5% 为固定界线，所以“熊市线”离周一收盘只有 −0.48%，熊市 44% 主要来自“已经跌了 1.02%”。新规则下本周窗口从最新收盘 12/7 起算，也没有固定界线。我做了五处改动。一，用同一个波动模型（VIX 四天 2.9%，打 85 折）在新起点上重算，界线按本周波动判断为大约 ±1.5%，得到 24 / 43 / 33。换回旧口径约 14 / 41 / 45，和草稿相差 1 个点左右，说明我没有改变看法，只改了表达。二，按规则在两部分开头各加一行加粗的趋势判断，本周写“风险偏下，但最可能是震荡”。这是从整体判断出来的，不是照抄最大的那一格。三，汇总表写明每个情景大致对应多大幅度、什么点位。四，事件表、预演、调整理由和路标全部改用新起点；看跌门槛从“再跌 0.48%”变成“再跌 1.5% 以上”，所以看跌不再是主情景，主情景换成震荡。五，下周的概率不变（22 / 48 / 30 → 21 / 47 / 32 是草稿原有的变动），只把界线写成我的判断。情景名按新的 Direction call 用 看涨 / 震荡 / 看跌；Instructions 的 Language 一条仍写“牛市、震荡、熊市”，两处不一致，我按更新的 Direction call 写，请 Will 决定是否统一。

<details>
<summary>Sources</summary>

- Data Snapshot 2026-12-08（Google Sheet，12/7 18:05 ET）：S&P 500、Nasdaq、VIX、TNX、NVDA、ORCL、SPLV、DXY
- News Summary 2026-12-08（Jin10，12/7 00:20–17:45 ET）：标 (Jin10) 的条目、FedWatch 17:03 读数、油价结算初值、Dow
- watchlist 2026-12-08（12/7 18:12 ET）：FactSet 数字和 CY2027 EPS $427.70、capex 和云数字、CoreWeave、Oracle CDS 12/4、SoftBank、STT GDC、ZanKore、OpenAI、Anthropic、Nvidia 担保和 NT 10-Q、Taiwan 收入占比、拨款、TokenPost FedWatch 早盘
- [The Company Chronicle：12/7 收盘](https://thecompanychronicle.com/story/stocks-close-sp500-down-1-percent-tesla-10-percent-nvidia-5-8-percent-december-7-2026)：板块、RSP / SPY、Russell 2000
- [FXBrokerTrust：12/7 收盘](https://www.fxbrokertrust.com/insights/us-stocks-fall-monday-nasdaq-down-149-teslaspacex-merger-talks-end)：涨跌家数、大型股涨跌
- [The Library（AP）](https://thelibraryestate.com/united-states-markets-closing-report-nasdaq-falls-1-5-as-tesla-and-chipmakers-slide-ahead-of-the-fed-dec-7-2026/)：费城半导体 −3.96%（未能核对）
- [StockTitan 12/7](https://stocktitan.net/articles/stock-market-today-live-december-7-2026)：Micron、SanDisk、CoreWeave 收盘
- [Unusual Whales：12/7 收盘稿](https://unusualwhales.com/news/stock-market-close-tesla-spacex-talks-end-nvidia-2026-12-07)（经审计）：板块、医疗持平
- [CalculatorAI：Nvidia 权重](https://calculatorai.app/blog/how-much-of-the-sp-500-is-nvidia)：6.30%（11/10）；[Trefis](https://www.trefis.com/articles/624815/nvidia-is-6-1-of-your-s-p-500-fund-what-is-your-number/2026-11-13)：6.1%（11/13）
- [StockAnalysis：neocloud capex 预测下调](https://stockanalysis.com/news/neocloud-spending-forecast-cut-40-percent/)（经 watchlist）
- [Unusual Whales：JPMorgan 下调 GE Vernova](https://unusualwhales.com/news/ge-vernova-stock-falls-jpmorgan-downgrade-power-orders-peak-2026-12-07)
- [TIKR：网络安全股下跌](https://www.tikr.com/blog/zscaler-sinks-7-as-crowdstrike-slides-8-and-the-cybersecurity-rally-fades)
- [Toll Brothers 8-K Ex.99.1（12/7）](https://www.sec.gov/Archives/edgar/data/0000794170/000079417026000118/tol-10312026x8kexh991.htm)；[TokenPost（17:05 ET）](https://www.tokenpost.com/news/business/70720)；[Investing.com：Toll Brothers](https://www.investing.com/news/earnings/toll-brothers-stock-sinks-9-on-eps-miss-despite-revenue-beat-5072038)；[GuruFocus：Toll Brothers 指引](https://www.gurufocus.com/news/9243230/toll-brothers-tol-shares-fall-after-q4-miss-and-weak-2027-delivery-guidance)
- [Eli Lilly 8-K（12/7）](https://www.sec.gov/Archives/edgar/data/0000059478/000005947826000127/lly-20261207.htm)：股息和回购；[GuruFocus 经 TradingView](https://www.tradingview.com/news/gurufocus:4fa858275094b:0-eli-lilly-stocks-move-lower-despite-retatrutide-beating-zepbound-head-to-head/)：TRIUMPH-5 数据和早盘股价
- [NY Fed Survey of Consumer Expectations（12/7 发布）](https://www.newyorkfed.org/newsevents/news/research/2026/20261207)：通胀预期、失业概率、股价预期；[The Company Chronicle（11:40 ET）](https://thecompanychronicle.com/story/ny-fed-inflation-expectations-fall-3-5-percent-job-loss-fears-15-4-fed-hike-week-december-7-2026)
- [Wisevoter：3 年期标售（14:15 ET）](https://wisevoter.com/world/us/2026/12/07/treasury-sells-58-billion-three-year-notes)；[Helious：3 年期标售](https://helious.io/news/auc-91282CSB8-2026-12-07/3-year-note-auction-strong)
- [Investing.com：12/8 财报名单和共识](https://www.investing.com/news/stock-market-news/synopsys-autozone-lululemon-and-more-set-to-report-earnings-tuesday-93CH-5071626)
- [Synopsys 8/26 指引（SEC）](https://www.sec.gov/Archives/edgar/data/0000883241/000119312526368620/d157153dex991.htm)
- [Broadcom 9/2 指引（SEC）](https://www.sec.gov/Archives/edgar/data/0001730168/000173016826000076/avgo-08022026x8kxex99.htm)；[Gotrade](https://www.heygotrade.com/en/news/broadcom-earnings-preview-ai-revenue-guidance/)；[Admirals](https://admiralmarkets.com/analytics/traders-blog/broadcom-adobe-earnings-december-9-2026)
- [Fed H.15（12/7 发布）](https://www.federalreserve.gov/releases/h15/)：2 年期、10 年期、real yield（到 12/4）
- [FRED：high yield OAS](https://fred.stlouisfed.org/series/BAMLH0A0HYM2)（到 12/4）
- [Fed G.19](https://www.federalreserve.gov/Releases/G19/current/g19.pdf)：这次读到的是 12/7 06:48 ET 缓存的 11/6 版（9 月数据），12/7 版没读到，10 月消费信贷没能核实
- [Reuters 经 The Star：Oracle CDS 12/4](https://www.thestar.com.my/tech/tech-news/2026/12/05/oracle039s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high)；[SYZ 博客：AI 相关 CDS](https://blog.syzgroup.com/syz-the-moment/jensen-is-back.-but-credit-markets-still-see-cracks-in-the-ai-trade)；[Tilt](https://tilt.now/news/story/2026-12-07-oracles-5-year-cds-hits-record-399-7-bps-as-ai-credit-risk-3rbzcbjeyqfnhebfyswvo6rs4)（后两者都未确认）
- [House Foreign Affairs：Teter 作证记录](https://foreignaffairs.house.gov/news/press-releases/chairmen-mast-and-moolenaar-release-complete-transcript-of-tim-teter-transcribed-interview)；[NVIDIA NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)（经 watchlist 和昨天报告）
- [CME：12/4 FedWatch 94.6%](https://www.cmegroup.com/videos/2026/12/04/a-94-6-hike-probability-sets-the-stage-for-the-fed-and-cpi-12-.html)；[TokenPost：FedWatch 早盘](https://www.tokenpost.com/news/investing/70339)（经 watchlist）
- [Morningstar 转载 Dow Jones：Consumer Price Index Seen Down 0.1% Over Month（12/4 14:15 ET）](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)：WSJ 调查原文，核心 +0.3%；[Wisevoter：CPI 共识（14:36 ET）](https://wisevoter.com/world/us/2026/12/07/november-cpi-release-december-2026)（核心 +0.2% 的转述与原文不符）；[fattail.ai：各家 CPI 预测（12/7）](https://fattail.ai/november-cpi-forecast-2026/)；[Continuum Economics（12/5 更新）](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)；[economyfacts：Cleveland Fed nowcast（12/7）](https://economyfacts.us/nowcast/inflation)
- [Crypto Briefing：S&P 500 futures hold flat（12/7 20:23 ET）](https://cryptobriefing.com/sp-500-futures-flat-nvidia-tech-selloff/)：晚间期货（引 CNBC，无点位）；[Reuters 经 Kitco（12/7 08:54 ET）](https://www.kitco.com/news/off-the-wire/2026-12-07/stocks-fall-nvidia-earnings-fed-meeting)：早盘期货、Nvidia 10-Q 期限
- [AAII 调查结果表](https://www.aaii.com/sentimentsurvey/sent_results)
- [经济日历 economyfacts](https://economyfacts.us/calendar/2026-12)；[useconomybrief](https://www.useconomybrief.com/economic-release-calendar-december-2026/)（BLS 日程页打不开，PPI、零售销售日期来自这两个二手日历）
- [thisnewsroom：拨款](https://thisnewsroom.com/government-shutdown-deadline-dec-11/)；[The Hill：Raskin](https://thehill.com/homenews/house/6264365-raskin-investigates-musk-qts-ndas/)（只见标题，经 watchlist）；[Reuters/Al-Monitor](https://www.al-monitor.com/originals/2026/12/vance-us-not-major-combat-operations-iran-after-downed-jet-near-hormuz-strait)；[Reuters 经 Korea Times](https://www.koreatimes.co.kr/world/20261208/vance-us-not-in-major-combat-with-iran-after-jet-downed-near-hormuz)（经审计）
- Weekly Report 2026-W49；`Reports/2026-12-07/US Market Report.md` 及其审计和 Source Notes：上周概率、昨天判断、Broadcom 下季共识 $37.3B
- 审计：`Drafts/2026-12-08/US/US Market Report Audit.md`；来源核对细节：`Drafts/2026-12-08/US/US Source Notes.md`

没查到：今晚指数期货的具体点位（只有“基本没变”的文字描述）；12/7 的 2 年期收盘和 high yield 利差；FactSet 12/4 版增长率和最新 forward P/E；Oracle CDS 12/7 的可靠读数；10 月消费信贷的官方数字；费城半导体收盘和涨跌家数的第二来源。

</details>

Status: complete
