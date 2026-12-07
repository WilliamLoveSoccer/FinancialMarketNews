# US Source Notes - 2026-12-07

写于 2026-12-06 21:21 ET 之后（S5 测试运行，D = 2026-12-07）。对象：`Reports/2026-12-07/US Market Report.md`。依据：草稿、审计，以及我自己重新打开的来源。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [Bloomberg: Taiwan Stocks Tumble 5% as Nvidia Reviews Chip Shipments](https://www.bloomberg.com/news/articles/2026-12-07/taiwan-stocks-tumble-5-as-nvidia-reviews-chip-shipments)（12/7） | 台湾下跌原因 | robots.txt 拒绝，只有搜索结果里的标题 | 改用同一家的市场综述（swissinfo 转载，正文可读），里面写了同样的归因 |
| investingLive “Asian stocks slide as Friday's AI rout …”（审计引用，12/7 01:17 UTC） | S&P 500 期货 −0.5% | 本次读取被拒（链接不在可读集合内），搜索也没再找到 | 没有用 −0.5%，改用两家可读来源（见“新来源”） |
| Taipei Times 12/6 头版（审计引用） | 台湾出货审查、台湾经济部考虑扩大出口管制 | 本次读取被拒 | 出货审查改用 SEC 原文；“台湾经济部考虑扩大管制”没写进终稿 |
| Treasury Daily Par Yield Curve / Real Yield Curve（2026 年 12 月） | 12/4 的 2 年期收益率、10 年期 TIPS real yield | 本次读取被拒 | 2 年期只写盘中值；real yield 写没查到 |
| pro.thestreet.com 12/7 财报页 | 周一财报名单 | 页面是 10/15 的缓存，正文写 0 家，标题写 MDB、GTLB、SAIC，自相矛盾 | 不用，改用 Stocktitan |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| [Newsquawk Treasury wrap](https://www.newsquawk.com/headlines/treasury-wrap-t-note-futures-h7-settles-12-ticks-higher-at-105-28)（12/4 20:50 UTC） | 结算读数“2-year −0.6bps at 4.858%”“10-year +0.8bps at 5.076%”和同一条的“T-note futures settles 12 ticks higher”以及“bull steepens”方向矛盾 | 12 ticks（0.375 点）约等于 10 年期收益率 −4 到 −5bp；Sheet 的 TNX 12/4 为 50.22、changepct −1.06%，推算 12/3 收盘约 5.076%，正好等于 Newsquawk 写的 12/4 数；Finimize 12/4 早盘 10 年期 5.036%（−4bp） | 这两个收益率都不用。10 年期按规则用 Sheet（5.022%）。审计 O3 建议用 4.858%，我不同意 |
| 金十 20:05 “纳指期货下跌 1%”；[Global Eye 24](https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433) “Nasdaq futures deepened losses to 1.1%”（约 20:56） | 和同一时段两家主流来源差很多 | Bloomberg（swissinfo）20:33：Nasdaq 100 期货 −0.3%；Investing.com 20:51：−0.40%。可能是合约不同（Nasdaq Composite 相关产品 vs Nasdaq 100 期货）或时点不同，原文没说 | 终稿用 Bloomberg 和 Investing.com，把冲突写出来。Global Eye 24 自称“with AI assistance”，只用它的 Taiex 点位，并和 Bloomberg 的“超 4%”并列 |
| 金十 12/6 09:24 “Nvidia 暗盘涨超 5.5%” | 周日上午没有常规的隔夜交易时段（Nasdaq 23 小时交易 21:00 才开始），交易场所、基准价都不明 | 同晚美股期货在跌、台湾大跌 | 只作新闻提及，不作概率的抵消项（同意审计 W3） |
| 金十 12/6 19:57 华硕、仁宝否认暂停出货 vs [AI Weekly（转述 Nikkei）](https://aiweekly.co/alerts/compal-and-asus-freeze-nvidia-server-shipments-as-us-checks-bite)（12/2）、[Blockonomi](https://blockonomi.com/nvidia-corporation-nvda-stock-plunges-7-81-as-taiwan-ai-server-shipments-face-suspension/)（12/4） | 互相矛盾 | AI Weekly：“Compal and Asus halted all Nvidia AI server shipments pending Global Trade Compliance reviews”；Blockonomi：“Nvidia has asked Taiwanese manufacturing partners, including Compal and AsusTek, to suspend shipments”；两页都没有提到否认 | 两边都写进终稿，不下结论。AI Weekly 和 Blockonomi 都是转述，不是一手 |
| [Global Eye 24](https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433) 的归因 | 把台湾下跌归因于周五费城半导体指数 −6.4%，没提 Nvidia 出货审查 | Bloomberg（swissinfo）写“Taiwan's benchmark index slumped over 4% as Nvidia said it's reevaluating some product shipments” | 归因用 Bloomberg |
| Stocktitan 对 Oracle 12/14 财报日期 | 页面说引自 Oracle 投资者 FAQ，我没有读到 Oracle 原页面；审计说 Reuters 只写“mid-December” | [Stocktitan](https://www.stocktitan.net/articles/earnings-calendar-week-of-december-7-2026) | 终稿写“Stocktitan 引 Oracle FAQ，未读到原页面” |
| Stocktitan 页面的自动摘要 | 页面后半段的机器摘要说周一没有财报，和同页表格（Toll Brothers 周一盘后）矛盾 | 同一页面 | 以表格为准 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/4 收盘 | S&P 500 7,297.07（−1.47%）、Nasdaq 24,186.78（−2.37%）、VIX 21.67（+17.39%）、TNX 50.22、NVDA 138.81（−7.81%）、ORCL 97.52（−9.42%）、SPLV 78.12（+0.45%） | 同 | Data Snapshot 2026-12-07 | 一致（金十写 S&P 7,297.03，按规则用 Sheet） |
| 12/4 | 牛熊线 | 7,406.53 / 7,187.61 | 7,297.07 × 1.015 = 7,406.526；× 0.985 = 7,187.614 | 草稿的 7,187.62 已改（审计 E3） |
| 12/4 | 距 10/6 高点 7,818.93 | −6.7% | 7,297.07 / 7,818.93 − 1 = −6.67%；高点来自 12/4 Position Decision | 一致 |
| 12/4 | Nvidia NT 10-Q：material weakness、PwC 意见“should no longer be relied upon”、“did not result in a misstatement”、台湾管制产品出货重新评估 | 同 | [SEC NT 10-Q](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)，签署日 12/4 | 一致。文件没写具体新期限，只勾选了 5 天宽限；12/9 是按到期日推算，和 watchlist、新闻摘要一致 |
| 12/2–12/3 | Blanche：Nvidia 不是调查对象 | 同 | [RealClearPolitics](https://www.realclearpolitics.com/technology/video/ag-blanche-nvidia-is-a-good-corporate-citizen-and-not-a-target-of-doj-investigation-2026-12-03)（12/3，“they're not a target of an investigation. And they haven't been.”）；[Newsquawk](https://www.newsquawk.com/headlines/us-ag-blanche-on-nvidia-nvda-says-the-doj-is-not-investigating-its-chip-sales-doj-does-have-multiple-probes-of-illegal-sales-of-chips)（12/2 19:11 UTC） | 一致（审计 E2 成立） |
| 12/6 | Blanche 在 ABC This Week：“no evidence of criminal wrongdoing” | 同 | [Investing.com](https://www.investing.com/news/stock-market-news/us-stock-index-futures-rise-on-nvidia-relief-fed-rate-hike-in-focus-5069805)（12/6） | 一致，金十原话现在有了英文来源。注意 [GMA 11/24](https://www.goodmorningamerica.com/news/story/trump-administration-assured-nvidia-huang-facing-criminal-charges-138405808) 是另一场（司法部记者会），不是 12/6 |
| 12/4 收盘定价 | FedWatch 12/9 加 25bp 96.6% | 同 | 金十 12/6 17:03 读数；[Kalshi 97%，FourWeekMBA](https://fourweekmba.com/ai-kalshi-puts-a-25bp-fed-hike-at-97-after-weak-jobs-data/)（12/4） | 数字一致；17:03 早于 18:00 期货开盘，所以是周五收盘的定价（审计 E1 成立） |
| 12/4 | 非农 −6,000、失业率 4.0%、时薪 +0.2%；Dow Jones 共识 +8.6 万 | 同 | [StockAnalysis](https://stockanalysis.com/news/us-jobs-report-november-2026/)（12/4 8:55） | 一致；Reuters 调查 +9 万（watchlist），两种口径都写 |
| 12/9 | Adobe 盘后，电话会 2–3pm PT | 同 | [Investing News Network](https://investingnews.com/adobe-to-announce-q4-fy2026-earnings-results-on-dec-9-2026/)（公司 11/30 公告） | 一致；12/5 周报写的 12/8 是错的 |
| 12/7–12/10 | 财报日期和 EPS 共识：Toll Brothers $4.88（12/7 盘后）、AutoZone $36.06（12/8 盘前）、Synopsys $3.09、Lululemon $0.98（12/8 盘后）、Broadcom $3.45、Adobe $5.11（12/9 盘后，电话会 17:00）、Ciena $1.77（12/10 盘前）、Costco $4.89（12/10 盘后） | 同 | [Stocktitan](https://www.stocktitan.net/articles/earnings-calendar-week-of-december-7-2026)（12/4 04:54，Nasdaq 共识截至 12/4 4:01） | 一致 |
| 12/4 | Oracle 5 年期 CDS 384.87bp（盘中）、2031 债 8.47%、2036 债 8.91% | 同 | watchlist（Reuters）；审计核对过 Reuters 转载 | 一致，本次没重开 |
| 12/4 | WTI 结算 83.15、Brent 91.63 | 同 | Newsquawk 标题；审计用 Xinhua 独立核对 | 一致，本次没重开 |
| 12/3 | HY OAS 3.48% | 同 | watchlist（FRED）；审计读到 FRED 下次更新 12/7 | 一致，本次没重开 |
| — | VIX 一周标准差 21.67 ÷ √52 ≈ 3.0%；情景模型：基准 30.9/38.3/30.9，−0.7% 时 23.2/37.3/39.5，−0.5% 时 25.2/37.8/36.9，−0.26% 时 27.9/38.2/34.0 | 用 −0.26% | 我用 Python 复算 | 和审计 W1 的数一致 |
| 10/28–29 等 | capex、云增速、未交付订单、FactSet 11/20、forward P/E、OpenAI 收入报道、CoreWeave、STT GDC、ZanKore、BCRED、通胀和就业分项 | 同 | 对照 watchlist 2026-12-07 的原文逐项比对 | 和 watchlist 一致；这些原始来源本次没有重开 |
| 12/5 周报 | 上周概率 20/45/35、Broadcom 下季营收共识 $37.3B、Dow −0.77%、Broadcom 12/4 约 −7.8%、费城半导体 −6.4% | 同 | Weekly Report 2026-W49 | 和周报一致；$37.3B 的原始来源没有独立核实 |

## 新来源（这次新找到并用进终稿的）

- [NVIDIA Form NT 10-Q（SEC）](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000095/q3fy27nt10-q.htm)，12/4：一手来源。原文：“NVIDIA is re-evaluating certain shipments of controlled products in Taiwan for compliance with U.S. rules and regulations, and any associated accounting, financial reporting and control implications.” 内部调查也覆盖“whether there have been violations of export control rules”。这比审计用的 Taipei Times、Investing.com 转述更硬，以后同类事项先查 SEC EDGAR。
- [Bloomberg 市场综述（swissinfo 转载）](https://www.swissinfo.ch/eng/stocks-drop-with-nasdaq-futures,-bitcoin-steady:-markets-wrap/92497430)，数据时点东京 10:33（20:33 ET）：S&P 500 期货 −0.2%，Nasdaq 100 期货 −0.3%，“Taiwan's benchmark index slumped over 4% as Nvidia said it's reevaluating some product shipments”。Bloomberg 原站读不到时，swissinfo 的转载正文可读。
- [Investing.com 期货快讯](https://www.investing.com/news/stock-market-news/us-stock-index-futures-rise-on-nvidia-relief-fed-rate-hike-in-focus-5069805)，20:51 ET：S&P 500 期货 −0.26% 报 7,285.75，Nasdaq 100 期货 −0.40% 报 26,826.50，Dow 期货 −0.4% 报 50,613.0；Blanche ABC 原话。注意：URL 写“rise”，正文标题已改成“fall”，页面在更新。
- [Investing.com: Nvidia reviews Taiwan chip shipments](https://www.investing.com/news/company-news/nvidia-reviews-taiwan-chip-shipments-amid-us-export-compliance-concerns-5068711)，12/5：Gigabyte GB300 NVL72 机柜经保修记录追溯，Gigabyte 说 2025 年底凭台湾出口许可卖给马来西亚客户；台湾总部客户收入 $30.3B，约占 $115.8B 季度收入的 26%（按客户总部）。
- [Reuters 经 Investing.com: Taiwan working with US to investigate transshipment](https://www.investing.com/news/stock-market-news/taiwan-working-with-us-to-investigate-transshipment-of-ai-servers-to-china-5069794)，12/6 晚：台湾经济部说正配合美方调查高端 AI 服务器经第三国转运到中国。
- [Global Eye 24](https://globaleye24.com/news/taiwans-taiex-plunges-5-pct-as-asian-stocks-and-us-futures-slide-4433)，12/7 约 01:56 UTC：Taiex −5% 到 38,911.07，KOSPI −2%，日经 −0.51%。AI 辅助写作的聚合站，只作点位参考。
- [Finimize](https://finimize.com/content/treasury-yields-slid-after-a-surprise-november-jobs-dip)，12/4 约 9:35 ET：2 年期盘中 4.813%（−4.9bp），10 年期盘中约 5.036%（−4bp）。盘中值，不是收盘。

## 给后面步骤的提示

- 12/9 之前，任何关于 Nvidia 10-Q 的判断先查 SEC EDGAR 有没有新文件（10-Q 或 8-K），不要只看转述。
- 2 年期和 real yield：Treasury 和 FRED 的 12/4 数据预计 12/7 起可读，下一份报告补上，并说明本期只有盘中值。

Status: complete
