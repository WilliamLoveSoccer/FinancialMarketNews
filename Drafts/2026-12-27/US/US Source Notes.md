# US Source Notes - 2026-12-27

- 写作时间: 2026-12-26 18:50 ET
- 对象: Reports/2026-12-27/US Market Report.md
- 输入: Drafts/2026-12-27/Data Snapshot.md (2026-12-26 17:03 ET 读表, Status: complete，周六，各行为 2026-12-24 收盘) ; Drafts/2026-12-27/News Summary.md (金十, 窗口 2026-12-26 00:08–16:56 ET, Status: complete) ; code/data/jin10/2026-12-25.md 和 2026-12-26.md
- 读取方式: 网页由抓取工具读取并摘录，部分是存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、等权指数、Nasdaq、Dow、VIX、TNX、DXY、GLD、NVDA、ORCL、IWM、QQQ、SOXQ | 2026-12-27 快照逐行 | 一致；和 2026-12-26 快照相同 |
| 本周涨跌、板块、宽度 | 上一份报告，分母 2026-12-18 | 沿用，没有新交易 |
| 距高点 −5.0% | 7,430.93 ÷ 7,818.93 − 1 = −4.96% | 我方计算 |
| forward P/E 17.45；差值 0.70 | 16.9 × 7,430.93 ÷ 7,196.60；100 ÷ 17.45 − 5.028 | 我方计算 |
| Brent 离 $95 4.6% | 95 ÷ 90.80 − 1 | 我方计算 |
| VIX 到 18 需升 21% | 3.18 ÷ 14.82 = 21.5% | 我方计算 |
| Lam 约 $7.9B，Applied Materials 约 $9.3B | 23.2 × 34% = 7.89；34.45 × 27% = 9.30 | 我方计算 |
| Micron 指引中点 +6.9% | 68.0 ÷ 63.61 − 1 | 我方计算 |
| Nvidia 距高点 −40.7% | 141.83 ÷ 239.24 − 1 | 我方计算，和 FinanceFeeds 一致 |
| 点阵图比区间中点高约 48bp | 4.6 − 4.125 = 0.475 | 我方计算 |
| 短期国债 $267B | 82 + 95 + 90 | 我方计算 |
| BB 和 CCC 利差相差 11.24 | 13.32 − 2.08 | 我方计算 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | high yield 3.55%，BB 2.08%，CCC 13.32% | FRED 三个页面 (原始来源)，2026-12-24 12:17 ET 更新 | 一致 |
| 2 | Micron 收入 $63.61B，指引 $68.0B ± $1.5B，毛利率约 87% | Micron 新闻稿 (原始来源) | 一致 |
| 3 | Micron 2027 财年 80% 已签约，HBM 2027 年售完 | Motley Fool 业绩会记录 (HBM 一句逐字读到，80% 来自工具摘要)；TIKR 引述相同 | 一致 |
| 4 | DDR5 2Gx8 现货 −16% | TrendForce 2026-12-23 (原始来源): “slide 16% Since Early December” | 一致；上一份报告经 VLSI Korea 的转述得到确认 |
| 5 | 利雅得 2 死 24 伤 | DPA 经 Yahoo News，和金十引沙特民防一致；AP 经 Washington Post 只看到标题 | 一致 |
| 6 | 伊朗称四艘油轮触雷 | Investing.com 经 Yahoo News、Gulf News、金十 | 说法一致；事件本身没有独立核实 |
| 7 | 法案没有查到签署 | Reuters 经 Moneywise (2026-12-26)、FinanceFeeds (2026-12-26 凌晨)；金十到 16:56 ET 没有签署消息 | 一致；白宫和 congress.gov 没有读到 |
| 8 | 加油机到佛罗里达州 | Miami Herald 经 The Spokesman-Review、The Aviationist、金十 | 一致 |
| 9 | 2 年期国债 11:30 ET，5 年期和 7 年期 13:00 ET | Saferate 引 Treasury 公告；JorgAI 写过去同日拍卖也是这个时间 | 一致；Treasury 原公告没读 |

## 失败
- Bloomberg (Oaktree)、ABC17 (CNN 古巴): robots.txt 拒绝
- FA Magazine、CNBC (AI 债务)、Washington Post (利雅得)、FourWeekMBA、StockMarketWatch、NewsNation、Oil & Gas Middle East: 客户端错误
- Investorideas: robots.txt 读不到
- Livemint (Oaktree): 抓取工具拒绝

## 有疑问
- 见报告 来源 的“有疑问”；影响结论的有三项: 油轮触雷没有独立核实 (N1)、法案晚间状态 (N3)、低评级债务的评级比例和收益率只来自金十 (N5)

## 匹配
- 金十的利雅得伤亡、油轮数量、加油机架次、Oaktree $1.7T、议员反对都和英文来源一致
- CCC 级收益率 18.4% 和 CCC 利差 13.32% 加约 5% 国债收益率大致吻合

## 新来源
- TrendForce 新闻页、Micron 新闻稿、Motley Fool 业绩会记录、Saferate、rateprobability.com、24/7 Wall St. (等权和宽度)、Global-View、FinanceFeeds、Dealroom、TMC Insight、The Aviationist、The Spokesman-Review、FXBrokerTrust、PiQ Markets、Political.org、COINTURK、igor'sLAB (只作合约价方向印证)
- 质量较低，只作辅助: PiQ Markets (自动生成)、The Factum (自动生成)、FXBrokerTrust (券商评测网站)、COINTURK

## 对上一份报告的检查
- 更正: 没有
- 已解决的疑问: 2 年期国债拍卖时间 (采用 11:30 ET)；DDR5 现货跌幅的时间段 (TrendForce 原页确认)
- 触发信号: 没有预设条件触发
- 状态变化: 没有
- 标记变化: policy-geopolitics 由 ➖ 改 🔺 (判断，不是预设条件)；1b 由 🔺 改 ➖ (没有新的恶化)；其余保持 ➖
- 改判条件有修改: policy-geopolitics (加入美国对古巴动武、Brent 2026-12-28 结算低于 $90.80)
- 覆盖缺口: 2026-12-25 16:44 ET 至 2026-12-26 00:08 ET 在两份新闻摘要窗口之间，已看金十原始文件；其中 2026-12-25 晚的油轮触雷说法并入 N1

Status: complete
