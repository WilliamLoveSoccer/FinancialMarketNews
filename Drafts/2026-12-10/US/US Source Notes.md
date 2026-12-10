# US Source Notes - 2026-12-10

写于 2026-12-09 约 19:15–20:30 ET（S5，D = 2026-12-10）。对象：`Reports/2026-12-10/US Market Report.md`。依据：草稿（S3，Status: complete）、审计（S4，Status: complete，“修改后通过”）、Data Snapshot 2026-12-10、2026-12-09、2026-12-05，以及我这次自己打开或搜索到的来源（标“本次核对”）。审计已核对、我没能重开的来源标“经审计”。时间均为 ET，除非另注。

## 失败的来源（读不到）

| 来源 | 想要的内容 | 结果 | 处理 |
| --- | --- | --- | --- |
| [CNBC：Broadcom Q4 2026（12/9）](https://www.cnbc.com/2026/12/09/broadcom-avgo-q4-2026-earnings-report.html) | 盘后涨跌、LSEG 共识、担保 | client_error | 盘后价用 Investing.com |
| [Broadcom 8-K（10 月，残值担保）](https://www.sec.gov/Archives/edgar/data/0001730168/000119312526434271/d148323d8k.htm) | 最大负债约 $43B 的原文、提交日期 | 抓取工具不接受（URL 不在可读集合，后续搜索也没返回 sec.gov 这一页） | 用 TIKR 10/31、FourWeekMBA 11/11 的转述；提交日期两家写法不一（审计写 10/26，FourWeekMBA 写 10/27），终稿写“10 月底” |
| [Bullished：担保 $50B](https://www.bullished.co/broadcom-expects-ai-lease-guarantees-to-reach-about-50-billion-as-financing-faces-c97a4c66/) | $1.5B → 约 $50B、CFO 原话、2028 站点 | 同上，不在可读集合；搜索没再返回该页 | 经审计；终稿标“据报道、原话没读到” |
| [Broadcom 新闻稿 64786](https://www.broadcom.com/company/news/financial-releases/64786) | 承租方是否点名 Anthropic | 不在可读集合 | 改读 24/7 Wall St. 转载的全文（本次核对） |
| [FinancialJuice CPI 预览](https://features.financialjuice.com/2026/12/09/us-cpi-prep-december-10th/)、[RBC](https://www.rbc.com/en/economics/us-week-ahead/us-week-ahead-fed-hike-wont-solve-the-inflation-problem/) | 两位小数银行预测；RBC 0.3% | 不在可读集合 | 银行预测标“未复核”；RBC 经审计 |
| [Morningstar：shutdown-affected November CPI](https://www.morningstar.com/economy/how-navigate-shutdown-affected-november-cpi-report) | 是否是 2026 年的共识 | client_error | 不用 |
| [yournews.com：参议院推迟表决（12/9）](https://yournews.com/2026/12/09/7301513/senate-delays-vote-on-sweeping-year-end-spending-package-as-government/) | 晚间进展 | robots 拒绝 | 改用 The Washington Sun |
| [Barchart：Broadcom 电话会分析师提问](https://www.barchart.com/story/news/681945/5-must-read-analyst-questions-from-broadcoms-q4-earnings-call) | 担保问答 | 返回空页 | 不用 |
| [EIA WPSR 摘要 PDF](https://ir.eia.gov/wpsr/wpsrsummary.pdf) | 截至 12/4 当周库存 | 返回的是 2025-12-05 那周的旧缓存 | 终稿删掉 EIA 数字，只留方向 |
| Nvidia 10-Q 原文（sec.gov） | 应收账款、调查、neocloud 措辞 | 审计和我都没打开 | 应收账款等改用 Trefis、TIKR 核对；neocloud 延后措辞仍只有 Jin10 |

## 存疑的来源

| 来源 | 问题 | 证据 | 处理 |
| --- | --- | --- | --- |
| **Google Sheet TNX 的涨跌基准** | 12/9 行 49.37、−1.34%，数值已刷新；但 −1.34% 是相对 12/8 行的 50.04，而 12/7、12/8 两行都是 50.04、13:59（12/9 Source Notes 已记） | 49.37 / 50.04 − 1 = −1.34%（本次复算）；12/8 表外收盘约 5.03%（Eurasia，12/9 终稿） | 终稿写 10 年期 4.937%，当天约 −7 到 −9bp 并说明两种基准；**给 S6 / S7：** Sheet 的 TNX changepct 在 12/9 仍以卡住的 5.004% 为基准，不要直接当日变动用 |
| 审计的“Yahoo 收盘 4.937%、−6.7bp” | 和 Sheet 完全一样，可能是同一数据源 | 我没打开 Yahoo 页（搜索没返回该页） | 只当 4.937% 的佐证，不当 −6.7bp 的独立确认 |
| Investing.com 文字稿页 | 只有约 40% 是逐字原文，其余是机器摘要 | 本次核对：逐字有“only two customers are receiving such support”（文章部分）、“For 2028, there are more than enough LPS sites”；约 40 个站点、约 60%、$1.5B、$50B、“some delays” 只在文章或摘要部分 | 终稿区分原话和转述 |
| GuruFocus：Broadcom 上调 $125B（12/9 16:28） | 写“semiconductor revenue of $30.1 billion”，与 8-K 不符（审计核对 Q4 AI 半导体 $22.3B） | 本次核对 | 不用 |
| TradingEconomics 10 年期 4.93% / 4.95% 新闻页 | 是 9/17、9/22 的旧稿，搜索结果容易误当 12/9 | 本次核对 | 不用；侧栏的 12/9 标题（“Swings Lower”，4.96%）没打开 |
| Stocktwits、AOL 的 “Broadcom 盘后涨 / 跌” | 都是 2025 年 12 月 Q4 FY2025 的旧稿 | 本次核对：营收 $18.02B、2025-12-12 等 | 不用于 12/9 盘后；只用其 FY2025 Q4 营收 $18.02B 佐证一年前 free cash flow 占比 41.4% |
| Jin10 债务上限“截至 12/8 余 $4,800 亿” | 和 Fortune 截至 11/27 的算术结果相同，日期可能写错 | Fortune 12/1：受限债务 $40.62T（11/27 DTS），上限 $41.1T；借款约 $80 亿/天（本次核对） | 终稿用 Fortune 的 11/27 口径，不写 12/8 |
| TIKR 10/2 的“$42B” | 是另一笔贷款额度，不是 10/26 的残值担保 | 本次核对；XenoSpectrum 称更早一笔担保最高 $29B | 不和 $43B 混用 |
| Axios（8/17）俄亥俄租期 10 年 | DCK、IBTimes 写 20 年 | 本次核对 | 终稿不写租期 |
| BeInCrypto Nvidia 盘后 $125.87 → $136.00 | 单一来源，和 Jin10 “盘后跌 5%” 冲突 | — | 终稿保留单一来源标记 |

## 核对一致的来源

| 数据日期 | 指标 | 终稿用的数 | 核对来源 | 结果 |
| --- | --- | --- | --- | --- |
| 12/9 收盘 | S&P 500 7,258.07（+0.01%）、Nasdaq 24,063.38（+0.16%）、Dow 50,735.17、IWM 272.44、VIX 20.73、TNX 49.37、NVDA 132.82、ORCL 99.35、SPLV 77.06、SOXQ +3.25%、DXY 104.58 | 同 | Data Snapshot 2026-12-10 逐项比对；Jin10 收盘稿 S&P 7,258.08、Dow 50,735.06（初步读数） | 一致 |
| 12/4–12/9 | 本周至今 S&P −0.53%、Nasdaq −0.51%、SPLV −1.36%；距 10/6 高点 −7.2%；P/E 17.5 → 17.15；按 $427.70 约 16.97 倍、盈利收益率 5.89%、对 10 年期 +0.96pp、对 real yield +3.0pp；按 $402.64 约 18.0 倍；$415 比 $427.70 低 3.0%；Brent 到 $100 +11.5% | 同 | Python 复算（Snapshot 2026-12-05、2026-12-09、2026-12-10） | 一致 |
| 12/9 → 12/11 | 两天 σ = 20.73 × √(2/252) × 0.85 ≈ 1.57%；漂移 −0.05% 得 16.2 / 66.0 / 17.8；看跌 +2 后 16 / 64 / 20；点位 7,366.9 / 7,149.2；旧口径（12/4 起点）9.1 / 63.0 / 27.9 | 同 | Python 复算 | 一致；本周和下周两组都加到 100 |
| 11/1 季度 | Broadcom free cash flow 占比 37.7%（$13.344B / $35.44B）、一年前 41.4%（$7.466B / $18.02B）；回款天数 51.1 / 36.1；Q1 指引高于共识 4.0%–4.7%；营收同比 +96.7%；约 $50B 为 FY26 free cash flow 的 1.10 倍 | 同 | Python 复算；8-K 数字经审计；FY2025 Q4 营收 $18.02B（Stocktwits 2025 旧稿，本次核对） | 一致 |
| 12/9 | 2027 点阵 9 / 8 / 1，中值 4.625%；1 人从两次改三次 → 4.75% | 同 | Python 复算；点阵分布经审计（Yahoo） | 一致 |
| 12/4 | WSJ 调查：核心 CPI 环比 +0.3%（10 位）、headline −0.1%（11 位）、核心同比 2.9%、初请 19.0 万（前值 18.1 万）、成屋销售 360 万 | 同 | [Morningstar / Dow Jones，12/4 14:15](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)（本次核对） | 一致，审计 E1 成立 |
| 12/9 更新 | Continuum：核心 0.28%（“a third straight 0.3% increase”）、headline 约 +0.04% | 同 | [Continuum](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)（本次核对，部分付费墙） | 一致；注意它的同比预测（3.9% / 3.0%）高于 WSJ（3.7% / 2.9%） |
| 10/26–10/27 | Broadcom $63B 融资：SPV “lease them to Anthropic”；Broadcom 提供 residual value support “equivalent to the first lien portion”；Reuters 称一级部分约 $43.5B | 同 | [24/7 Wall St.](https://247wallst.com/cards/bank-of-america-blackstone-citi-and-morgan-stanley-announce-landmark-63-billion-avgo-press-release-01m5xk7f2rg0gbzn97wt189v5f)（Broadcom 10/26 公告全文）、[Khaleej Times（Reuters，10/27）](https://www.khaleejtimes.com/business/wall-street-banks-blackstone-line-up-63-billion-to-finance-broadcom-ai-chips-for-anthropic)（本次核对） | 一致，审计 O3 成立 |
| 10/31、11/11 | 8-K 最大潜在负债约 $43B，按租约未付余额 72.5% 减变卖价值；公司称发生概率低 | 同 | [TIKR（10/31）](https://www.tikr.com/blog/broadcom-sinks-5-5-as-its-43-billion-anthropic-backstop-meets-an-intel-led-chip-rout)、[FourWeekMBA（11/11）](https://fourweekmba.com/ai-broadcoms-ai-rack-backstop-can-reach-43b-1-8x-its-cash/)（本次核对；72.5% 在 FourWeekMBA 是摘要部分） | 一致，审计 E2 成立 |
| 11/17–11/19 | Nvidia 应收 $81.0B（7 月 $63.1B、1 月 $38.5B）、回款 64 天、investment-grade 客户更长账期（7 月 10-Q 已写 90 天到一年）；营收 $115.8B（+103%）；担保 $118B、俄亥俄 $105B（8 月首次披露）、neocloud 承诺 $32B；楼宇建成才生效，第一栋 fiscal 2029 | 同 | [Trefis（11/18）](https://www.trefis.com/articles/626053/why-do-nvidia-s-customers-owe-it-81-billion/2026-11-18)、[TIKR（11/19）](https://www.tikr.com/blog/nvidias-buyers-are-paying-more-slowly-its-free-cash-flow-is-the-test-after-a-record-quarter)、[DCK（11/18）](https://www.datacenterknowledge.com/data-center-chips/nvidia-ai-surge-comes-with-118-billion-in-guarantees)、[IBTimes（11/18）](https://www.ibtimes.com/nvidia-ai-infrastructure-guarantees-reach-118-billion-3809904)、[Axios（8/17）](https://axios.com/2026/08/17/openai-nvidia-ohio-data-center-sb-energy)（本次核对） | 一致；Nvidia 财报发布日 Trefis 写 11/17 |
| 12/9 盘后 | Broadcom 收 $316.37（+1.39%），盘后 +4.26% 到 $329.85；营收 $35.4B 对预期 $34.9B；EPS $3.91 对 $3.83；$20B 回购；“only two customers are receiving such support” | 同 | [Investing.com，页面写 12/10 00:20 发布，时区未写](https://ng.investing.com/news/stock-market-news/earnings-call-transcript-broadcom-tops-q4-2026-forecasts-lifts-ai-outlook-93CH-2853108)（本次核对） | 一致；盘后价没写时间 |
| 12/9 | 众议院 344–74 通过到 3/19 的临时拨款；Thune 推迟程序性表决；晚间民主党挡下第一步，Collins 称众议院版本可能是次优选择 | 同 | [The Hill 经 Yahoo（12/9，午后更新）](https://www.yahoo.com/news/politics/articles/thune-delays-vote-shutdown-motion-180442521.html)、[The Washington Sun（12/9 18:53）](https://www.washingtonsun.com/congress/government-funding-senate-negotiations-shutdown)（本次核对） | 一致；“白宫不接受含伊朗限制的法案”在原页是转述，终稿写“据报道” |
| 11/27、11/19 | 债务上限 $41.1T、受限债务 $40.62T（余额约 $4,800 亿，我方算术）；BPC：2027 年 2–3 月触及，X-date 2027 年 8–12 月 | 同 | [Fortune（12/1）](https://fortune.com/2026/12/01/congress-shutdown-debt-ceiling-spending-national-debt/)、[StockAnalysis（11/19）](https://stockanalysis.com/news/us-debt-limit-february-march-2027/)（本次核对） | 一致，审计 O5 用英文来源补上 |
| 其他 | FOMC 和 SEP、9 月 SEP 前值、Broadcom 8-K（营收、AI、EPS、free cash flow、应收）、FRED high yield 3.60 / 3.63、GDPNow 1.5%、Nvidia 无重述、Oracle 12/14 财报日期、初请共识 | 同 | 审计逐项核对，我没重开 | 经审计 |
| 其他经 watchlist 引用的条目 | 大厂 capex、云增速、free cash flow、CoreWeave、BCRED、CCC 利差、Oracle CDS、NAR 349 万、InvestmentNews 73.5% | 同 | 对照 `Drafts/2026-12-10/watchlist.md` | 和 watchlist 一致；原始来源没重开 |

## 新来源（这次新找到并用进终稿的）

- [24/7 Wall St.：Broadcom 10/26 公告全文](https://247wallst.com/cards/bank-of-america-blackstone-citi-and-morgan-stanley-announce-landmark-63-billion-avgo-press-release-01m5xk7f2rg0gbzn97wt189v5f) 和 [Khaleej Times（Reuters，10/27）](https://www.khaleejtimes.com/business/wall-street-banks-blackstone-line-up-63-billion-to-finance-broadcom-ai-chips-for-anthropic)：承租方 Anthropic、残值担保。
- [TIKR（10/31）](https://www.tikr.com/blog/broadcom-sinks-5-5-as-its-43-billion-anthropic-backstop-meets-an-intel-led-chip-rout)、[FourWeekMBA（11/11）](https://fourweekmba.com/ai-broadcoms-ai-rack-backstop-can-reach-43b-1-8x-its-cash/)：约 $43B 最大负债和算法。
- [Trefis（11/18）](https://www.trefis.com/articles/626053/why-do-nvidia-s-customers-owe-it-81-billion/2026-11-18)、[TIKR（11/19）](https://www.tikr.com/blog/nvidias-buyers-are-paying-more-slowly-its-free-cash-flow-is-the-test-after-a-record-quarter)：Nvidia 应收账款和账期，可替代打不开的 10-Q。
- [IBTimes（11/18）](https://www.ibtimes.com/nvidia-ai-infrastructure-guarantees-reach-118-billion-3809904)、[Axios（8/17）](https://axios.com/2026/08/17/openai-nvidia-ohio-data-center-sb-energy)：Nvidia 担保的披露时间。
- [Morningstar / Dow Jones（WSJ 调查，12/4）](https://www.morningstar.com/news/dow-jones/202612046105/consumer-price-index-seen-down-01-over-month-data-week-ahead)、[Continuum（12/9）](https://continuumeconomics.com/a/709c624a/preview-due-december-10-us-november-cpi-gasoline-to-slip-but-core-rate-to-remain-firm)：CPI 共识。
- [The Hill 经 Yahoo](https://www.yahoo.com/news/politics/articles/thune-delays-vote-shutdown-motion-180442521.html)、[The Washington Sun](https://www.washingtonsun.com/congress/government-funding-senate-negotiations-shutdown)：12/9 拨款进展。
- [Fortune（12/1）](https://fortune.com/2026/12/01/congress-shutdown-debt-ceiling-spending-national-debt/)、[StockAnalysis（11/19）](https://stockanalysis.com/news/us-debt-limit-february-march-2027/)：债务上限。

## 给后面步骤的提示

- **CPI（S6）：** 共识按 WSJ 调查核心 +0.3%、headline −0.1%；Continuum 未四舍五入 0.28%。读结果时看两位小数：0.26 左右是噪音，0.34 以上才算偏热；本周信号表里 0.3% 是震荡信号。
- **TNX：** Sheet 12/9 的 changepct 以卡住的 5.004% 为基准；当天实际变动相对 12/8 表外约 5.03% 约 −9bp。S6 读 Sheet 时继续看数值是否刷新。
- **Broadcom 担保：** $43B（10 月 8-K，单一 SPV 最大负债）和约 $50B（FY2027 末预计总敞口，两家客户）不是同一个口径；电话会原话仍没读到，下次可以找完整文字稿（Motley Fool 或公司 IR 网播）核对。
- **利益冲突：** 受担保的承租方之一是 Anthropic（公司公告已点名），涉及 Broadcom 担保、AI 监管和 Anthropic 指数纳入的段落都要写利益声明。
- Jin10 的 EIA、批发销售、MBA 数字下次要么在官网核对，要么只写方向；EIA 摘要 PDF 抓取会返回旧缓存，要用带日期的页面。
- 情景名：Direction call 写 看涨 / 震荡 / 看跌，Language 写 牛市 / 震荡 / 熊市，已连续四天提出，请 Will 统一。

Status: complete
