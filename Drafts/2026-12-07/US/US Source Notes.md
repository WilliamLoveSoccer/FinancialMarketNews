# US Source Notes - 2026-12-07

写于 2026-12-07 约 04:10 ET 之后（S5 重跑，D = 2026-12-07）。对象：`Reports/2026-12-07/US Market Report.md`。依据：草稿（01:11 ET 版）、审计（03:16 ET 版），以及我这次自己重新打开的来源。这是重跑：替换 12/6 21:21 ET 的上一版来源说明（那一版对应更早的草稿和审计）；上一版已经核对过、这次没有重开的来源，下面标“上一轮 S5 核对”。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| 审计引用的一批链接：SEC NT 10-Q、TradingKey FOMC 前瞻、swissinfo 92497430 旧标题版、NewsLantern 12/7、Phemex（SoftBank）、Kotak Neo（Oracle） | 逐条复核审计证据 | 读取工具拒绝（链接只出现在审计文件里，不在可读集合内） | 用搜索重新找到同一事实的其他来源：SEC 原文用 StockAnalysis 和 Reuters（The Standard）交叉；Bloomberg 综述找到同一 URL 的更新版；Oracle 用 Reuters 经 The Star；SoftBank 和 NewsLantern 找不到替代，终稿标 (Jin10) 或“只作参考” |
| [FX Leaders: Dow Futures Slip as AI Trade Faces Fresh Scrutiny](https://www.fxleaders.com/news/2026/12/07/dow-futures-slip-as-ai-trade-faces-fresh-scrutiny-bonds-retreat/)（12/7） | 期货读数 | robots 拒绝 | 不用 |
| [FourWeekMBA: Wall Street Starts 23-Hour Trading as Nvidia Slips 1%](https://fourweekmba.com/ai-wall-street-starts-23-hour-trading-as-nvidia-slips-1/)（12/7） | Nvidia 夜盘 | client_error | 改用 Bloomberg（一度 −2.7%）和 Reuters（约 $136.20） |
| [CNBC 直播页](https://www.cnbc.com/2026/12/06/stock-market-today-live-updates.html)（12/6） | 期货读数 | client_error | 不用 |
| [StockMarketWatch: Treasury Yields December 2026](https://stockmarketwatch.com/bonds/reports/december-2026) | 12/4 的 2 年期和 TIPS real yield | 服务器错误 | 2 年期改用 Mortgage News Daily 和 Saxo；real yield 写没查到 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| 金十 21:15 ET “S&P 期货持平、Nasdaq 期货 +0.1%”（草稿的主要依据） | 和同一时段及之后的英文读数不符 | Bloomberg 22:58 ET：S&P −0.2%、Nasdaq 100 −0.4%；Reuters 23:48 ET：−0.4% / −0.7%；FinScans 07:35 UTC 发布：−0.44% / −0.85%；investingLive 03:27 ET：−0.1% / −0.4% | 不用金十读数。终稿写“夜里最低约 −0.4%，03:27 ET 收窄到 −0.1%”，标明都是盘中 |
| 各家期货读数之间 | 同一晚 S&P 期货从 −0.1% 到 −0.44% 不等，多数没有写读数时间 | IC Markets（06:38 UTC 发布）−0.23%；Tickmill（“欧洲开盘前”）−0.4%；Journal Arta（07:57 UTC）−0.1%（“in Asia”）；Reuters 早一版（03:18 UTC）−0.1% | 只用写明或可推定时间的 Bloomberg、Reuters、investingLive；薄成交的夜盘读数不单独调概率 |
| 台湾加权指数的下跌原因 | Bloomberg 归因于 Nvidia 出货复查；Reuters 归因于台湾政府配合美方调查 AI 服务器转运到中国 | swissinfo（Bloomberg）：“losing 3.6% after Nvidia said it's reevaluating some product shipments”；AOL（Reuters）：“after the government said it was cooperating with US authorities investigating possible illegal transshipment” | 两种归因都写，终稿说明是同一件事的两面 |
| 台湾加权指数收盘读数 | 各家数字不同：−3.6% 到 −5.07% | 盘中：Bloomberg −3.6%/−3.8%，Reuters −4.1%，Tickmill 约 −4.0%，Investing.com −4.7%（39,037.46）；收盘：FinScans −5.07%（审计另引 SBS 38,886.28，−5.07%） | 用 FinScans 的收盘 −5.07%，39,037.46 标为盘中。按 −4.7% 推算前收约 40,962.7，再按 −5.07% 得约 38,885.9，和审计引的 SBS 38,886.28 一致（我方算术） |
| Newsquawk（StockNow）相关股票框 NVDA “$133.62 Close” | 和 Sheet 的 12/4 收盘 138.81 不符 | FinScans 写 Nvidia 周一亚洲时段一度 −3.7%，138.81 × 0.963 ≈ 133.67 | 判断为夜盘低点，不是收盘，不用 |
| Newsquawk（StockNow）Dow 收盘 50,560 | 和 Journal Arta 行情条 50,760.79、Saxo 50,761 不符 | 三家对比 | 用 50,760.79，50,560 视为笔误 |
| 金十 “被撤回的季度报告” | 用词错误 | StockAnalysis：“cannot file its third-quarter 10-Q on time”；Reuters（The Standard）：“plans to file the report within the extension period” | 终稿改为“延迟提交” |
| 金十 SoftBank 5 年期 CDS 约 585bp、“2009 年 8 月以来最高” | 英文来源我没能打开（审计称 Phemex、Wisevoter 二手转述） | 可读锚点：NewsBytes（11/26）引 Bloomberg 数据 516bp，“not seen since October 2022”；两个说法不矛盾（585 若高于 2022 年 10 月的高点，“2009 年以来最高”可以成立） | 终稿标 (Jin10)，并写 516bp 锚点；写明是 12/5 东京上午即周五收盘状态 |
| 金十 Oracle 2031 年债“约 8.55%” | 没找到英文来源 | Reuters 经 The Star（12/4）：2031 年债“rose to a record 8.47%”（Tradeweb），文中没有 8.55% | 终稿以 8.47% 为最后可核实值，8.55% 标 (Jin10)，删掉“周末还在上升”（公司债周末不交易） |
| FedWatch 96.6% “比周五略高” | 读数时间早于 CME 18:00 ET 重新开盘 | 金十读数 12/6 17:03 ET；Reuters 周一亚洲盘“100% priced for an increase this week”；Saxo Morning Brew 写 94.7%/5.3%（没写读数时间，页面有未填完的占位符） | 终稿把 96.6% 定为周五收盘定价，现价用 Reuters；Saxo 的 94.7% 不用 |
| Reuters “89 basis points of tightening by July” | 没写年份 | 上下文是本周加息 + 之后几次 | 按 2027 年 7 月理解，终稿写“到 7 月累计约 89bp” |
| Longbridge（Wallstreetcn 来源）分析师语录“immediately followed by a Federal Reserve rate hike” | 和其他来源的时序不符（Fed 周三才开会） | Reuters、Bloomberg 都写周三决议 | 只用它的 TSMC −4.2% 作旁证，不用语录 |
| Investing.com 台湾文章里的 TrendForce 下调（36% → 约 30%） | 审计读到（Yahoo 转载版），我这次读的加拿大版摘要没有这句 | — | 终稿标“审计读到，单一来源” |
| Stocktitan 对 Oracle 12/14 财报日期 | 页面说引自 Oracle 投资者 FAQ，原页面没读到 | 上一轮 S5 核对 | 终稿写“未正式确认” |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/4 收盘 | S&P 500 7,297.07（−1.47%）、Nasdaq 24,186.78（−2.37%）、VIX 21.67（+17.39%）、TNX 50.22（5.022%）、NVDA 138.81（−7.81%）、ORCL 97.52（−9.42%）、SPLV 78.12（+0.45%） | 同 | Data Snapshot 2026-12-07；Journal Arta 行情条（S&P、Nasdaq 同数）；Saxo（S&P 7,297） | 一致（金十 S&P 7,297.03 是源错，按规则用 Sheet） |
| 12/4 收盘 | Dow 50,760.79（−0.77%） | 同 | Journal Arta 行情条；Saxo 50,761；金十 | 一致 |
| 12/4 收盘 | 2 年期 4.797%（−8.0bp） | 同 | [Mortgage News Daily](https://www.mortgagenewsdaily.com/treasury/2yr)；[Saxo](https://home.saxo/en-ch/content/articles/morning-brew/morning-brew-december-7-2026-07122026)“about 8bps to 4.80%” | 两家独立来源一致。上一轮 S5 只有盘中 4.813%，这次换成收盘 |
| 12/4 | 牛熊线 7,406.53 / 7,187.61 | 同 | Python：7,297.07 × 1.015 = 7,406.526；× 0.985 = 7,187.614 | 一致（草稿的 7,187.62 已改，审计 E4） |
| 12/4 | 17.06 倍、盈利收益率 5.86%、EPS −3%/−5% 为 $414.87/$406.32、对应 17.59/17.96 倍；距 10/6 高点 −6.67%；21.67/√52 = 3.01%；VIX 前收 18.46 | 同 | Python 复算 | 一致 |
| 12/7 盘中 | Nvidia 约 $136.20 相对 138.81 为 −1.88%；Brent 92.99 相对 91.63 为 +1.48%；WTI 84.43 相对 83.15 为 +1.54% | 约 −1.9%、约 +1.5% | Python 复算；Reuters 自己写 Brent +1.5%、WTI +1.5% | 一致 |
| 12/4 | Nvidia NT 10-Q：延迟提交、material weakness、PwC 意见不再可依赖、已公布财报没有错报、台湾管制产品出货重新评估、出口管制违规调查 | 同 | [StockAnalysis](https://stockanalysis.com/news/nvidia-delays-10-q-material-weaknesses)（12/4 17:48 ET）：“reviewing some shipments of controlled products in Taiwan”，期限“Wednesday, December 9”；[The Standard（Reuters）](https://www.thestandard.com.hk/finance/article/350521/Nvidia-delays-quarterly-filing-as-board-probes-CEO-Huang-export-control-practices)：“re-evaluating some product shipments in Taiwan to comply with US export regulations”；SEC 原文上一轮 S5 读过 | 一致（审计 E3、O1 成立） |
| 12/6 | Blanche “no evidence” | 同 | [Bloomberg 经 swissinfo](https://www.swissinfo.ch/eng/stocks-slip-as-ai-trade-faces-scrutiny,-bonds-fall:-markets-wrap/92497430)；上一轮 S5 另有 Investing.com 12/6 | 一致（审计 O4 成立） |
| 12/2–3 | Blanche：Nvidia 不是调查对象 | 同 | RealClearPolitics 文字稿、Newsquawk 12/2（上一轮 S5 核对） | 一致 |
| 12/4 | Oracle 5 年期 CDS 384.87bp（+21.27bp，Markit）、2031 年债 8.47%、2036 年债 8.91%（Tradeweb）、BBB− | 同 | [The Star（Reuters）](https://www.thestar.com.my/tech/tech-news/2026/12/05/oracle039s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high)；[PrimeXBT](https://primexbt.com/news/oracles-credit-default-swaps-hit-a-record-384-87-basis-points-as-ai-buildout-wor/)（转 Crypto Briefing，同数） | 一致 |
| 12/6 22:58 ET 至 12/7 03:27 ET | 期货、10 年期 5.04%、USD/JPY 160.87–160.92、Brent 约 $93、WTI $84.38–84.43、金 $3,765–3,771、日经 −0.6%、Eurostoxx −0.2%、DAX −0.4%、Nvidia 夜盘一度 −2.7% | 同 | Bloomberg（swissinfo，两版）、Reuters（AOL，两版）、investingLive、Tickmill（USD/JPY 160.70、Brent 约 $92）、IC Markets（10 年期 5.034） | 各家在同一范围内，终稿给出范围或注明来源 |
| 12/7 亚洲盘 | Fed：期货 100% 定价本周加息，到 7 月约 89bp；Citi 预计 1 月再加 | 同 | [Reuters 经 AOL](https://www.aol.com/articles/asia-shares-edge-down-wary-011220000.html)（04:48 UTC 更新）；[freedom969](https://www.freedom969.com/business/shares-slip-in-asia-nvidia-saga-keeps-focus-on-ai-risk)（早一版同句） | 一致 |
| 12/7 | 黄仁勋 12/10 众议院情报委员会闭门会议 | 同 | Reuters（AOL）、Newsquawk（StockNow） | 一致，金十这条现在有英文来源 |
| 12/7 | 23 小时交易从周日晚开始 | 同 | Bloomberg、Journal Arta、Saxo（“most liquid US stocks can be traded 23/5”） | 一致；金十说的 74 亿美元成交额没有英文来源，仍标 (Jin10) |
| 12/7 | 鸿海 11 月营收 +49.3% 至 TWD 1.26 万亿；Anthropic/OpenAI 把 post-quantum 迁移提前到 2027 年上半年 | 同 | [Newsquawk 经 StockNow](https://stocknow.ai/en/breaking-news/f3q3hooqc39p7ry77n6b3itr/newsquawk-daily-european-equity-opening-news-7th-december-2026)（06:54 UTC）；Bloomberg 写“mid-2027” | 一致（时间表述有小差异，终稿两种都写） |
| 12/1 | 拨款：12/11 到期、无协议、伊朗战争经费限制是卡点、Collins 折中、Golden Dome $5B | 同 | [WJLA](https://wjla.com/news/local/story/congress-government-shutdown-deadling-holidays-capitol-hill-extension-funding-gap-givernment-operations-defense-spending-iran-military-washington-dc-local-maryland)；[IBTimes UK](https://www.ibtimes.co.uk/congress-shutdown-deadline-iran-war-funding-dispute-1836057) | 一致；12/7 状态（审计引 NewsLantern）没能核对 |
| 12/7–12/10 | 财报日期和 EPS 共识（Toll Brothers $4.88、AutoZone $36.06、Synopsys $3.09、Lululemon $0.98、Broadcom $3.45、Adobe $5.11、Ciena $1.77、Costco $4.89） | 同 | Stocktitan 12/4（上一轮 S5 核对）；Adobe 12/9 公司公告（审计核对） | 一致 |
| 12/4 | FedWatch 96.6% / 3.4%，1 月 65.5% / 2.3% | 同 | 审计引 TradingKey 12/4；Kalshi 97%（FourWeekMBA，上一轮 S5 核对） | 数字一致；归属日期改为 12/4 收盘 |
| 12/4 | WTI 83.15、Brent 91.63 结算 | 同 | Newsquawk 标题（草稿、审计、上一轮 S5 核对） | 一致，本次没重开 |
| 其他经 watchlist 引用的条目 | capex、云增速、未交付订单、FactSet 11/20、$427.70、forward P/E、OpenAI 收入报道、CoreWeave、STT GDC、ZanKore、BCRED、HY 3.48%、通胀和就业分项 | 同 | 对照 watchlist 2026-12-07 原文 | 和 watchlist 一致；原始来源这次没有重开 |

## 新来源（这次新找到并用进终稿的）

- [investingLive: European stock market open](https://investinglive.com/stocks/european-stock-market-open-a-tentative-start-as-tech-jitters-persist/)（12/7 08:27 UTC = 03:27 ET）：S&P 500 期货 −0.1%、Nasdaq 期货 −0.4%、Eurostoxx −0.2%、DAX −0.4%。离 S5 运行时间最近的带时间期货读数。
- [Reuters 经 AOL: Asia shares edge down, with wary eye on Nvidia](https://www.aol.com/articles/asia-shares-edge-down-wary-011220000.html)（04:48 UTC 更新）：一条里有期货、台湾归因、Fed 定价、USD/JPY、油、Nvidia 价格，Reuters 正文可读的替代入口。
- [Bloomberg 经 swissinfo，同一 URL 编号 92497430 的更新版](https://www.swissinfo.ch/eng/stocks-slip-as-ai-trade-faces-scrutiny,-bonds-fall:-markets-wrap/92497430)：标题随更新改变，旧链接（审计用的标题版）读不到时，搜索新标题能找到同一篇的新版本。
- [FinScans](https://finscans.com/news/2026/12/07/global-stocks-slip-as-nvidia-woes-and-export-controls-hit)（07:35 UTC）：TAIEX 收跌 5.07%。小站，但收盘数和审计引的 SBS 一致。
- [Mortgage News Daily: 2-year Treasury](https://www.mortgagenewsdaily.com/treasury/2yr)：每日 2 年期收盘表，带日期。表里有一行“Dec 06 2026”（周日）4.817，来源不明，不用。
- [Saxo Morning Brew 12/7](https://home.saxo/en-ch/content/articles/morning-brew/morning-brew-december-7-2026-07122026)：2 年期、10 年期周五变动。页面有未填完的占位符，只用作第二来源。
- [Newsquawk 经 StockNow](https://stocknow.ai/en/breaking-news/f3q3hooqc39p7ry77n6b3itr/newsquawk-daily-european-equity-opening-news-7th-december-2026)（06:54 UTC）：鸿海营收、post-quantum、台湾芯片股归因。
- [The Star（Reuters）Oracle CDS](https://www.thestar.com.my/tech/tech-news/2026/12/05/oracle039s-five-year-cds-widens-to-new-peak-bond-yield-hits-record-high)：带 Markit 和 Tradeweb 出处的 Reuters 全文转载，比 Kotak Neo、PrimeXBT 更硬。
- [NewsBytes SoftBank CDS](https://www.newsbytesapp.com/news/business/softbank-s-credit-risk-jumps-above-500-basis-points/story)（11/26）：516bp，Bloomberg 数据，作为 585bp 的英文锚点。
- [WJLA](https://wjla.com/news/local/story/congress-government-shutdown-deadling-holidays-capitol-hill-extension-funding-gap-givernment-operations-defense-spending-iran-military-washington-dc-local-maryland) 和 [IBTimes UK](https://www.ibtimes.co.uk/congress-shutdown-deadline-iran-war-funding-dispute-1836057)（12/1）：拨款卡点的英文原文。

## 给后面步骤的提示

- 审计文件里的链接常常不能直接打开；先用搜索把同一篇找出来（标题可能已更新），再读。
- 23 小时交易开始后，期货和 Nvidia 夜盘读数一晚上会来回好几次（这次 S&P 期货 −0.1% → −0.4% → −0.1%），引用时必须写读数时间，最好取离写作时间最近的一个。
- 12/9 之前，Nvidia 10-Q 的判断先查 SEC EDGAR 有没有新文件（10-Q 或 8-K）。
- 10 年期 TIPS real yield 和 12/4 的 high yield 利差这次都没拿到，下一份报告试 FRED 或 Treasury 的 Real Yield Curve 页面。

Status: complete
