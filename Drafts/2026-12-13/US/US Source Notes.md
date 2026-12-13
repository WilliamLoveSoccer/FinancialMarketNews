# US Source Notes - 2026-12-13

写于 2026-12-12 约 19:15–20:00 ET（S5，D = 2026-12-13）。对象：`Reports/2026-12-13/US Market Report.md`。依据：草稿（S3，commit 00a38d8，Status: complete）、审计（S4，commit 2bb595a，Status: complete，“修改后通过”）、Data Snapshot 2026-12-13、repo 里的金十文件（`code/data/jin10/2026-12-11.md`、`2026-12-12.md`，到 18:16 ET）、`Reports/2026-12-12/US Market Report.md`、12/12 Source Notes、Weekly Report 2026-W49，以及我这次自己搜索并打开的来源（标“本次核对”）。时间均为 ET，除非另注。

## 审计逐项处理

| 项 | 审计说法 | 我的核对 | 处理 |
| --- | --- | --- | --- |
| E1 两条来源挂错 | ANT 评级日期、参议员对 Nvidia 的 12/18 要求不在 Investing.com 文中 | repo 金十 12/11 文件：06:45 ET 条目“承销的银行分析师将于周一发布投资评级”（[原文](https://flash.jin10.com/detail/20261211194520391800)）；“美国参议员要求英伟达在12月18日前就证据保全令作出回应”（[原文](https://flash.jin10.com/detail/20261212024557166800)）（本次核对）。Investing.com 原页本次打不开 | 采纳；两条改挂金十，解禁和 Lutnick 仍挂 Investing.com（主站链接，按审计） |
| E2 胡塞细节 | “9 号”只在金十；Saada 是 57 不是 55 | [Anadolu](https://www.aa.com.tr/en/middle-east/houthis-claim-attacks-on-saudi-oil-pipeline-riyadh-financial-district-jeddah-port/4157143)（12/13 更新）引胡塞发言人：“pumping station No. 9 along the East-West oil pipeline had been targeted, causing a fire”；Reuters、MEE、GSM Global 不写编号（本次核对）。Saada：本次读的四篇都没提，金十原文 55 死 27 伤；57 是审计从 The Company Chronicle（AFP）读到的 | 部分不同意：保留“9 号泵站”，改挂 Anadolu 英文来源；伤亡按审计写 55–57 |
| E3 “免职听证” | 来源里没有“免职”，应改“调查听证” | [StockAnalysis](https://stockanalysis.com/news/fed-cook-to-skip-white-house-hearing/)（11/17）标题“White House hearing on whether to fire her”，正文“A White House committee is set to determine whether such cause exists”；[The Daily Record 转 Washington Post](https://thedailyrecord.com/2026/11/17/fed-governor-lisa-cook-refuses-white-house-firing-hearing/)：委员会“will recommend whether there is 'cause' to fire Cook, and Trump will decide whether to remove her”，她“won't take part … unless the panel and its rules change”；[Finviz](https://finviz.com/news/432447/the-week-ahead-inflation-data-final-triple-witching-of-2026)（12/10）：“committee of inquiry”（本次核对） | 部分不同意：听证的目的就是免职与否，不删“免职”；改写成“调查委员会就是否有 cause 免职提出建议，由 Trump 决定，Cook 律师称程序不改不出席”，日期 12/14 确认 |
| E4 “上周六”周报 | 应是本周六的 W50 | `Weekly Reports/` 只有 W49 和 Improvement Log（本次核对） | 采纳 |
| O1 加息概率第二来源 | CME 12/11 开盘前 78.1%（GSM Global） | GSM Global 原页本次被抓取工具拒绝，没打开；[Kalshi](https://news.kalshi.com/p/fed-interest-rate-odds-january-hike-chances-surge-to-70-after-december-increase)（12/9 19:24 UTC）：1 月加息 70%，12/8 是 56%（本次核对）。方向一致 | 采纳；CME 78.1% 标审计读数，另加 Kalshi |
| O2 成分股涨跌家数 | 242 涨、259 跌 | TheStreet 原页本次打不开 | 采纳，沿用审计读数 |
| O3 ANT 纳入指数 | Russell（12/18 收盘后）、Nasdaq 100（12/21） | 金十 12/12 条目“纳斯达克100指数年度成分股调整，Anthropic、通用汽车等五家公司获纳入”（repo，本次核对）；Russell 日期没重开 Investing.com | 采纳 |
| O4 11/12 Brent 参照、撤离 Riyadh 金融区 | 11/12 Brent +3.3% 到 $95.82；胡塞要求撤离 Riyadh 金融区 | [Ynet 转 Reuters](https://www.ynetnews.com/article/hyv9nox0gl)（11/12）确认 11/12 那次确有泵站声明，但没有油价数字。撤离：Anadolu、MEE 只说打击了 Riyadh 金融区/金融中心，Reuters、GSM Global 不提；四篇都没有“撤离”（本次核对） | 采纳油价参照（标 The Company Chronicle，审计读数）；不写“撤离”，只写金融区是目标之一 |
| O5 网络攻击 | Maryland 紧急状态，多州门户下线 | 金十 12/12 01:36 ET 原文一致（[原文](https://flash.jin10.com/detail/20261212143630122800)）（本次核对） | 采纳 |
| O6 PPI 预期 | −0.2% 到 0.0% | 没重开 Swingfolio、AgentMarts | 采纳，写区间；“我错了”阈值写成低于 −0.2% |
| W1 2 年期和“加息提前”矛盾 | 2 年期当天和本周都降 | [StockMarketWatch](https://stockmarketwatch.com/bonds)（as of 12/11）：2 年期 4.74%“-4 bp today”，10 年期 4.88%“-5 bp today”；SOFR 4.15%、EFFR 4.14%（NY Fed，12/10）（本次核对） | 采纳；补解释和 SOFR 读数，同时改了驱动链里“先贵的是短期的钱”的说法 |
| W2 表格 | 市场总结不该用表格 | Instructions：“No dashboard table” | 采纳；表格改要点。1a 的 FactSet 对比表也改成要点，理由相同 |
| W3 Sources 更新 | 单一来源和只有金十的条目 | 见上 | 采纳 |
| W4 Oracle 基数 | RPO $664B、FCF −$5B；FMP $1.89 / $21.30B | 原页本次没打开 | 采纳，沿用审计读数；EPS 写成 $1.88–1.89 |

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [Investing.com 下周看点](https://ca.investing.com/news/stock-market-news/investingcoms-stocks-to-watch-in-the-week-ahead-december-1418-2026-5010440) | ANT 解禁、Russell、Lutnick、Oracle 基数 | 抓取工具拒绝（不在本次搜索结果里）；搜索也没找回 | 沿用审计读数 |
| [TheStreet Pro](https://pro.thestreet.com/market-commentary/a-tech-bounce-and-an-oil-plunge-stabilize-indexes-but-cant-rescue-a-rough-week-for-stocks) | 涨跌家数、加息概率、2 年期 | 同上 | 沿用草稿和审计读数 |
| [GSM Global FedWatch](https://gsmglobalnews.com/article/d20261211-fedwatch1.html) | CME 78.1% | 同上 | 沿用审计读数；另用 Kalshi 补第二来源 |
| [The Company Chronicle 胡塞稿](https://thecompanychronicle.com/story/houthi-claims-jeddah-port-east-west-pipeline-december-12-2026)、[周末稿](https://thecompanychronicle.com/story/weekend-brief-december-12-2026) | Saada 57、11/12 Brent、油价结算、日历 | 同上 | 沿用审计读数 |
| [Interactive Brokers 预测市场](https://www.interactivebrokers.com/campus/traders-insight/prediction-market/january-rate-hike-odds-at-67-following-decembers-fomc-dec-10-2026/) | 1 月概率 | 302 跳到 ibkrcampus.com 后被拒 | 不用 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| Anadolu 的时间 | 写胡塞声明在“early Sunday”，其余三家写周六 | 本次核对 | 正文写“今天（周六）”，Sources 注明 |
| Anadolu 的第二个 Riyadh 目标 | 写成“pumping station supplying gas”，MEE 写 Gasco 气厂 | 本次核对 | 正文写“给 Riyadh 供气的设施” |
| StockMarketWatch | 页面没有发布时间，只写“as of December 11, 2026”；SOFR 是转引 | 本次核对 | 用，标“经 StockMarketWatch” |
| Rio Times 63.5%（12/2） | Polymarket，早于 12/9 加息 | 本次核对 | 过时，不用 |
| 2 年期 12/11 | 财政部曲线 4.74%（−4bp）vs TheStreet 4.76%（−1bp） | StockMarketWatch 与财政部口径一致 | 两个都写，标口径 |
| Cook 是否出席 | 只有 11/17 律师信；之后没查到白宫是否改了程序 | 本次核对 | 写“律师 11/17 表示程序不改就不出席” |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/11 收盘 | S&P 500 7,066.17（+0.28%）、Nasdaq 23,587.96（+1.09%）、Dow 48,993.88（−0.31%）、IWM 263.25、VIX 23.25、DXY 105.49、GLD 340.79、NVDA 127.53、ORCL 97.18 | 同 | Data Snapshot 2026-12-13（本次核对） | 一致 |
| 12/4–12/11 | S&P −3.16%、Nasdaq −2.48%、Nvidia −8.13%、Broadcom +10.60%、Oracle −0.35%、DXY +0.51%、GLD −1.76%、Brent −7.49%、距高点 −9.63%、−10% 线 7,037.0、P/E 16.65、盈利收益率 6.01%、$402.64 对应 17.55 倍、EPS 约 $426.97、VIX 一天 1.46%、Brent 到 $100 +17.97% | 同 | Python 复算（本次核对） | 一致 |
| 12/11 | 10 年期 4.88%（−5bp）、2 年期 4.74%（−4bp） | 同 | StockMarketWatch（本次核对） | 一致 |
| 12/10 | SOFR 4.15%、EFFR 4.14%、政策利率 4.00–4.25% | 新增 | StockMarketWatch 引 NY Fed；Kalshi 文中 12/9 加息到 4.00–4.25%（本次核对） | 一致 |
| 12/12 | 胡塞五次行动、Jeddah 港、East-West 泵站、沙特无回应 | 同 | Reuters 经 Yahoo（20:52 UTC）、Middle East Eye（21:02 GMT）、GSM Global（21:45 UTC）、Anadolu（本次核对） | 一致 |
| 12/14 | Cook 听证日期和性质 | 改写 | StockAnalysis、Washington Post 经 The Daily Record、political.org、Finviz（本次核对） | 日期一致；性质见 E3 |
| 12/9 | Kalshi 1 月加息 70% | 新增 | Kalshi（本次核对） | 单一交易所 |
| 12/10–12/11 | 草稿其余数字（FRED 3.76%、FactSet 两期、TIME 拨款、KBW、OpenAI 细节） | 同 | 审计已逐项核对一致；本次没重开 | 沿用 |

## 新来源（这次新找到并用进终稿的）

- [Anadolu](https://www.aa.com.tr/en/middle-east/houthis-claim-attacks-on-saudi-oil-pipeline-riyadh-financial-district-jeddah-port/4157143)：胡塞声明里唯一给出 9 号泵站和 King Abdullah 金融区的英文来源。
- [Middle East Eye 直播](https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-claim-attacks-jeddah-port-and-saudi-oil-pipeline)：五次行动、Gasco 气厂。
- [StockMarketWatch 国债页](https://stockmarketwatch.com/bonds)：每天的财政部 par yield 和 NY Fed SOFR/EFFR，可作为财政部表格打不开时的备用。
- [Kalshi 新闻](https://news.kalshi.com/p/fed-interest-rate-odds-january-hike-chances-surge-to-70-after-december-increase)：1 月加息概率的独立读数（预测市场，不是 FedWatch）。
- [StockAnalysis](https://stockanalysis.com/news/fed-cook-to-skip-white-house-hearing/)、[The Daily Record（Washington Post）](https://thedailyrecord.com/2026/11/17/fed-governor-lisa-cook-refuses-white-house-firing-hearing/)：Cook 听证的性质。

## 给后面步骤的提示

- **油价（S6 / S7）：** 周日 18:00 ET 期货开盘先看 Brent。参照 11/12 那次 +3.3%；超过 3% 或沙特确认损失，政策与地缘升级。
- **high yield 利差：** 12/11 的值 12/14 发布。3.7% 以下算缓解，3.8% 以上碰 watchlist 警戒线。
- **Oracle（12/14 盘后）：** 1a、1b、信用三处共同的检验；基数 RPO $664B、FCF −$5B（审计读数）。
- **Cook 听证（12/14）：** 看委员会是否建议免职、Cook 是否改变主意出席。
- **抓取方法：** 抓取工具只读本次搜索结果里出现过的链接；TheStreet、Investing.com、GSM Global、The Company Chronicle 这次都没能通过搜索找回，先搜标题再抓。
- **利益冲突：** ANT 评级（12/14）、解禁（12/15）、Russell 和 Nasdaq 100 纳入（12/18、12/21）、Nscale 园区涉及 Anthropic，相关段落继续写利益声明。

Status: complete
