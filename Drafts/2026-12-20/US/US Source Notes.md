# US Source Notes - 2026-12-20

- 写作时间: 2026-12-19 18:46 ET
- 对象: Reports/2026-12-20/US Market Report.md
- 输入: Drafts/2026-12-20/Data Snapshot.md (2026-12-19 17:03 ET 读表, Status: complete) ; Drafts/2026-12-20/News Summary.md (金十, 窗口 2026-12-19 00:10–17:05 ET, Status: complete) ; code/data/jin10/2026-12-18.md 和 2026-12-19.md
- 休市: 2026-12-19 是周六；快照各行日期为 2026-12-18，标旧数据但就是最后收盘
- 读取方式: 网页由抓取工具读取并摘录，部分是存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、Nasdaq、Dow、VIX、10 年期收益率、DXY、GLD、NVDA、ORCL | 2026-12-20 快照逐行 | 一致 |
| 本周 S&P 500 +3.33%、Nasdaq +5.51%、Dow +1.19%、VIX −25.2%、GLD −2.00% | 对 2026-12-11 收盘 | 一致 |
| DXY 106.44 | 快照；上一份报告写 106.45 (2026-12-18 17:02 ET 读表) | 用新快照 |
| forward P/E 约 17.1 | 16.9 × 7,301.33 ÷ 7,196.60 = 17.15 | 我方计算 |
| 盈利收益率差 0.85 个百分点 | 100 ÷ 17.15 = 5.832；5.832 − 4.979 = 0.853 | 我方计算 |
| real yield 差约 3.0 个百分点 | 5.832 − 2.86 = 2.97 | 我方计算，两端差一天 |
| 隐含 EPS $426 和 $424 | 7,196.60 ÷ 16.9 = 425.8；7,046.57 ÷ 16.6 = 424.5 | 我方计算；P/E 只有一位小数，+0.3% 的误差范围约 ±0.6 个百分点 |
| 本周涨幅约九成来自估值 | 1 − 0.32 ÷ 3.33 = 90% | 近似，受上一行的取整误差影响，且起点日期差一天 |
| 目标价高 23.4% | 9,006.76 ÷ 7,301.33 − 1 | 我方计算 |
| 差值 0.5 对应指数约 7,770 | 100 ÷ 5.479 = 18.25；× 425.8 = 7,772 | 我方计算 |
| Brent 离 $95 5.5% | 95 ÷ 90.02 − 1 | 我方计算 |
| TeraWulf 每年约 $89M | 1.6875% × $5.25B = $88.6M；金十写 $89M | 一致 |
| CoreWeave 2032 年债多付约 10.4 个百分点 | 15.19 − 4.82 | 我方计算 |
| 铜矿停产约 4,500 吨 | 165,000 ÷ 365 × 10 = 4,521 | 我方计算 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 47 个实体进 Entity List，2026-12-18 生效，宽限到 2027-01-19 | Federal Register 公告 2026-26009 “This rule is effective December 18, 2026.” | 原始来源一致 |
| 2 | forward P/E 16.9，CY2027 +16.4%，Q4 +29.1%，指引 59/54 | FactSet Earnings Insight 2026-12-18 PDF | 原始来源一致 |
| 3 | 10 年期 real yield 2.86% (2026-12-17) | FRED DFII10，2026-12-18 15:16 CST 更新 | 原始来源一致 |
| 4 | S&P 500 调整: LNG、ROIV 加入，ARE、MOS 退出，没有 ANT | S&P Dow Jones Indices 2026-12-04 公告 | 原始来源一致 |
| 5 | 2026-12-18 信用继续好转 | Credit Bubble Bulletin: high yield 利差周五收 338bp；CoreWeave 和 Oracle 现券收益率下降 | 单一来源；和 FRED 2026-12-17 方向一致 |
| 6 | 关税退款最多 $30B，60 天更新系统 | International Trade Today (Slip Op. 26-156)、Reuters | 两家一致；原判决页打开为空 |
| 7 | Ras Isa 打击和红海港口威胁 | Reuters 经 The Irish Times、ThePrint；Anadolu 点名吉达 | 一致 |
| 8 | 四艘油轮爆炸 | 伊朗革命卫队；Reuters “could not immediately verify” | 未证实，报告已写明 |
| 9 | 沙特炼油厂没有证实受损 | Unbiased Headlines、OilPrice 经 Energy News Beat | 一致 |
| 10 | Brent $90.02、WTI $81.25 | Energy News Beat，和上一份报告的 The Circuitry、AP 一致 | 一致 |

## 失败
- Federal Register PDF 第一次被抓取工具拒绝，搜索返回同一链接后打开成功；FactSet 2026-12-18 PDF 同样
- CNBC (Entity List、2027 策略师调查)、Washington Times、Swingfolio、FourWeekMBA (两页)、The Company Chronicle: 客户端错误
- US News、Star Advertiser、NST、The Globe and Mail: robots.txt 不允许
- CourtListener 判决页: 内容为空
- MarketScreener 的 FactSet 文章: 需要登录

## 有疑问
- Credit Bubble Bulletin 的 high yield 利差没写指数；2026-12-17 单日 −33bp，FRED 同日 −18bp
- Entity List 公布时刻: 公告摘要写 2026-12-18 12:30 ET 提交，未在原文看到；Newzino 14:14 ET，IBTimes 经 Yahoo 14:47 ET
- 首次列入 Megaspeed 的日期: BigGo 写 2026-11-23，Newzino 写 2026-11-25；报告没用
- FactSet 2026-12-11 版指引家数: 正文 57/53，另一处写 56/108；报告用 57/53
- 初请日期: Schwab 写 2026-12-24，上一份 Outlook 引 GovExec 和 Finance Calendar 为 2026-12-23；报告用 2026-12-23
- Cook: 最高法院裁决内容来自二手报道
- 2027-01 加息概率: 82.7% (CME FedWatch 经金十, 18:39 ET)、85% (TheStreet Pro, Bloomberg 经 Schwab)、约 83% (Global View)

## 匹配
- 金十的 Ras Isa、关税退款、Cook、芯片分歧都和英文来源一致

## 新来源
- FactSet 2026-12-18 完整版 PDF、Federal Register 公告、Credit Bubble Bulletin、International Trade Today、Energy News Beat、Gulf News (UKMTO 周报)、FinanceFeeds 和 EconoTimes (Bitcoin)

## 对上一份报告的检查
- 更正 1 条: 2026-12-19 报告写“芯片政策没有新规则”，漏了 2026-12-18 生效的 Entity List 公告
- 更新: forward P/E 换算基准由 2026-12-11 版换成 2026-12-18 版，17.2 → 17.1 倍，差值 0.83 → 0.85 个百分点；real yield 由 2.81% (2026-12-16) 更新到 2.86% (2026-12-17)
- 上一份报告写没查到 FactSet 完整版和 2026-12-18 的利差，今天都补上 (利差不是 FRED 口径)
- 触发信号: 今天没有交易，没有一条触发

Status: complete
