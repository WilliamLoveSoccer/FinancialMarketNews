# US Source Notes - 2026-12-25

- 写作时间: 2026-12-24 18:46 ET
- 对象: Reports/2026-12-25/US Market Report.md
- 输入: Drafts/2026-12-25/Data Snapshot.md (2026-12-24 17:02 ET 读表, Status: complete) ; Drafts/2026-12-25/News Summary.md (金十, 窗口 2026-12-24 00:00–17:32 ET, Status: complete) ; code/data/jin10/2026-12-24.md
- 读取方式: 网页由抓取工具读取并摘录，部分是当天的存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、等权指数、Nasdaq、Dow、VIX、TNX、DXY、GLD、NVDA、ORCL、IWM、QQQ、SOXQ | 2026-12-25 快照逐行 | 一致；三大指数另有 The Company Chronicle、Kalkine、Motley Fool 印证 |
| AVGO、AMD、MU、SPCX、ANT、TSLA 涨跌 | 用上一份报告收盘价重算 | 一致 |
| SOX 约 9,740 | 9,827 × 0.991 = 9,739；10,194 × (1 − 0.044) = 9,745 | 我方计算，两种算法接近；没有点位来源 |
| 本周涨跌 | 分母: 2026-12-18 收盘 7,301.33、24,888.18、49,574.63、2,687.17、17.39、106.44、333.99；Brent 90.02；WTI 2 月合约 80.69 | 我方计算；三大指数和金十、TheStreet Pro 一致；WTI 和 Reuters 的 −0.4% 不同 |
| 距高点 −5.0% | 7,430.93 ÷ 7,818.93 − 1 = −4.96% | 我方计算，TheStreet Pro 同 |
| forward P/E 17.45；差值 0.70 | 16.9 × 7,430.93 ÷ 7,196.60 = 17.450；100 ÷ 17.450 − 5.028 = 0.703 | 我方计算 |
| 改判线约 7,700，距离 3.7% | (100 ÷ 5.528) × 425.83 = 7,703；7,703 ÷ 7,430.93 − 1 = 3.66% | 我方计算 |
| 目标价上行空间 21.2% | 9,006.76 ÷ 7,430.93 − 1 | 我方计算 |
| Brent 离 $95 4.6% | 95 ÷ 90.80 − 1 | 我方计算 |
| 日波动 0.93% | 14.82 ÷ √252 | 我方计算 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 没有单一明确原因 | TheStreet Pro 没有列出原因，只说涨幅不依赖芯片股；The Company Chronicle、Kalkine、Motley Fool 归因于休战延期 | 来源分歧；休战消息 2026-12-23 15:50 ET 已公布，SOX 没有领涨，所以写“没有明确原因: 是” |
| 2 | Trump 会签、不否决 | NBC News 文章的 Yahoo 转载，12:38 ET 更新 | 一致；NBC 原页拒绝抓取 |
| 3 | SOX −0.2% → −1.4% → −0.9% | TheStreet Pro；收盘 −0.9% 另有 Stocktwits、Kalkine | 收盘一致；盘中时间线只有 TheStreet Pro |
| 4 | 法案 2026-12-21 送达，众议院 331–0 | govinfo BILLSTATUS (原始来源，2026-12-23 副本) | 一致；和 Trump 的说法冲突，已列入有疑问 |
| 5 | 中国确认休战延期 | gov.cn 英文版 (原始来源) | 一致；没有具体条款 |
| 6 | high yield 利差 3.55% | FRED BAMLH0A0HYM2，2026-12-24 12:17 ET 更新 (原始来源)；Equibles | 一致 |
| 7 | CCC 13.41%，investment grade 0.97% | FRED (原始来源)，都是 2026-12-22 的值 | 一致；2026-12-23 的值没读到 |
| 8 | 30 年期抵押贷款利率 7.21% | Freddie Mac 新闻稿经 GlobeNewswire (原始来源) | 一致 |
| 9 | Brent $90.80、WTI $80.93 | 金十、Global Oil Shock、Reuters 经 AOL | 一致；ICE 和 CME 原页没读 |
| 10 | 438 涨 / 60 跌；VIX 2026-09-22 以来最低收盘 | TheStreet Pro、Kalkine | 一致 |
| 11 | 2 年期收益率 4.86%，30 年期收益率 5.43% | TheStreet Pro、Trading Economics、Kalkine | 一致；Treasury 原页没读 |
| 12 | 2027-01 加息概率 85% | CME FedWatch 经金十、TheStreet Pro | 一致 |

## 失败
- CNBC (收盘直播、下周展望、板块 ETF)、UPI、Finviz: 客户端错误
- NBC News、Daily Herald、QNC News、InvestmentWatchBlog: robots.txt 拒绝
- FRED DFII10、SOFR: 抓取工具拒绝，改用 Dawn Run 转引
- moomoo (Nvidia 降级后的信用反应): 访问受限；Relevote: 只有空页面
- StockAnalysis 的 CRWV 页和板块 ETF 页: 2026-12-13 旧副本；Truths and News 板块页: 2026-08-10 数据；Kiplinger 财报日历: 2026-10 旧副本

## 有疑问
- 见报告 来源 的“有疑问”；影响结论的有三项: 上涨原因来源分歧 (当天原因)、法案送达日期冲突 (N1、policy-geopolitics)、AIStockWire 的法案时间表没有对法案原文 (N1、1b)
- 休战和芯片管制被中国分开处理，是我方判断

## 匹配
- 金十的收盘涨跌、油价结算、FedWatch 85%、房贷利率、NVDA、GOOGL 和 ANT 涨幅都和英文来源一致

## 新来源
- govinfo BILLSTATUS、gov.cn 英文版、Startup Fortune、Global Oil Shock、straits.live、Dawn Run、Equibles、People Matters、Advisor Perspectives (Bloomberg 转载)、AIStockWire、Admirals、CIBC 日历、eOption、Mugglehead、MarketBeat

## 对上一份报告的检查
- 更正: 没有。上一份报告 1b 和 policy-geopolitics 改 🔻 的理由之一 (Trump 对法案有保留) 当时属实，2026-12-24 被他自己推翻
- 触发信号: 1d 改支持的条件触发 (S&P 500 7,430.93 高于 7,196.60，VIX 14.82 低于 18)；high yield 利差继续低于 3.70%，credit-funding 维持中性；其他条件没有触发
- 状态变化: 1d 由中性改支持
- 标记变化: policy-geopolitics 由 🔻 改 🔺；1b 由 🔻 改 🔺；inflation-data 由 🔺 改 ➖；fundamentals、1d、credit-funding 保持 🔻；rates-fed、1a、1c 保持 ➖
- policy-geopolitics 和 1b 的标记不是由预设条件触发，报告里已写明依据
- 改判条件有修改: 1b (加入 SOX 收复 10,125.62 改中性、法案签署后的观察条件)、1d (新增支持状态的退出条件)、policy-geopolitics (法案否决路径基本关闭)、inflation-data (加入非农低于 0)
- 未完成的检查: 2026-12-17 之后 Oracle、CoreWeave 的 CDS 水平和债券收益率，仍没查到；只查到 2026-12-22 的 CDS 变化

Status: complete
