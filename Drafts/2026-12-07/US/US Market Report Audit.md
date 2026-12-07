# US Market Report Audit - 2026-12-07

审计对象：`Drafts/2026-12-07/US/US Market Report - Draft.md`（S3 重跑版，12/7 01:11 ET 提交，Status: complete）。对照材料：`Drafts/2026-12-07/Data Snapshot.md`（12/6 22:08 ET 读取）、`Drafts/2026-12-07/News Summary.md`（窗口到 12/6 22:45 ET）、`Instructions/US Market Report Instructions.md`、`Instructions/Getting Market Data Instructions.md`，以及下面列出的英文原始来源。审计开始于 2026-12-07 03:08 ET。

日期说明：D = 2026-12-07（周一），美股正常交易；报告覆盖的最后一次收盘是 12/4（周五），12/5–12/6 周末休市，不存在休市处理问题。这是重跑：12/6 21:13 ET 已有一份审计，但它审的是 21:02 ET 的旧版草稿；草稿已在 01:11 ET 重写，所以本文件用对新版草稿的审计替换旧审计。

## 结论：修改后通过

数字本身很干净：抽查 20 多项数字和日期，收盘价、Nvidia NT 10-Q 内容、Oracle CDS、FactSet EPS、油价结算、Fed 和 CPI 日程、财报日期都和英文原始来源对得上，算术也都对。问题在三处会改变判断的地方：

1. **漏了周日晚最重要的新闻。** 草稿两次说“台湾 −5% 没查到原因”，但原因就在草稿自己引用的 Nvidia NT 10-Q 里：Nvidia 正在“re-evaluating certain shipments of controlled products in Taiwan for compliance with U.S. rules and regulations, and any associated accounting, financial reporting and control implications”。Bloomberg、Investing.com 都把台湾 −5%、TSMC −4~5% 归因于此。这会改变“重要新闻”的选择、Nvidia 驱动因素的箭头和“我的看法”里的一条底线。
2. **期货读数过时，结论方向反了。** 草稿据金十 21:15 ET 的“S&P 期货持平、Nasdaq 期货 +0.1%”，写“上一版担心的周一大幅低开现在没有证据”，还把这一条作为熊市概率从 38% 降回 36% 的主要理由。英文来源在草稿写作前后都显示期货是跌的：Bloomberg 12/6 20:33 ET S&P 期货 −0.2%；Newsquawk 12/7 01:10 ET “US equity futures are lower, but off worst levels”；Yahoo/Investing.com 约 01:46 ET 的行情 S&P 期货 −0.44%、Nasdaq 期货 −0.87%。
3. **FedWatch 误读。** 96.6% 不是周末新升上去的，12/4 收盘后英文来源已是 96.6%；周日 17:03 ET 的读数在 CME 18:00 重新开盘之前，就是周五的最后读数。草稿把它当作“比周五略高”的理由之一。

这三处修好后，Nvidia 驱动因素应改 🔺，本周熊市概率应重新评估（见下）。其他内容可以保留。

## 好的地方

- **数字诚实、标注清楚。** 每个金十条目都标 (Jin10)；DXY 105.04 明确写“周日晚实时报价，不是收盘”；Oracle CDS 384.87bp 标“盘中”（BigGo 的发布时间 12/4 11:55 ET 证明确是盘中）；没读到的写“没查到”。保留。
- **自己发现并解决来源冲突。** 金十的 S&P 收盘 7,297.03 和 Sheet 的 7,297.07 不一致，草稿用 Sheet；英文来源（Reuters 经 Yahoo、The Company Chronicle）都是 7,297.07，草稿选对了。Adobe 财报日期，草稿用 Stocktitan 的 12/9 而不是周报的 12/8，Adobe 自己的公告也是 12/9，草稿对、周报错。
- **市场基本面写得最深。** 1a 把 FactSet CY2027 EPS $427.70 换算成 17.06 倍和 3–5% 下调后的 17.6–18.0 倍，这是可以打分的估值锚；1b 区分“供给端仍强、需求端被质疑”、Jalapeño 是“份额问题不是收入问题”，都是真分析。保留。
- **概率有起点、有调整、有路标。** “为什么是这些概率”从普通周的分布出发再调整；路标给了具体的升降幅度（例如 Brent 过 $100 熊市 +5–10 点）。事件表的阈值大多是数字，周报可以直接打分。
- **利益声明。** OpenAI 和 NSA 两处都主动说明 Anthropic 的利益关系，并给出外部检验标准。保留。
- **结构符合 Instructions。** 五个必需驱动因素在结论里各有一条，市场基本面在最前且四部分写满；本周展望全版、下周展望短版，符合“五天都还在前面”。

