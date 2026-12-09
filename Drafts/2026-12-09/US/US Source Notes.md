# US Source Notes - 2026-12-09

写于 2026-12-08 约 19:15–20:15 ET（S5，D = 2026-12-09）。对象：`Reports/2026-12-09/US Market Report.md`。依据：草稿（S3，Status: complete）、审计（S4，Status: complete，“修改后通过”）、Data Snapshot 2026-12-09 和 2026-12-08，以及我这次自己打开或搜索到的来源（标“本次核对”）。审计已核对、我没能重开的来源标“经审计”。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [Treasury Daily Treasury Rates（TextView，type=yield / daily_treasury_ / real）](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=yield) | 12/8 官方 2 年、10 年、10 年 real 收益率（审计 E2） | 三个 URL 返回同一个空壳页面（“Loading selected Treasury rates”），数据由浏览器端加载；带年份参数的曲线页被抓取工具拒绝（不在可读集合内） | 用两家互不转载的英文收盘稿；12/9 后可用 FRED DGS10 或 H.15 定案 |
| [BLS Productivity and Costs](https://www.bls.gov/news.release/prod2.nr0.htm) | Q3 2026 修正稿（12/8 8:30 发布，见 [BLS 日程](https://www.bls.gov/productivity/schedule-releases.htm)） | 抓到的是 11/5 初值稿缓存（+3.6% / −0.7%） | 修正值 +4.9% / −2.0% 保留 (Jin10)，标“未经官方核实”，论证不依赖它 |
| [CNBC：Treasury yields edge higher ahead of Fed’s December meeting（12/8）](https://www.cnbc.com/2026/12/08/treasury-yields-fed-rate-decision-december.html) | 收盘收益率 | client_error | 改用 Eurasia |
| [Babypips 12/8 recap](https://www.babypips.com/news/daily-financial-forex-market-recap-2026-12-08) | 收盘收益率 | client_error | 同上 |
| [The National：Saudi 加油站遇袭（12/8）](https://www.thenationalnews.com/news/gulf/2026/12/08/four-workers-injured-as-houthi-drone-attack-causes-fire-at-saudi-gas-station/) | 目标性质、伤亡、作业影响（审计 E1） | 抓取工具拒绝（不在可读集合内），审计也没打开 | 只用标题（gas station、4 名工人受伤） |
| [Saudi Gazette：Khamis Mushait 加油站](https://saudigazette.com.sa/article/666647/saudi-arabia/houthi-drone-targets-private-gas-station-in-khamis-mushait-no-civilian-casualties)、[Zawya](https://www.zawya.com/en/world/saudi-led-coalition-says-yemens-houthis-attacked-gas-facility-2652976) | 同上 | client_error / robots 拒绝 | 改用 ARN |
| 审计引用的 Yahoo / ADVFN（贸易逆差）、Finexus（NFIB）、Al Jazeera 11/26 和 12/3 原文 | 复核审计 W2、E1 | 抓取工具拒绝（不在可读集合内）；搜索没再找到 Yahoo 和 Finexus 那两页 | 贸易逆差、NFIB 标“经审计”；Jazan 炼厂用多家搜索标题互证 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| **Google Sheet TNX（Data Snapshot 12/8 行）** | 疑似没有刷新 | 12/7 行：50.04、2026-12-07 13:59、−0.36；12/8 行：50.04、2026-12-08 13:59、changepct 0。数值和时间点完全相同，只有日期变了。Eurasia 收盘稿 10 年期 5.03%（+3bp），Beinsure 尾盘 5.028%（经草稿） | 终稿不把 5.004% 当 12/8 收盘，用表外约 5.03%。**给 S6 / S7 和 Will：** TNX 这一行可能连续几天停在 13:59 的同一个读数，读 Sheet 时要看 changepct 是否为 0、数值是否和前一天相同 |
| Jin10 “Khamis Mushait 天然气设施” | 很可能是 gas station 的误译 | The National 12/8 标题 “Saudi gas station”；[ARN（12/1 05:56）](https://www.arnnewscentre.ae/news/international/houthis-target-gas-station-in-saudi-arabias-khamis-mushait/) 写 11/30 同一地点 “privately owned gas station”、“limited fire”、“did not affect the station's operational capacity or cause any civilian injuries”（本次核对） | 终稿写“加油站”，Jin10 的说法注明 |
| Jin10 Q3 生产率修正值 +4.9% / ULC −2.0% | 没有官方或英文来源；搜索时 Nasdaq/RTTNews 一篇 **Q3 2025** 的稿子恰好也是 +4.9%（ULC −1.9%），数字巧合，不能排除串稿 | [BLS 页面](https://www.bls.gov/news.release/prod2.nr0.htm) 仍是 11/5 初值；[RTTNews 经 Nasdaq](https://www.nasdaq.com/articles/us-labor-productivity-surges-49-q3-much-more-expected) 讲的是 2025 年 Q3 | 终稿标未经官方核实；S3 下次要读 BLS 修正稿或 Dow Jones 稿再用 |
| Jin10 贸易逆差共识 $119.3B、NFIB 共识 98.2 | 和英文来源不一致 | 审计：Yahoo / ADVFN 共识 $119.0B，Finexus 共识 98.5（经审计） | 终稿用英文来源的共识 |
| Narrowit：Broadcom 下季营收共识约 $37B | 单一来源 | TradingKey（12/5）、TIKR（12/3）、Nasdaq/Motley Fool 预览都没有下季数（本次核对）；周报写 $37.3B，没写出处 | 标单一来源；终稿的门槛改以公司自己的 AI 收入指引 $21.7B 为主 |
| TradingKey：FY2027 AI 收入约 $115B | 文章说出自 Motley Fool，不是公司原话 | [TradingKey 12/5](https://www.tradingkey.com/analysis/stocks/us-stocks/262334945-broadcom-earnings-preview-options-10-percent-move-google-tpu-avgo-december-5-2026-tradingkey)：“Broadcom has pointed to about $115 billion of AI revenue in fiscal 2027… according to the Motley Fool”；Earnings Whispers 写 “targets of roughly $115 billion … $230 billion for fiscal 2028”（经审计） | 写成“约 $115B 的说法”，不写成公司正式指引 |
| CNBC 系转载（TokenPost、khanlist、whistlebuzz、briefs、myallies）10 年期 4.998% “flat” | 是 1:35 ET 的早间读数，不是收盘 | 本次核对：五页都写 “at 1:35 a.m. ET” 或没写时间；briefs.co 元数据的发布时间晚于修改时间，自相矛盾 | 只当 12/7 收盘水平的旁证（和 Sheet 的 5.004% 一致），不当 12/8 收盘 |
| Oracle CDS 12/7 400bp / 420bp（tl;dr、Global Eye 24） | 没有观测时间或数据来源 | 最后可靠值 12/4 384.87bp（Markit 经 Reuters，经审计 ROIC 12/4） | 继续不当作已确认 |
| Beinsure（广度 1.25 比 1、成交 168 亿股、IT +1.4%） | 审计和我都没打开；IT 领涨和 Motley Fool“工业领涨”冲突 | — | 终稿保留单一来源标记 |
| Mitrade 的 Broadcom 预览 | 是 TradingKey 的转载 | 本次核对：canonical 指向 TradingKey | 不算第二来源 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/8 收盘 | S&P 500 7,257.08（+0.48%）、Nasdaq 24,026.11（+0.84%）、Dow 50,738.80（+0.63%）、VIX 21.83（−6.15%）、NVDA 129.86（−0.77%）、ORCL 97.18（+2.5%）、SPLV 77.39（−0.37%）、DXY 104.74（+0.12%）、GLD 344.61（−0.51%）、IWM −0.35%、SOXQ −0.66% | 同 | Data Snapshot 2026-12-09，逐项比对；Jin10 收盘稿 S&P 7,256.97、Dow 50,738.62（初步读数，差 0.1 点以内） | 一致 |
| 12/8 | 10 年期约 5.03%（+3bp）、2 年期 4.84%（+5bp）、30 年期 5.39%（+4bp）；Alphabet −1.4%；S&P +0.5% | 同 | [Eurasia Business News（21:15 UTC）](https://eurasiabusinessnews.com/2026/12/08/stock-market-today-december-8-2026-u-s-stocks-edge-higher-before-the-fed-as-teslas-slide-deepens-oil-price-at-82)（本次核对，逐句引文）；12/7 H.15 2 年期 4.79%、10 年期 5.01%（经草稿）与 +5bp、约 +3bp 对得上 | 一致，审计 E2 成立 |
| 12/4–12/8 | 本周至今 −0.55%；距 10/6 高点 −7.2%；Nvidia 本周 −6.4%；Nasdaq 收复周一跌幅约 55%；P/E 17.5 → 17.1；按 $427.70 约 17.0 倍、盈利收益率 5.89%；对 10 年期（5.03%）约 +0.86pp、对 real yield 约 +3.0pp；按 $402.64 约 18.0 倍；Brent 到 $100 +10.2%；$415 比 $427.70 低 3.0%；Synopsys FY27 中值 +14.1%；Lululemon 扣退款 $1.18 | 同 | Python 复算 | 一致 |
| 12/8 → 12/11 | 三天 σ = 21.83 × √(3/252) × 0.85 ≈ 2.03%；漂移 −0.15% 时 看涨 20.8% / 看跌 25.2%，即 21 / 54 / 25；挪 3 点后 21 / 51 / 28；点位 7,148.2 / 7,365.9 | 同 | Python 复算（审计也复现了） | 一致 |
| 下周 | 21 / 48 / 31，加起来 100 | 同 | 加总 | 一致 |
| FQ4 2026 | Broadcom 共识营收约 $34.9B、EPS $3.82–3.83；options 约 9.8%；AVGO 12/3 收 $344.08 | 同（前两项） | [TradingKey 12/5](https://www.tradingkey.com/analysis/stocks/us-stocks/262334945-broadcom-earnings-preview-options-10-percent-move-google-tpu-avgo-december-5-2026-tradingkey)（本次核对）；Gotrade 12/7（经 watchlist）、CMC 12/4（经周报）也写约 10% | 一致；options 不再是单一来源（审计 W1 前半已解决） |
| 11/27 | ECB 12/17 开会；OIS 加 25bp 概率 94.4%，存款利率 2.50% → 2.75% | 同 | [MarketPulse 11/27 11:38 UTC](https://www.marketpulse.com/markets/hawkish-ecb-minutes-reinforce-expectations-of-a-december-rate-hike/)（本次核对） | 一致（审计 O3）；OIS 是 11/27 的定价，ECB 官网日程没打开 |
| 11/26 | Jazan 炼厂遇袭，一名工人死亡、部分作业暂停 | 同 | 多家搜索标题互证：[Al Jazeera](https://www.aljazeera.com/news/2026/11/26/attack-on-saudi-aramcos-jazan-refinery-kills-worker-disrupts-operations)、[Khaleej Times](https://www.khaleejtimes.com/world/gulf/saudi-arabia-jazan-aramco-refinery-attack-death-operations-halt)、[Sabq](https://sabq.org/en/article/worker-killed-others-injured-in-hostile-aerial-projectile-attack-on-jazan)、[Newsquawk](https://www.newsquawk.com/headlines/saudi-energy-ministry-says-a-worker-was-killed-in-an-attack-on-a-refinery-in-jazan)（本次核对，只读到标题） | 一致，审计 E1 成立 |
| 12/8 早间 | FedWatch 25bp 约 95% | 同 | [TokenPost（02:23 ET）](https://www.tokenpost.com/news/investing/71013)（本次核对的是收益率句子，概率经审计） | 一致 |
| 12/8 | Nvidia 10-Q 未提交，部分董事要求更多时间 | 同 | [Yahoo 标题](https://finance.yahoo.com/markets/stocks/articles/nvidia-10-q-delay-board-052603867.html)（本次搜索，约 20:00 ET 没有已提交的消息） | 一致 |
| 12/8 | BLS 修正稿发布日期 12/8 8:30 | 同 | [BLS 日程](https://www.bls.gov/productivity/schedule-releases.htm)（本次核对） | 一致（数值没核到） |
| 其他 | FactSet 12/4 版全部引用、Synopsys 8-K、Broadcom 9/2 指引、9 月 SEP、FRED high yield 3.48 / 3.55 / 3.63、10 年期标售、Oracle CDS 384.87bp、CPI / PPI 日程、DOJ 3/19 原起诉书、贸易逆差 $120.3B / $104.5B / 共识 $119.0B、NFIB 95.2 / 共识 98.5 | 同 | 审计逐项核对，我没重开 | 经审计 |
| 其他经 watchlist 引用的条目 | 大厂 capex、云增速、free cash flow、CoreWeave、SoftBank、STT GDC、ZanKore、BCRED、Nvidia 担保和台湾收入占比、Reuters 89bp | 同 | 对照 `Drafts/2026-12-09/watchlist.md` | 和 watchlist 一致；原始来源没重开 |

## 新来源（这次新找到并用进终稿的）

- [TradingKey：Broadcom 预览（12/5）](https://www.tradingkey.com/analysis/stocks/us-stocks/262334945-broadcom-earnings-preview-options-10-percent-move-google-tpu-avgo-december-5-2026-tradingkey)：共识、options 约 9.8%、$115B 的出处是 Motley Fool。
- [MarketPulse（11/27）](https://www.marketpulse.com/markets/hawkish-ecb-minutes-reinforce-expectations-of-a-december-rate-hike/)：ECB 12/17 和 OIS 定价。
- [ARN（12/1）](https://www.arnnewscentre.ae/news/international/houthis-target-gas-station-in-saudi-arabias-khamis-mushait/)：Khamis Mushait 11/30 那次的目标性质。
- Jazan 炼厂 11/26：Al Jazeera、Khaleej Times、Sabq、Newsquawk 的标题。
- [Yahoo：Nvidia 董事要求更多时间](https://finance.yahoo.com/markets/stocks/articles/nvidia-10-q-delay-board-052603867.html)（标题）。
- [BLS 生产率发布日程](https://www.bls.gov/productivity/schedule-releases.htm)。

## 给后面步骤的提示

- **TNX 行可能卡住：** 12/7 和 12/8 的 Snapshot 都是 50.04、13:59。S6 读 Sheet 时先看 TNX 的数值和 changepct；如果还是 50.04 / 0，用表外来源并标注。是否需要改 Sheet 公式是 Will 的决定，本步不改任何 Instructions。
- Treasury 官方曲线页抓不到数据（浏览器端加载）；收盘收益率先找当天的收盘稿（Eurasia 这次可读），第二天再用 FRED / H.15 定案。
- CNBC 系转载的收益率常是凌晨读数，引用前看时间。
- Broadcom 12/9 盘后：本稿门槛以公司 AI 收入指引 $21.7B 和约 $115B 的说法为主，下季营收共识约 $37B 只有单一来源。
- 情景名：Direction call 写 看涨 / 震荡 / 看跌，Language 写 牛市 / 震荡 / 熊市，已连续三天提出，请 Will 统一。

Status: complete
