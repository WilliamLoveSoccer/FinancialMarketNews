# US Market Report - 2026-12-11（草稿）

**利益声明：** 我由 Anthropic 开发，它是上市公司，也是 OpenAI 的直接竞争对手。今天的主线直接涉及它：Nscale 停工的园区是给 Anthropic 供算力的，Broadcom 担保的一笔 AI 融资里承租方也是 Anthropic。这几处请打折读，并用链接自己检验。

## 市场总结

**一句话总结：** S&P 500 周四跌 2.91%，收在 7,046.57。我认为主要原因是市场在大幅减仓，导火索是 AI 数据中心的钱接不上了：Nscale 停了一个给 Anthropic 建的园区。第二个原因是 Fed 还在加息，投资者指望不上它很快出手托市。这天不像是被 CPI 吓的：核心通胀偏温和，10 年期美债收益率还略降了一点。跌得很广，近 95% 的成分股下跌，黄金、白银和 Bitcoin 也在卖，美元和国债有人买。收盘后的状态是：指数比 10/6 的历史高点低 9.9%，恐慌指数 VIX 在 26，市场紧张但还没到恐慌极点；盈利预期没有被下调，整体信用市场到周三还平稳。对持有 S&P 500 的人来说，这天重新定价的是风险和情绪，还看不到盈利变差；但 AI 融资的问题没有解决，周四晚间亚洲股市继续大跌。

**当天主要变动（12/10 收盘）：**