## 审计发现

### 错误

**E1. 周日晚美股期货：用了过时读数，结论反了（影响一句话总结、1d、本周展望）**
- 原文：一句话总结“Nasdaq 期货 20:05 ET 一度 −1%，到 21:15 回到 +0.1%，S&P 500 期货持平 (Jin10)，所以上一版担心的‘周一大幅低开’现在没有证据”；本周展望“为什么变了（1）上一版加的‘低开’因素去掉了”；“今天的调整：……现在这个依据没有了”。
- 证据：
  - Bloomberg 经 Swissinfo（12/7 10:33 东京时间 = 12/6 20:33 ET）：“S&P 500 futures fell 0.2%”，Nasdaq 100 期货 −0.3%，“Stocks Drop With Nasdaq Futures”。[Swissinfo](https://www.swissinfo.ch/eng/stocks-drop-with-nasdaq-futures,-bitcoin-steady:-markets-wrap/92497430)
  - Newsquawk 欧洲开盘前瞻，快照时间 12/7 01:10 ET：“US equity futures are lower, but off worst levels”。[Newsquawk via StockNow](https://stocknow.ai/en/breaking-news/j4n8v1tj7zjoulgq6zr608x7/newsquawk-daily-european-opening-news-7th-december-2026)
  - Yahoo Finance 页面（Investing.com 文章，12/7 06:23 UTC 发布，页面行情约 01:46 ET 抓取，行情条本身没有时间戳）：S&P 500 期货 7,272.50（−0.44%），Nasdaq 期货 26,704.00（−0.87%），Dow 期货 50,625（−0.36%）。[Yahoo](https://finance.yahoo.com/markets/stocks/articles/taiwan-stocks-slide-nvidia-reviews-062338674.html)
  - FX Leaders 12/7 标题：“Dow Futures Slip as AI Trade Faces Fresh Scrutiny, Bonds Retreat”（正文没读到）。
- 对结论的影响：草稿把熊市从上一版的 38% 降回 36%，主要理由就是“低开因素没了”。按草稿自己的逻辑，这个理由不成立。S&P 期货 −0.44% 意味着本周起点已经走掉熊市线（−1.5%）距离的约三成。
- 修改：S5 写最终报告前，从英文来源读一个带时间戳的最新期货读数（例如 Reuters/Bloomberg 的亚洲盘或欧洲盘综述），替换 21:15 的金十读数，并标出读数时间。如果 S&P 期货仍在 −0.3% 或更低，删掉“低开没有证据”这句话，把“为什么变了”第（1）条改成“低开信号仍在（S&P 期货约 −0.4%，时间）”，熊市概率回到上一版的 38% 左右，震荡相应下调。如果期货确实回到 ±0.1%，保留 36%，但要用英文来源和时间戳支撑。

**E2. FedWatch：把周五的读数当成周末的变化（影响 3. 利率与 Fed、本周展望第（4）条）**
- 原文：“CME FedWatch（(Jin10)，12/6 17:03 ET）：12/9 加 25bp 96.6%（12/4 是 94.6%，经 watchlist 引 GazeWire）”；“箭头标 ➖：12 月的概率只高了约 2 个百分点”；本周展望“（4）12/9 加息概率 96.6%，比周五略高”。
- 证据：TradingKey 12/4 16:17 发布的 FOMC 前瞻已经写 CME FedWatch 25bp 96.6%、50bp 3.4%，1 月 27 日目标 4.25–4.50% 的概率 65.5%、4.50–4.75% 2.3%，和金十周日 17:03 的数字完全一样。[TradingKey](https://www.tradingkey.com/analysis/commodities/metal/262335505-us-december-fomc-preview-weak-payrolls-fed-hike-expectations-gold-tradingkey) Admirals 引 CNBC，12/4 早上（非农前）是 91.5%。[Admirals](https://admiralmarkets.com/education/articles/fundamental-analysys/warsh-press-conference-preview-december-9-2026) CME 期货周日 18:00 ET 才重新开盘，17:03 的读数只能是周五的最后读数。94.6% 是周五某个盘中时刻的读数，和 96.6% 的差是周五盘中的变化，不是周末的变化。
- 对结论的影响：小。它是本周概率调整的四条理由之一，删掉后熊市 +1 的理由更少。
- 修改：改成“CME FedWatch 12/4 收盘后：25bp 96.6%、50bp 3.4%（TradingKey 12/4；金十 12/6 17:03 ET 读到的数字相同，CME 期货当时还没开盘）；非农前约 91.5%（CNBC 经 Admirals）”。删掉“比周五略高”和“只高了约 2 个百分点”。箭头 ➖ 保留，理由改为“周末没有新的定价”。另外，Bloomberg 12/7 说掉期“still fully price in a quarter-point increase this week, followed by at least two more hikes next year”，非农前是“nearly four increases in total”，可以作为“市场只削减了 2027 年押注”这句话的英文来源。[Swissinfo](https://www.swissinfo.ch/eng/stocks-drop-with-nasdaq-futures,-bitcoin-steady:-markets-wrap/92497430)

**E3. Nvidia 季度报告不是“被撤回”（1a、2.、重要新闻解读）**
- 原文：“被撤回的季度报告必须在周三前重交 (Jin10)”；“Nvidia 因内部控制存在‘重大缺陷’而撤回的季度报告”。
- 证据：Nvidia 12/4 提交的是 Form 12b-25（NT 10-Q），fiscal Q3（截至 10/25）的 10-Q 从未提交过，所以谈不上撤回；文件说“intends to file its Form 10-Q within the extension period”，没有写具体日期。12/9 是 40 天期限（10/25 + 40 = 12/4）加 5 天宽限推算出来的，草稿 1a 的“新期限 12/9”这个结论是对的。[SEC NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)
- 对结论的影响：不改变判断，但“撤回”暗示已发布的财报有问题，而文件明确说内控缺陷“did not result in a misstatement”。
- 修改：两处都改成“延迟提交的 fiscal Q3 10-Q（NT 10-Q，12/4），按 5 天宽限推算最晚 12/9；文件只说会在宽限期内提交，没写日期”。金十的“撤回”不要沿用。

**E4. 熊市线四舍五入（本周展望）**
- 原文：熊市线 7,187.62。
- 证据：7,297.07 × 0.985 = 7,187.614，四舍五入是 7,187.61。牛市线 7,297.07 × 1.015 = 7,406.526 → 7,406.53，正确。
- 影响：只有收盘恰好落在 7,187.614 到 7,187.62 之间才会判错，几乎不可能，但打分用的线应该精确。
- 修改：熊市线改为 7,187.61（摘要、情景表两处）。

### 遗漏

**O1. Nvidia 自己披露在复查台湾的管制产品出货，台股因此 −5%（影响重要新闻、我的看法、2. Nvidia 治理、本周展望）**
- 原文：“我的看法”写“不要把周日晚台湾的 −5% 当成熊市证据，因为我没查到原因，也没有之后的读数”；“未取得的数据：台湾加权指数 20:13 之后的读数和下跌原因”。1a 详细引用了 NT 10-Q，但漏了同一份文件的 “Additional Reviews” 一节。
- 证据：
  - NT 10-Q（12/4）原文：“NVIDIA is re-evaluating certain shipments of controlled products in Taiwan for compliance with U.S. rules and regulations, and any associated accounting, financial reporting and control implications.” 同一节还说正在“re-evaluating and reviewing its disclosures following recent hearings before U.S. Congressional committees”。文件还说董事会调查在审查“whether there have been violations of export control rules”。[SEC NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)
  - Bloomberg 经 Taipei Times（12/6）：“Nvidia flags Taiwan chip shipments in compliance review”；Nvidia 来自台湾总部客户的收入 $30.3B，占总销售 $115.8B 的四分之一以上。[Taipei Times](https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960)
  - Investing.com 经 Yahoo（12/7 06:23 UTC）：“The Taiwan Weighted index fell 4.7% to 39,037.46, after losing as much as 5% earlier in the session”，TSMC −4.4%；TrendForce 把 2027 年 AI 服务器出货增速预测从 36% 下调到约 30%。[Yahoo](https://finance.yahoo.com/markets/stocks/articles/taiwan-stocks-slide-nvidia-reviews-062338674.html) SBS 报台股收 38,886.28（−5.07%），TSMC −5.31%（SBS 转引其他门户，作为第二读数）。[SBS](https://news.sbs.co.kr/english/article.do?news_id=N1008881443) Bloomberg 12/7 标题：“Taiwan Stocks Tumble 5% as Nvidia Reviews Chip Shipments”。[Bloomberg](https://www.bloomberg.com/news/articles/2026-12-07/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments)
  - 华硕、仁宝否认“暂停出货”（草稿第 2 节已有这条，金十），Asia Daily 也报了否认，但没有给出最初传闻的来源。[Asia Daily](https://asiadaily.org/news/22337/)
  - 台股 13:30 台北时间收盘，即 00:30 ET，在草稿写作（约 01:07 ET）之前，收盘读数当时已经有了。12/6 21:13 的旧审计也已指出原因，重跑版没有采纳。
- 对结论的影响：大。（1）这使台湾 −5% 不再是“原因不明的噪音”，而是 Nvidia 出口合规问题第一次传导到供应链价格：TSMC 是 S&P 权重股（ADR）的上游，Nvidia 四分之一以上收入来自台湾总部客户。（2）它把出口合规问题和会计、财报、内控直接挂钩，这正是 12/9 10-Q 的风险所在，草稿 2. 节“刑事风险下降、内控风险没变”的判断需要加上“出口合规可能影响收入确认”这一层。（3）Blanche 的“没有证据”和这条一起看，市场的投票（台股 −5%、Nvidia 夜盘 −1%+、期货下跌）比草稿写的更清楚。
- 修改：
  - 今日速览“重要新闻”换成这一条：“Nvidia 在 12/4 的 NT 10-Q 里披露正在复查台湾的管制产品出货是否合规，并评估对会计和内控的影响；台股 12/7 收跌约 5%（38,886–39,037），TSMC −4~5%（Investing.com、SBS）。”解读一句：出口合规问题第一次压到供应链，10-Q 风险从“治理”扩大到“收入和出口”。Blanche 的表态降为第 2 条。
  - “我的看法”删掉“我没查到原因”那条底线，改为如何看这条新闻。
  - 1a 的 NT 10-Q 段落补上 “Additional Reviews” 的原文。
  - 2. Nvidia 治理与监管：箭头由 ➖ 改为 🔺；“我错了，如果”加一条：“10-Q 披露台湾出货复查没有影响收入确认”。
  - 市场段落里台湾那行改成收盘读数和来源；未取得数据清单删掉这一项。
  - 本周展望“为什么变了”加上这一条，作为维持或上调熊市的理由。

**O2. 美元兑日元站上 160（影响“其他驱动因素的处理”、5. 信用与资金）**
- 原文：“日元、BoJ、美元……目前没有数据表明它在推动价格”。
- 证据：Bloomberg 经 Swissinfo，12/7 10:33 东京时间：USD/JPY “little changed at 160.85 per dollar”；Newsquawk 12/7 01:10 ET：“USD/JPY is firmly above the 160.00 handle”。
- 对结论的影响：中低。日元在 160 以上、BoJ 12/17–18 预计加息，这是草稿自己提的 carry trade 旁路的实际读数；单凭它不改变概率，但“没有数据”的说法不对。
- 修改：在“其他驱动因素的处理”里补“USD/JPY 160.85（12/7 东京早盘，Bloomberg）”，并在路标里加一条，例如“USD/JPY 一周内跌破 155（日元急升）视为 carry trade 平仓信号”。阈值是我的建议，不是来源给的。

**O3. 政府拨款：12/2 之后的进展有英文来源（6. 政策与地缘、事件表 12/11）**
- 原文：“12/2 之后的进展没查到”。
- 证据：NewsLantern 12/7 转述 ABC7 WJLA：12/11 到期，12/12 起停摆；12 个 FY2027 拨款法案一个都没成法；主要卡点仍是 Democrats 要求限制伊朗战争经费（Van Hollen 等 11/12 联合声明）；白宫的修改清单要 $5B 给 Golden Dome；预测市场目前不预期停摆，但没有协议；参议院需要至少 7 票 Democrats。[NewsLantern](https://newslantern.com/news/26925/2026-12-07/congress-faces-december-11-shutdown-deadline-as-iran-war-funding) 注意这是聚合转述，最好找 WJLA 或 The Hill 原文。
- 对结论的影响：小。事件表“谈判破裂，12/12 起关门”这一档的概率有了依据（预测市场不预期）。
- 修改：替换“12/2 之后的进展没查到”，写上 12/7 的状态和来源。

**O4. 可以补的英文来源（降低对金十的依赖）**
- SoftBank 5 年期 CDS 约 585bp（as of 12/5）、2009 年 8 月以来最高、11/25 破 500bp：Phemex（12/7）和 Wisevoter（12/6 21:14 ET，转引 TokenPost）都有，mlq.ai 的标题称来自 Bloomberg（该页没读到）。[Phemex](https://phemex.com/news/article/softbank-credit-risk-hits-highest-since-2009-as-openai-growth-concerns-mount-105846)、[Wisevoter](https://wisevoter.com/world/2026/12/07/softbank-cds-spread-highest-since-2009)。草稿写“SoftBank 的 585bp 英文没核实”，可改为引这两条，但注明是二手转述、原始数据来源未见。
- Blanche “no evidence”：Bloomberg 12/7（经 Swissinfo）写“The Justice Department’s Todd Blanche said it has ‘no evidence’ the company or Huang committed crimes”；Newsquawk 12/7 同样。草稿写“12/6 原话没核实”，可改为引这两条。
- 12/4 Brent 结算 91.63、WTI 83.15：Newsquawk 标题“CRUDE WRAP: WTI (F7) SETTLES USD 1.21 LOWER AT 83.15/BBL; BRENT (G7) SETTLES USD 1.31 LOWER AT 91.63/BBL”。[Newsquawk](https://www.newsquawk.com/headlines/crude-wrap-wti-f7-settles-usd-121-lower-at-8315bbl) 草稿 Brent 只标 (Jin10)，可改用这个英文来源。

### 弱点

**W1. SoftBank 和 Oracle 的“周末新信号”其实是周五的市场状态（影响 1.、5.、本周展望）**
- 原文：“周末没有回答其中任何一个，只是又添了两个信用信号”；“Oracle 2031 年债 12/4 是 8.47%……所以 8.55% 说明周末这个数还在上升”；本周展望“（3）新增的信用信号偏负面……熊市 +1”。
- 证据：SoftBank 的 585bp 标的是“截至 12/5 上午”，东京 12/5 周六上午 = 纽约 12/4 周五晚，CDS 周末不交易，这是周五的收盘状态。美国公司债周末也不交易，8.55% 不可能是“周末还在上升”；我没找到任何英文来源给出 Oracle 2031 年债 8.55%，能核实的最新读数是 Tradeweb 12/4 的 8.47%（2036 年债 8.91%，2050 年债 8.729%）。[Kotak Neo](https://www.kotakneo.com/news/global-markets/oracles-five-year-cds-widens-to-a-record-high-of-384-87-bps-as-2031-bond-yield-hits-8-47-percent-on-openai-concerns/)、[BigGo](https://finance.biggo.com/news/a0813873-86e5-49f8-859f-4c99625a2014) 8.55% 可能是另一只 2031 年债，或者是周五更晚的读数。
- 对结论的影响：小到中。这两条对报告是新信息，但市场在 12/4 收盘时已经看到了，所以不应作为“收盘后新增的负面信息”来调概率。草稿真正的新信息是 O1（台湾）和 E1（期货），它们恰好被漏掉或读错了。
- 修改：把“周末又添了两个信用信号”改为“周末的报道补充了周五信用市场的状态：SoftBank CDS 约 585bp（12/4 收盘状态）”；删掉“8.55% 说明周末这个数还在上升”，改为“金十称 2031 年债约 8.55%，英文来源没找到，最后可核实的是 8.47%（Tradeweb，12/4）”；本周展望第（3）条的理由换成 O1 和 E1。

**W2. 1. 市场基本面开头说“今天是休市日”**
- 原文：“这是对 Will 的 S&P 500 最重要的驱动因素，今天是休市日，但这一节照常写满。”
- 证据：D = 12/7 周一正常交易，休市的是周日 12/6。
- 修改：改为“周末休市、没有新收盘价，但这一节照常写满”。

**W3. 手机阅读：段落过长**
- 1b“今天变了什么”一条塞了 9 个数据点（capex、云增速、积压订单、Jalapeño、Colossus 2、HBM、IDC、三星基板），6. 政策与地缘“市场押注什么”一条混了油价、汽油、拨款、农业法案。手机上很难找到结论。
- 修改：1b 拆成“确认没变的”（capex、云、积压订单）和“周末新信息”（Jalapeño、Colossus、存储）两条；6. 把农业法案删掉（草稿自己说“与大盘无关”，按 Instructions 的“Cut filler”应删）。

**W4. 1d 波动率的判断依赖了 E1 的过时读数**
- 原文：“周一开盘 VIX 没有明显的跳升依据”；“我只看 21:15 之后的方向”。
- 证据：21:15 之后的方向（见 E1）是向下的。
- 修改：随 E1 一起改；如果期货仍在 −0.4% 左右，写“VIX 周一可能小幅上行，但离 30 还远”。

## 来源核对

| 日期 | 指标 | 来源 | 结果 | 证据链接 |
| --- | --- | --- | --- | --- |
| 12/4 | S&P 500 收 7,297.07（−1.47%） | The Company Chronicle；Reuters 经 Yahoo | match（金十 7,297.03 是源错） | [Company Chronicle](https://thecompanychronicle.com/story/stocks-close-openai-nvidia-nasdaq-chips-slide-sp-500-flat-week-december-4-2026) |
| 12/4 | Nasdaq 24,186.78（−2.37%）、Dow 50,760.79（−0.77%）、VIX 21.67（+17.39%） | 同上 | match | [Yahoo/Reuters](https://finance.yahoo.com/technology/ai/articles/wall-st-futures-retreat-openai-103740450.html) |
| 12/4 | NVDA 138.81（−7.8%）、ORCL 97.52（−9.4%）、AVGO −7.8%、SOX −6.4% | The Company Chronicle；Nacionale（ORCL −9.44%） | match | [Company Chronicle](https://thecompanychronicle.com/story/stocks-close-openai-nvidia-nasdaq-chips-slide-sp-500-flat-week-december-4-2026) |
| 12/4 | Nvidia NT 10-Q：material weakness、“tone at the top”、10-K ICFR 结论和 PwC 意见不再可依赖、无重述 | SEC | match | [SEC](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm) |
| 12/4 | Nvidia NT 10-Q：台湾管制产品出货复查 | SEC；Taipei Times（Bloomberg） | agent misread（漏读同一份文件，见 O1） | [Taipei Times](https://www.taipeitimes.com/News/front/archives/2026/12/06/2003868960) |
| 12/4 | “被撤回的季度报告” | SEC | source wrong（金十用词；10-Q 未提交过，见 E3） | [SEC](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm) |
| 12/7 | 台湾加权指数和原因 | Investing.com 经 Yahoo；SBS；Bloomberg 标题 | agent misread（草稿写没查到，见 O1） | [Yahoo](https://finance.yahoo.com/markets/stocks/articles/taiwan-stocks-slide-nvidia-reviews-062338674.html) |
| 12/6–12/7 | 美股期货 | Bloomberg 经 Swissinfo（20:33 ET）；Newsquawk（01:10 ET）；Yahoo 行情（约 01:46 ET） | source wrong（金十 21:15 读数已过时，见 E1） | [Swissinfo](https://www.swissinfo.ch/eng/stocks-drop-with-nasdaq-futures,-bitcoin-steady:-markets-wrap/92497430) |
| 12/4 | FedWatch 12 月 25bp 96.6%、50bp 3.4%；1 月 65.5% / 2.3% | TradingKey 12/4 16:17 | 数字 match；“比周五高”是 agent misread（见 E2） | [TradingKey](https://www.tradingkey.com/analysis/commodities/metal/262335505-us-december-fomc-preview-weak-payrolls-fed-hike-expectations-gold-tradingkey) |
| 12/4 | 联邦基金 3.75–4.00%；FOMC 12/8–9，14:00 声明、14:30 记者会 | Admirals | match | [Admirals](https://admiralmarkets.com/education/articles/fundamental-analysys/warsh-press-conference-preview-december-9-2026) |
| 12/10 | 11 月 CPI 8:30 ET | BLS 12 月日程 | match | [BLS](https://www.bls.gov/schedule/2026/12_sched_list.htm) |
| 12/4 | 非农 −6,000（预期约 +9 万）、失业率 4.0%、时薪 +0.2% | TradingKey；Admirals；Company Chronicle | match（参与率 61.8% 没查） | [TradingKey](https://www.tradingkey.com/analysis/commodities/metal/262335505-us-december-fomc-preview-weak-payrolls-fed-hike-expectations-gold-tradingkey) |
| 12/4 | Oracle 5 年 CDS 384.87bp（+21.27bp，Markit，盘中）；2031 年债 8.47%、2036 年债 8.91%；BBB− | Kotak Neo；BigGo | match | [BigGo](https://finance.biggo.com/news/a0813873-86e5-49f8-859f-4c99625a2014) |
| 12/6 | Oracle 2031 年债约 8.55% | 只有金十 | 没找到英文来源；“周末上升”的推论不成立（见 W1） | — |
| 12/5 | SoftBank 5 年 CDS 约 585bp，2009 年 8 月以来最高 | Phemex；Wisevoter | match（二手转述） | [Phemex](https://phemex.com/news/article/softbank-credit-risk-hits-highest-since-2009-as-openai-growth-concerns-mount-105846) |
| 11 月底 | OpenAI 年化收入约 $50B，两个月持平，比 Q4 目标低近 20% | Kotak Neo；Company Chronicle（转 WSJ/Fortune） | match | [Kotak Neo](https://www.kotakneo.com/news/global-markets/oracles-five-year-cds-widens-to-a-record-high-of-384-87-bps-as-2031-bond-yield-hits-8-47-percent-on-openai-concerns/) |
| 12/3 | FactSet CY2027 自下而上 EPS $427.70 | FactSet Insight 12/4 | match | [FactSet](https://insight.factset.com/are-industry-analysts-overestimating-sp-500-eps-for-2027) |
| 12/4 | WTI 结算 83.15、Brent 结算 91.63 | Newsquawk 标题 | match | [Newsquawk](https://www.newsquawk.com/headlines/crude-wrap-wti-f7-settles-usd-121-lower-at-8315bbl) |
| 12/9 | Broadcom 财报日；Adobe 财报日 | Broadcom IR；Adobe 公告（Finviz） | match（周报写的 Adobe 12/8 是错的） | [Broadcom](https://finviz.com/news/418980/broadcom-inc-to-announce-fourth-quarter-and-fiscal-year-2026-financial-results-on-wednesday-december-9-2026)、[Adobe](https://finviz.com/news/428037/adobe-to-announce-q4-fy2026-earnings-results-on-dec-9-2026) |
| 12/6 | Blanche：“no evidence” | Bloomberg 经 Swissinfo；Newsquawk | match | [Swissinfo](https://www.swissinfo.ch/eng/stocks-drop-with-nasdaq-futures,-bitcoin-steady:-markets-wrap/92497430) |
| 12/11 | 政府拨款到期 | NewsLantern（转 WJLA） | match（进展可补，见 O3） | [NewsLantern](https://newslantern.com/news/26925/2026-12-07/congress-faces-december-11-shutdown-deadline-as-iran-war-funding) |
| 12/4 | 算术：牛市线 7,406.53；17.06 倍；距 10/6 高点 −6.7%；Nvidia 夜盘 −1.3%；Brent +0.8%；VIX 前收 18.46；21.67/√52 ≈ 3.0% | 自己重算 | match，只有熊市线应为 7,187.61（见 E4） | — |

## 本次没查到的和局限

- 没核实：劳动参与率 61.8%；high yield 利差 3.48%（FRED，12/3；FRED 图页这次读不出数值）；10 年期 TIPS real yield 和 2 年期收益率（草稿写没查到；我只找到 Finimize 12/4 09:35 ET 的盘中 2 年期 4.813%，不是收盘，不建议使用；S5 可以试 Treasury.gov 的 Daily Par Yield Curve）；AAII、SPLV 全周涨跌；Stocktitan 的 EPS 共识数字；CoreWeave、STT GDC、ZanKore、BCRED 等经 watchlist 转引的条目；NSA、网络攻击等金十条目。
- Bloomberg、Investing.com 正文、CNBC 直播页、The Hill 原文没读到（站点拒绝或出错），相关事实用的是转载或聚合页，已在上面注明。
- Yahoo 页面的期货行情条没有时间戳，我按页面“距开盘 7h44m”推断为约 01:46 ET，可能更早；E1 的结论另有 Bloomberg 和 Newsquawk 两个带时间的来源支撑。
- 审计于 12/7 03:08 ET 开始，期货和亚洲盘都还在交易，E1 的读数到 S5 运行时（4:07 ET）可能已经变了，所以修改建议是“重新读一个带时间戳的读数”，而不是直接用我的数字。

Status: complete
