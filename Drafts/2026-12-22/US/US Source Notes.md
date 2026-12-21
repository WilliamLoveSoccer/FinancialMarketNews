# US Source Notes - 2026-12-22

- 写作时间: 2026-12-21 18:41 ET
- 对象: Reports/2026-12-22/US Market Report.md
- 输入: Drafts/2026-12-22/Data Snapshot.md (2026-12-21 17:02 ET 读表, Status: complete) ; Drafts/2026-12-22/News Summary.md (金十, 窗口 2026-12-21 00:06–17:34 ET, Status: complete) ; code/data/jin10/2026-12-21.md (17:34–18:04 ET 的条目)
- 读取方式: 网页由抓取工具读取并摘录，多数是当天的存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500 7,349.16、Nasdaq 25,017.28、Dow 49,799.83、VIX 17.00、TNX 50.10 (5.010%)、DXY 106.19、GLD 331.29、NVDA 141.44、ORCL 120.98 | 2026-12-22 快照逐行 | 一致 |
| 10 年期收益率 +3.1bp | 50.10 − 49.79 (两天快照) | 我方计算；AP 写 4.98% → 5.01% |
| Russell 2000 2,695.66 (+0.32%) | AP 经 Yahoo Finance、The Company Chronicle、Vista Partners | 三家一致；快照 IWM +0.29% 同方向 |
| SOX 10,125.62 (−0.67%) | The Company Chronicle；TheStreet Pro 写 −0.7% | 一致；快照 SOXQ −0.70% 同方向 |
| 四天涨幅 +6.6% | 7,349.16 ÷ 6,893.46 − 1 = 6.61% | 我方计算，The Company Chronicle 同 |
| 距高点 −6.0% | 7,349.16 ÷ 7,818.93 − 1 = −6.01% | 我方计算 |
| forward P/E 17.3 | 16.9 × 7,349.16 ÷ 7,196.60 = 17.26 | 我方计算 |
| 差值 0.78 个百分点 | 100 ÷ 17.26 − 5.010 = 0.784 | 我方计算 |
| 改判线 指数约 7,730 | (100 ÷ 5.51) × 425.83 = 7,728 | 我方计算 |
| Brent 离 $95 4.8% | 95 ÷ 90.61 − 1 = 4.84% | 我方计算 |
| 分析师目标价上行空间 22.6% | 9,006.76 ÷ 7,349.16 − 1 = 22.55% | 我方计算 |
| WTI 两个合约 | 1 月 $81.94 (+$0.69) 金十；2 月 $81.67 (+$0.98) Investrade、TheStreet Pro | 都对，合约不同；1 月合约 2026-12-21 到期 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | high yield 利差 3.65% (2026-12-18) | FRED BAMLH0A0HYM2，2026-12-21 9:10 CST 更新 (原始来源) | 一致 |
| 2 | investment grade 利差 0.97% (2026-12-18) | FRED BAMLC0A0CM，2026-12-21 9:06 CST 更新 (原始来源) | 一致 |
| 3 | 众议院 331 对 0 通过出口管制法案 | ABC News、Axios、Quartz 三家，TheStreet Pro 说在收盘后 | 一致；国会记录没打开 |
| 4 | 主因: 六只大型股约占涨幅四分之三，Alphabet 近五分之一 | TheStreet Pro；等权指数 +0.3% 和宽度 301/196 支持 | 吻合；贡献比例没有自行重算 |
| 5 | 主因: Alphabet 因 Gemini Helium 上涨 | Motley Fool、Investing.com、TipRanks、The Company Chronicle 四家 | 一致；Artificial Analysis 原页没读 |
| 6 | 10 年期收益率收在 5% 以上 | 快照 5.010%；AP 5.01%；The Company Chronicle 引 Treasury par yield 5.02%；TheStreet Pro 5.02% | 一致 |
| 7 | 收益率上升和油价有关 | AP: “Yields climbed with oil prices” | 只有 AP 一家；本报告补充 2 年期收益率和加息定价也上升 |
| 8 | Broadcom 为 OpenAI Jalapeño 大部分融资兜底 | The Next Web、Benzinga、24/7 Wall St.、The Inference，都引 FT 2026-12-20 | 四家二手一致；FT 原文没读，金额未披露，未获公司确认 |
| 9 | 科威特应对导弹和无人机 | Reuters 经 Yahoo News UK (2026-12-21 22:06 UTC)、Middle East Eye | 一致；没有袭击方和损失 |
| 10 | 当天原因的检查: 利率和芯片是否支持上涨 | 收益率上升、SOX 下跌 | 不支持，所以不写利率或 AI 整体转好 |