- **指数：** S&P 500 7,046.57（−2.91%），Nasdaq 23,334.34（−3.03%），Dow 49,148.59（−3.13%），小盘股 ETF IWM 264.13（−3.05%）。
- **本周至今（对 12/4 收盘）：** S&P 500 −3.43%，Nasdaq −3.52%（我方算术）。S&P 500 再跌约 0.14%，就比高点低 10%，也就是常说的 correction（回调）。
- **宽度（涨跌家数）：** 近 95% 的 S&P 500 成分股下跌，是近三周最差的一天（[AP](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)）。
- **板块：** 11 个板块全跌（[Portfolio Terminal](https://portfolio-terminal.com/markets/stock-market-close/december-10-2026)，用板块 ETF 代表）。Tech −4.2%、Materials −3.9%、Industrials −3.7% 最差；Consumer Staples 和 Energy 跌得最少，各约 −1.6%。
- **大个股：** Nvidia −5.46%（本周 −9.5%），Alphabet −3.7%，Microsoft −3.6%，Apple −3.1%，JPMorgan −3.0%，Amazon −3.0%，Oracle −2.60%。Broadcom 逆势 +1.99%。半导体 ETF SOXQ −4.68%。
- **VIX：** 26.23，一天 +26.5%（周三 20.73）。VIX 是用期权价格算出的、市场预期的波动幅度。
- **利率：** 10 年期收约 4.92%，数据公布后最高到过 4.99%（AP）；比周三持平到低约 4bp（1bp = 0.01 个百分点；[Bloomberg 经 Swissinfo](https://www.swissinfo.ch/eng/us-stock-futures-decline,-treasuries-extend-gains:-markets-wrap/92516573)、[Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)）。2 年期约 4.78%。
- **美元、黄金、油、Bitcoin：** 美元指数 DXY 105.70（+1.03%），2025 年 3 月以来最高。黄金 ETF GLD −4.13%，现货金约 $3,695（−3.6%，16:00 ET，Bloomberg 经 Swissinfo）。Brent 原油结算 $90.18（+0.5%），油价不是今天的因素。Bitcoin 跌向 $47,000（AP）。

数据时间：指数、个股、VIX、DXY、IWM、SOXQ、GLD 是 12/10 收盘后的 Google Sheet 读数；国债收益率是 12/10 收盘稿读数，官方值还没发布。

## 市场解读

### 当天原因

**主要原因：对 AI 建设资金的担忧变成了实事，引发一轮大范围减仓。**

- **导火索在开盘前就有了。** Nscale 周三晚上 9 点多（ET）宣布停工，隔夜 Nasdaq 100 期货一度因此下跌约 1.5%（[CoinDesk](https://www.coindesk.com/markets/2026/12/09/uk-s-nscale-pauses-construction-on-usd45-billion-anthropic-data-center-sending-risk-markets-lower)）。
- **但周四不是一条消息砸出来的。** 开盘跌约 0.6%，半小时内几乎收复，之后一路走低，收在低位附近。下午没有查到任何单一的大消息。
- **跌的方式说明是减仓。** AI 链确实跌得重（SOXQ −4.68%，Nvidia −5.46%）。可是 Dow、小盘股、必需消费、黄金、白银、Bitcoin 也一起跌。一个数据中心项目解释不了这么多。更合理的解释是：投资者在降低整体风险，能卖什么卖什么，换成美元和国债。
- **我不确定的地方：** 我没有资金流或杠杆仓位的数据，“减仓”是从价格表现推出来的，不是直接看到的。

**第二个原因：Fed 还在加息，没有人来托底。** Fed 周三刚加息 25bp 到 4.00–4.25%，并预计 2027 年再加约两次。要看清楚的是，周四利率并没有往上走，加息押注还随着股市下跌往回收（见下）。所以 Fed 是背景，不是扳机：它让股市跌下去时少了一层“降息会来救”的指望，也让美元走强、黄金承压。

**第三个、较小的原因：Nvidia 自己的问题。** 它周三刚承认财务内控失效，周四又为芯片流向中国的事到众议院闭门作证。它是指数里分量很重的股票。按第三方估算，仅它一家就拖掉约 20 点；加上 Apple、Microsoft、Alphabet、Amazon，五家约 74 点，占当天 211.5 点跌幅的三分之一左右。另外三分之二来自其他股票。

**我不同意的说法：这天是 CPI 吓的。** 很多标题写“通胀仍高、股市大跌”。但 11 月核心 CPI（扣掉食品和能源）环比 +0.2%，处在市场预期的偏低端。数据出来后 10 年期一度冲到 4.99%，随后回落到 4.92%。AP 引 CME 数据称，交易员起初加大了“2027 年加三次”的押注，股市下跌后又收了回去。如果是通胀和利率在砸股市，收益率应该收高。

**和上一份日报比：** 上一份说三件大事（Fed、Nvidia 的季报、Broadcom 财报）都过了关，最坏结果没出现；它把“卖芯片的公司替客户垫钱”看成慢变量，并把周四的重点放在 CPI 上。周四证明这两点判断错了：CPI 偏温和，指数照样跌 2.9%；AI 融资第二天就动了。上周周报给本周的主情景是在 ±1.5% 内震荡，本周至今 −3.43%，已经跌出这个范围。

### 重要新闻

**1. Nscale 暂停西弗吉尼亚 Monarch 数据中心施工。** Nscale 是一家 Nvidia 支持的 AI 云公司。它说项目融资还没落实，预计 2027 年一季度交割后复工；这个园区对应 Anthropic 一份约 $45B 的算力合同（[Investing.com 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/nscale-temporarily-pause-construction-anthropic-030017825.html)、[Reuters 经 Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)）。
解读：“已经签约的算力订单”要先借到钱才能变成收入，市场开始按这一点打折。

**2. 11 月 CPI 偏温和，但谈不上降温完成。** 核心环比 +0.2%（前三个月都是 +0.3%），整体环比 −0.1%；同比分别是 2.9% 和 3.7%（[BLS](https://www.bls.gov/news.release/pdf/cpi.pdf)）。
解读：月度数字让人松半口气，但改变不了 Fed 的方向，更挡不住当天的抛售。

**3. Nvidia 在国会的压力升级。** CEO Huang 向众议院情报委员会闭门作证约三小时，会后有两党议员公开表示不满；公司提出保留所售整套系统的所有权，并要求云服务商披露最终用户（[Yahoo](https://finance.yahoo.com/technology/article/nvidia-ceo-huang-lays-out-sweeping-export-controls-in-statement-to-house-intelligence-committee-191504873.html)）。
解读：目前没有新的违规认定或出货限制，但治理和出口风险让这只权重股更难止跌。

**4. 消费端分成两半：Costco 稳，RH 很差（都在 12/10 盘后）。** Costco 营收 $75.77B，高于共识约 $75.02B，客流 +4.5%。家居零售商 RH 营收和盈利都不及预期，下调指引，并说公司按“房市不会复苏”来做计划（[Benzinga](https://www.benzinga.com/markets/earnings/26/12/64062722/rh-stock-falls-further-after-q3-results-slashed-guidance-disappoint)、[RH 股东信](https://www.sec.gov/Archives/edgar/data/0001528849/000110465926136259/rh-ex99d2.htm)）。
解读：日常消费还没裂，但高利率已经明显压到和房子有关的生意。

**5. 抛售传到亚洲。** 周五亚洲早盘（美东周四晚 9 点左右），Nikkei −3.0%，韩国 KOSPI −3.95%（[Kaohoon](https://www.kaohooninternational.com/markets/596314)）。美东 20:52，Nasdaq 期货约 −1.1%，S&P 500 期货约 −0.5%（盘中，[ChainCatcher](https://www.chaincatcher.com/en/article/2312165)）。
解读：到周四晚上，这轮减仓还没有停下来的迹象。

### 这些驱动因素怎么连起来

这天的链条可以这样看：

1. 模型公司的收入追不上它们承诺要付的算力费。
2. 替它们建数据中心的 neocloud（新兴的 AI 云公司）只能靠项目贷款。
3. 利率高，放贷的人变挑剔，钱到不了位，项目停工。
4. 市场把靠融资支撑的芯片和算力订单打折，权重大、仓位满的 AI 股先被卖。
5. 波动变大，投资者整体降仓，连黄金和小盘股也卖。

Fed 在这条链上起两个作用：利率高让第 3 步更容易出事；它还在加息，又让第 5 步缺少缓冲。同一个高利率也在压房市（RH、房屋建筑股）。

目前还撑着的有三样：整体信用利差不高、消费和就业没有明显变坏、大型云公司没有下调支出。这三样里任何一样转坏，性质就从“估值调整”变成“盈利和信用问题”。

## 市场现状

**状态**指这个因素现在对股市是支持、中性还是压制。**标记**是和 12/10 日报比：🔺 担忧上升，🔻 担忧缓解，➖ 没变。

- **市场基本面：中性 🔺**
- **信用与资金：压制 🔺**
- **利率与 Fed：压制 ➖**
- **通胀与经济数据：中性 🔻**
- **政策与地缘：中性 ➖**

### 1. 市场基本面：盈利还撑得住，市场不愿像以前那样为它付钱

**状态：中性 ｜ 🔺**

四块里，盈利预期仍是最大的支撑；AI 支出和情绪在往下拉；估值因为股价下跌而便宜了一些。盈利没变坏，所以我不把整体标成“压制”。但支撑盈利的现金从哪里来，今天被认真质疑了。

#### 1a. 盈利与指引

**状态：支持 ｜ ➖**

指数层面的预期没有下调。个股层面的信号是：好消息换来的涨幅越来越小，坏消息的惩罚很重。

- **Broadcom：** 周三盘后给出强指引并上调 AI 目标，周四开盘涨超 5%，收盘只剩 +1.99%。它在大跌日仍然收涨，说明订单本身没被否定。
- **Ciena（周四盘前，做光网络设备）：** 营收 $1.80B，FY2027 指引 $8.6B 高于预期，积压订单 $10.9B（[公司公告](https://www.sec.gov/Archives/edgar/data/0000936395/000162828026078279/ex9912026q4earningspressre.htm)）；因为一笔库存减记导致盈利不及预期，股价 −11.6%。
- **Costco（周四盘后）：** 营收 $75.77B。GAAP EPS $5.66，其中约 $0.73 是税务利益和关税退款等一次性项目；扣掉后是 $4.93，和共识持平。不含汽油和汇率的同店销售 +7.7%（[公司公告](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000181/costex9918-k121026.htm)、[StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)）。公司说关税退款大多会用来降价，下一季同比可能因此吃亏。盘后基本没动（约 +0.2% 到 +0.9%）。看法：这是一份扎实但没有惊喜的成绩，“营收和盈利双超预期”的说法主要靠一次性项目。
- **RH（周四盘后）：** 营收 $909.1M，低于预期的约 $933M；调整后每股亏 $0.16，市场原本预期赚钱；本季营收指引 $902M–919M，低于预期的约 $978M。盘后约跌 10% 或更多（各家读数不一）。公司把原因指向房贷利率和冻结的房市。它不是指数权重股，价值在于说明高利率传到了哪里。
- **Adobe：** 指引偏弱的消息周四收盘只跌 1.96%，没有跌得比大盘多。

**依据：** FactSet 12/4 版（最新一版）：CY2027 EPS $427.70（12/3 的值），预计增长 +16.5%；2026 年 Q4 预计增长 +29.5%（[FactSet](https://advantage.factset.com/hubfs/Website/Resources%20Section/Research%20Desk/Earnings%20Insight/EarningsInsight_120426.pdf)）。

**我的看法：** 这还不是盈利下修。风险在于：如果融资问题让一部分 2027 年订单推后，$427.70 里芯片那一块会最先动。我错了的信号：FactSet 的 CY2027 EPS 持续持平或上修，而且 12/17 Micron 指引强、股价也认账。

#### 1b. AI 支出

**状态：压制 ｜ 🔺**

capex（建设和买设备的资本开支）还在高位，大公司没有一家喊停。出问题的是靠借钱和融资提货的那一层。

**Nscale 为什么重要：**

- 停工的是一份约 $45B、6 年期合同背后的园区。融资或交付误期，Anthropic 有权终止受影响的部分；报道称融资期限到 2027 年 2 月（FT，经 [Yahoo 转载](https://finance.yahoo.com/technology/ai/articles/nscale-temporarily-pause-construction-anthropic-030017825.html)）。
- 金额有两个口径：整个园区计划资本投入超过 $69B（[Reuters](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)）；眼下这一期要融的钱至少约 $30B（Bloomberg，经 [Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)）。
- 由 Nvidia 做信用担保的过桥贷款还没谈定。FT 称 Nscale 董事会在考虑把园区出售作为备选。
- 公司同时放弃了 $1.65B 收购 Anyscale 的交易。

**同一天的旁证：**

- Nvidia 的季报写明，部分 neocloud 伙伴出现募资延后或改变，也有土地、电力和施工困难；到 10/25 它对部分 neocloud 的云服务采购承诺是 $32B（11 月已公开）。
- Blue Owl 搁置了最高 $25B（含债务）的亚太数据中心资产出售，原因是估值谈不拢。
- 付款来源这一端：12 月初的报道称 OpenAI 年化收入约 $50B，两个月没增长；本轮融资目标缩到最多 $20B；到 2030 年的算力承诺约 $750B（[Crypto Briefing](https://cryptobriefing.com/guggenheim-openai-commitments-funding-ipo/)）。

**没有变的：**

- TSMC（给 Nvidia 等代工芯片）11 月营收 NT$561.9B，同比 +63.5%、环比 −4.3%（[TSMC 公告](https://www.sec.gov/Archives/edgar/data/0001046179/000104617926000870/tsm-revenue20261210.htm)，12/10）。
- 大型云公司 10–12 月 capex 指引合计 $242–270B，高于 7–9 月实际的 $228B。7–9 月云业务增速：Azure +48%、AWS +39%、Google Cloud +103%（watchlist 汇总的公司财报）。
- 偏弱的一面：7–9 月只有 Microsoft 的 free cash flow（付完建设开支后剩下的现金）仍为正，+$18.6B；Alphabet、Meta、Amazon 已经为负。

**卖家垫钱的敞口（没有新数字）：** Broadcom 的 residual value support（承诺设备到期值多少钱，不够就补）11/1 约 $1.5B，预计 FY2027 末约 $50B（12/9 数）。Nvidia 的担保上限约 $118B（11/18 公开）。两者口径不同，不能相加。

**市场定价：** 半导体 ETF −4.68%，Broadcom +1.99%。neocloud 跌得更狠：Nebius 收盘跌约 10%；一份未标时间的行情快照显示 CoreWeave −7%、IREN −4%（[Forbes 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)）。

**我的看法：** 我把需求分三层。第一层是大公司用自己现金流买的，目前还稳。第二层是大公司借钱买的，还稳但变贵了。第三层是 neocloud 和模型公司靠融资买的，已经开始断。周四出事的是第三层。危险在于第三层的订单同样写在芯片公司和 Oracle 的积压订单里，所以市场分不清影响有多大，就先一起卖。OpenAI $750B 的承诺是约 $50B 年化收入的 15 倍（我方算术），这个缺口只能靠不断融资来填。我错了的信号：Nscale 很快拿到过桥贷款，12/14 Oracle 证明建设资金已经备齐、客户预付款在到账。

#### 1c. 估值

**状态：中性 ｜ 🔻**

- 周四股价跌了、盈利预期没动、利率略降，所以估值实实在在便宜了一点。
- **依据：** forward P/E（股价除以未来 12 个月预期盈利）：FactSet 17.5（按 12/3 价格；5 年均值 19.7，10 年均值 19.1），换算到 12/10 收盘约 16.7。按 CY2027 EPS $427.70 约 16.5 倍，对应盈利收益率约 6.07%，比 10 年期美债高约 1.15 个百分点，周三约 0.96（换算和差值都是我方算术）。
- **我的看法：** 这个价位算合理偏低，还没有便宜到可以忽略盈利风险。16.5 倍的前提是 2027 年盈利真能增长约 16%。FactSet 提醒年初预期平均偏高，打折后（$402.64）约 17.5 倍。跌了 10% 本身不说明跌够了。

#### 1d. 波动率与情绪

**状态：压制 ｜ 🔺**

- 情绪从“挑着卖 AI”变成“整体降风险”。低波动 ETF SPLV 本周 −3.38%，和 S&P 500 的 −3.43% 几乎一样（我方算术）：这周它基本没起缓冲作用。
- **依据：** VIX 20.73 → 26.23（12/4 收盘 21.67）。26 的 VIX 大致相当于市场预期一天上下 1.65%、一周上下约 3.6%（我方算术）。近 95% 成分股下跌。大型银行指数 KBW Bank Index 比 8 月高点低超过 21%，进入 bear market（通常指从高点跌 20% 以上；[Unbiased Headlines](https://unbiasedheadlines.com/article/kbw-bank-index-closes-in-bear-market-down-more-than-21-from-august-peak)）。
- **我的看法：** 紧张，但还没到投降。宽度已经像集中抛售的一天，VIX 却离 30 还有近 4 点。我错了的信号：VIX 很快回到 22 以下，而且上涨家数明显多于下跌。

**四块怎么连：** AI 支出的融资问题让市场对盈利“质量”打折，于是估值下移；估值和情绪一起动，把波动推高。能把这个圈打断的，要么是融资落地，要么是盈利预期继续上修。下一个直接检验是 12/14 盘后的 Oracle。

### 2. 信用与资金：AI 借款人缺钱，整体信用还没出事

**状态：压制 ｜ 🔺**

这一项今天最关键，因为股市担心的事发生在融资端。

- Nscale 停工说明，对最弱的一批借款人，问题已经从“借钱贵”变成“钱还没借到”。
- 整体 high yield（垃圾级公司债）市场到周三还平静。high yield 利差是这类公司比美国政府多付的利息，越大越紧张。
- 银行股进了 bear market，但没查到任何大行披露数据中心贷款损失。现在是股价信号，还不是信用事件。
- Oracle 的 CDS（给它的债务买违约保险的价格）仍是重要路标。最后一个带日期、有数据商的读数是 12/4 的 384.87bp。之后有报道称超过 400bp，我没能确认。

**依据：**

- high yield 利差：12/9 为 3.65%，12/8 为 3.60%，12/4 为 3.55%（[FRED](https://fred.stlouisfed.org/graph/?g=16RH9)）。大跌当天的值还没发布。
- 评级最低的 CCC 及以下利差：13.59%（12/8，[FRED](https://fred.stlouisfed.org/series/BAMLH0A3HYC)）。
- Oracle 5 年期 CDS：384.87bp（12/4，[Markit 经 Reuters](https://www.marketscreener.com/news/oracle-s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high-ce7851d2dc8bf524)）。
- private credit（不公开交易的贷款基金）：Cliffwater 本季赎回申请约 15%，仍限制赎回（12/3）。
- 加息后的短期资金市场读数没查到。
- 市场定价：AI 借款人和银行股在跌，整体公司债利差还没跟上。

**我的看法：** 判断这轮会不会变严重，最该看的是 high yield 利差。如果它停在 3.7% 以下，这主要是股市估值和 AI 链内部的问题。如果跳到 3.8% 以上，说明压力传到了普通公司。同一天 Fed 通过了降低大行资本要求的新规（最大银行约 −4.1%，2028 年生效），长期对银行是利好，但当天银行股照跌。

### 3. 利率与 Fed：高利率还在，托底的指望变弱

**状态：压制 ➖**

- 周四利率没有成为新的冲击：10 年期收益率持平到略降，30 年期国债拍卖需求正常偏好。
- 但利率水平仍高，Fed 仍在加息。股市大跌换不来降息预期。
- Trump 公开批评 Fed，称利率政策荒唐。目前美元和长端收益率没有因此异动，我把它当噪音。

**依据：**

- 政策利率 4.00–4.25%（12/9 起）；点阵图（官员各自对未来利率的预测）2027 年末中值 4.6%，约等于再加两次。
- 市场定价：CPI 公布后，1 月再加 25bp 的概率约 80%（[Bloomberg 经 Swissinfo](https://www.swissinfo.ch/eng/stocks-fall-as-cpi-fuels-bets-on-january-fed-hike:-markets-wrap/92516573)，早盘读数）；股市下跌后，“2027 年加三次”的押注回落（AP 引 CME）。
- 10 年期约 4.92%，本周从 5.01%（12/4，[H.15](https://www.federalreserve.gov/releases/h15/)）回落约 9bp。2 年期约 4.78%。
- 30 年期 $22B 标售：得标 5.30%（上次 5.441%），bid-to-cover（认购倍数）2.57，近六次平均约 2.45（[Company Chronicle](https://thecompanychronicle.com/story/treasury-30-year-auction-5-30-percent-demand-december-10-2026)）。
- 30 年期房贷利率 7.23%（12/10，[Freddie Mac](https://www.freddiemac.com/pmms?newTab=1)）。

**接下来：** 周五 Goolsbee、Barkin（09:40 ET）、Waller（14:00）、Cook（14:15）讲话；12/17–18 BoJ（市场预期日本加息到 1.5%，日元若急升可能引发更多平仓）；下次 FOMC 在 1 月下旬。如果 Waller 暗示加得更快、10 年期重上 5.05% 以上而股市跟跌，那利率就重新成为主因。

### 4. 通胀与经济数据：通胀略好，房市更差

**状态：中性 ｜ 🔻**

- 核心 CPI 环比回到 +0.2%，缓解了一点“Fed 要加更多”的担心，所以标 🔻，但幅度很小。
- 反面证据要写清楚：整体数字下降主要靠汽油；shelter（住房成本）环比从 +0.3% 回到 +0.4%；核心同比 2.9% 仍高。一个月不算趋势。
- 就业没有突然变差。弱的是对利率敏感的部分：房市。

**依据：**

- 11 月 CPI：整体环比 −0.1%、同比 3.7%；核心环比 +0.2%、同比 2.9%；服务（不含能源）+0.3%；汽油 −8.6%；能源同比仍 +13.9%（[BLS](https://www.bls.gov/news.release/pdf/cpi.pdf)）。
- 初请失业金（12/5 当周）19.3 万，上周 18.1 万，市场预期 19.1 万；仍是很低的水平（[AP](https://www.clickondetroit.com/business/2026/12/10/us-jobless-claims-tick-up-to-193000-but-layoffs-remain-rare/)）。
- 就业：11 月非农 −6,000，失业率 4.0%（12/4）。
- 房市：11 月成屋销售 349 万套，2010 年 7 月以来最低（[NAR](https://www.nar.realtor/newsroom/existing-home-sales-decreased-6-2-percent-in-november)）；周四房屋建筑相关股票下跌，Builders FirstSource −6.7%、Lennar −4.3%（AP）。
- 市场定价：CPI 后短端利率一度上行，随后回落；单月数据没有改变市场对政策路径的看法。

**接下来：** 12/15 PPI；12/16 零售销售、Lennar 财报；约 12/23 的 11 月核心 PCE（Fed 最看重的通胀指标）。轻度滞胀（就业弱、通胀仍高）目前只成立一半。

### 5. 政策与地缘：停摆风险下降，Nvidia 的政治风险上升

**状态：中性 ➖**

两个方向互相抵消。

- **政府拨款：** 现有资金周五（12/11）到期。参议院放弃了更大的打包方案，改为推进众议院已通过的临时拨款（到 2027-03-19），周五表决，最终投票可能拖到周末（[Roll Call](https://www.rollcall.com/2026/12/10/shutdown-risk-ebbs-as-senate-turns-to-house-passed-funding-bill)）。停摆风险比昨天低。
- **出口管制：** Nvidia 听证后议员不满，Commerce 部长 Lutnick 称会有更多芯片转运起诉。
- **中东和油：** 众议院以 213 比 208 通过限制对伊朗动武的决议。Brent $90.18，离会明显推高通胀的 $100 还有约 11%。
- **日元：** USD/JPY 约 161.7（[Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)），没查到官方干预。

**依据：** Brent $90.18（12/10 结算，AP）；市场没有为停摆或油价单独定价的明显迹象。

**接下来：** 12/11 参议院表决；12/14 Fed 理事 Cook 解职案听证；12/17 Lutnick 参议院听证。

### 接下来几天最该看的

- **周五 12/11：** Fed 官员讲话；拨款表决；新一版 FactSet 盈利预期。
- **周一 12/14：** Oracle 盘后财报，看建设资金、现金流和客户预付款。这是对“AI 钱够不够”的下一个直接检验。
- **周二 12/15：** PPI；Anthropic 最多 3.03 亿股解禁（[Crypto Briefing](https://cryptobriefing.com/anthropic-lock-up-expiration-december-15/)；利益声明见文首）。
- **周四 12/17：** Micron 盘后财报。

<details>
<summary>Sources</summary>

**说明**

- 本稿按 12/10 晚改版后的 `Instructions/US Market Recap Instructions.md` 重写，替换同日早些时候按旧版格式写的草稿。现有的 `Drafts/2026-12-11/US/US Market Report Audit.md` 和 `Reports/2026-12-11/US Market Report.md` 针对的是旧草稿。旧审计指出的几处（10 年期日变动、Oracle CDS、Monarch 金额口径、涨跌家数、TSMC）本稿已按修正后的写法处理。
- 写作时间 12/10 约 22:15–22:30 ET。输入：Data Snapshot、News Summary（只有 Jin10 一个来源）、watchlist 都是 Status: complete。

**只来自 Jin10（repo 内），没有找到英文原文**

- 盘中走势：开盘约 −0.60%，09:39 约 −0.13%，之后一路走低。
- “主要原因”里的盘中形态依赖上面这几个读数。
- FT 称 Nscale 董事会考虑出售园区；Lutnick 的话；两党议员对听证的不满；众议院伊朗决议票数；Fed 资本新规的幅度和生效日；Nebius 收盘约 −10%；初请的市场预期 19.1 万。
- Jin10 17:02 的 CME FedWatch 显示 1 月加息概率 71.2%，低于早盘英文来源的约 80%。按数据规则没有用它做依据。
- 20:52 的期货读数 Jin10 和 ChainCatcher 一致；ChainCatcher 是加密货币新闻站，只当大致方向。

**存疑或单一来源**

- 板块涨跌和五大股票的指数点数来自 Portfolio Terminal（板块用 ETF 代表，点数是估算），没有第二个来源核对。
- RH 盘后跌幅各家不一（约 −10% 到 −13%）。
- CoreWeave、IREN 的快照没有标时间。
- Nscale 的 2027 年 2 月期限是媒体转述 FT。
- Oracle CDS 超过 400bp（另有称 420bp 纪录）只有二手汇编稿，没有带日期和数据商的读数。
- 国债收益率是媒体收盘读数；各家对日变动说法为持平到 −4bp。Google Sheet 的 TNX（4.929%）是 13:59 读数，不当收盘用。
- 核心 CPI 的市场预期各家调查不一（0.2%–0.3%）。

**沿用、本次没有重开原页的**

- capex、云增速、free cash flow、private credit、Broadcom 和 Nvidia 担保：`Drafts/2026-12-11/watchlist.md`。
- TSMC、Ciena、FactSet、Nvidia 季报要点、现货白银、Roll Call、Yahoo（Nvidia 听证）、CCC 利差、Freddie Mac、BLS、NAR、Oracle 384.87bp、Cryptonomist、Crypto Briefing、Unbiased Headlines：`Reports/2026-12-11/US Market Report.md` 及同日审计、Source Notes 核对过。

**主要链接**

- 当日行情：[AP 经 Spectrum](https://spectrumlocalnews.com/us/snplus/business/2026/12/10/the-s-p-500-sinks-2-9--as-inflation-stays-high)、[Portfolio Terminal](https://portfolio-terminal.com/markets/stock-market-close/december-10-2026)、[Swissinfo 收盘稿](https://www.swissinfo.ch/eng/us-stock-futures-decline,-treasuries-extend-gains:-markets-wrap/92516573)、[Swissinfo 早盘稿](https://www.swissinfo.ch/eng/stocks-fall-as-cpi-fuels-bets-on-january-fed-hike:-markets-wrap/92516573)、[Babypips](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-10)、[Yahoo 实时稿](https://finance.yahoo.com/markets/live/stock-market-today-cpi-report-weighs-on-dow-nasdaq-sinks-with-jensen-huangs-congressional-hearing-in-focus-161819073.html)
- AI 融资：[CoinDesk](https://www.coindesk.com/markets/2026/12/09/uk-s-nscale-pauses-construction-on-usd45-billion-anthropic-data-center-sending-risk-markets-lower)、[Yahoo / Investing.com](https://finance.yahoo.com/technology/ai/articles/nscale-temporarily-pause-construction-anthropic-030017825.html)、[Reuters 经 Business Standard](https://www.business-standard.com/world-news/nvidia-backed-nscale-halts-anthropic-data-centre-work-over-funding-crunch-126121001551_1.html)、[Cryptonomist](https://en.cryptonomist.ch/2026/12/10/nscale-monarch-financing)、[Forbes 经 Yahoo](https://finance.yahoo.com/technology/ai/articles/ai-boom-running-neocloud-financing-214926020.html)
- 财报：[Costco 公告](https://www.sec.gov/Archives/edgar/data/0000909832/000090983226000181/costex9918-k121026.htm)、[StockAnalysis](https://stockanalysis.com/news/costco-q1-fy2027-earnings/)、[RH 股东信](https://www.sec.gov/Archives/edgar/data/0001528849/000110465926136259/rh-ex99d2.htm)、[Benzinga：RH](https://www.benzinga.com/markets/earnings/26/12/64062722/rh-stock-falls-further-after-q3-results-slashed-guidance-disappoint)、[Ciena](https://www.sec.gov/Archives/edgar/data/0000936395/000162828026078279/ex9912026q4earningspressre.htm)
- 亚洲和期货：[Kaohoon](https://www.kaohooninternational.com/markets/596314)、[ChainCatcher](https://www.chaincatcher.com/en/article/2312165)
- 连续性：`Reports/2026-12-10/US Market Report.md`、`Reports/2026-12-11/US Market Report.md`、Weekly Report 2026-W49

**没查到**

12/10 的 high yield 利差和官方国债收盘值；盘中下跌的单一触发点；资金流和杠杆仓位数据；AAII 最新读数；加息后的短期资金市场读数；英文的 1 月加息概率收盘读数；参议院终票结果。

</details>

Status: complete