## 失败
- CNBC (treasury yields)、ceoeconomy、swingfolio、stockmarketwatch: 客户端错误
- TheStreet Pro 的 stock-market-today 页、mlq.ai: 服务器错误
- Semafor: robots.txt 拒绝，改用 Longbridge 的转述
- ABA Banking Journal: 重定向循环，改用 The Company Chronicle
- Chicago Fed CFNAI 页: 能打开但没有数值，改用 FXEmpire 日历、TheStreet Pro 和金十
- FRED BAMLH0A3HYC: 读到的副本只到 2026-12-17
- stockanalysis CRWV: 副本只到 2026-12-11，CoreWeave 收盘价没查到

## 有疑问
- 板块: TheStreet Pro (指数)、TraderX、Unusual Whales (ETF) 三个口径不同；ETF 显示 Real Estate 和 Utilities 下跌，TheStreet Pro 说只有 Consumer Staples 下跌
- Broadcom 当日涨幅 +2.42% (AP、金十) 对 +2.2% (按收盘价计算)
- 30 年期收益率 5.40% 对 5.41%；2 年期收益率 4.86% 对 4.867%
- Chicago Fed 预期 +0.20 只有 FXEmpire
- 初请公布日期 2026-12-23 或 2026-12-24；新屋销售预期 649,000 (旧) 对 655,000 (MarketIntelLabs，AI 撰写)
- JPMorgan 2026 年 AI 投资级债: 近 $300B (金十) 对 $368B (搜索结果标题)
- Cook 2026-12-24 讲话 (金十) 对 ZeroHedge 说本周没有 Fed 讲话
- Vista Partners 写 ANT 市值 $1.7T，TraderX 写低于 $2T；报告没用市值

## 匹配
- 金十的收盘涨跌、Brent 结算、FedWatch 85%、众议院表决、Chicago Fed −0.15、G-SIB、科威特都和英文来源一致
- 金十的 WTI $81.94 是到期的 1 月合约，和英文来源的 2 月合约 $81.67 不冲突

## 新来源
- Investrade、MarketAlleys、Vista Partners、TraderX、Helious、Trading Economics、The Next Web、Benzinga、24/7 Wall St.、MarketBeat、ABC News、Axios、Quartz、TipRanks、Unusual Whales (本报告再次使用)、ZeroHedge (只用预期数字)、MarketIntelLabs (AI 撰写，只用新屋销售预期)

## 对上一份报告的检查
- 没有更正
- 触发信号: 10 年期收益率收在 5% 以上，rates-fed 标记改 🔺；high yield 利差第一个读数低于 3.70%，credit-funding 标记改 🔻，状态要等 2026-12-22 公布的第二个读数
- 未完成的检查: 上一份报告要看 2026-12-21 Oracle、CoreWeave 债券反应，当天数据没查到
- 预期更新: Conference Board 102.0 → 101.5；初请 187,000–190,000 → 188,000；新屋销售 649,000 → 655,000
- 标记变化: 1b 由 🔺 改 ➖；1c 由 ➖ 改 🔺；fundamentals 由 🔺 改 ➖；policy-geopolitics 由 ➖ 改 🔺

Status: complete
