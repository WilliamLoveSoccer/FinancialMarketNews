# US Source Notes - 2026-12-21

- 写作时间: 2026-12-20 18:45 ET
- 对象: Reports/2026-12-21/US Market Report.md
- 输入: Drafts/2026-12-21/Data Snapshot.md (2026-12-20 17:02 ET 读表, Status: complete) ; Drafts/2026-12-21/News Summary.md (金十, 窗口 2026-12-20 00:00–17:31 ET, Status: complete) ; code/data/jin10/2026-12-20.md (17:31–18:04 ET 的期货开盘条目)
- 休市: 2026-12-20 是周日；快照各行日期为 2026-12-18，标旧数据但就是最后收盘
- 读取方式: 网页由抓取工具读取并摘录，部分是存档副本或镜像，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500 7,301.33、Nasdaq 24,888.18、Dow 49,574.63、VIX 17.39、TNX 49.79 (4.979%)、DXY 106.44、GLD 333.99、NVDA 141.22、ORCL 120.46 | 2026-12-21 快照逐行 | 一致，和上一份报告相同 |
| 当日涨跌 +1.46%、+1.92%、+1.23%、−14.67%、+0.35%、−1.53%、+2.50%、+0.37% | 快照 changepct | 一致 |
| 上周 S&P 500 +3.33%、Nasdaq +5.51%、Dow +1.19% | 上一份报告；The Company Chronicle 写 +3.33%、+5.51%、+1.19% | 一致 |
| 快照 IWM +0.71%、SOXQ +0.11% | 对上一份报告的指数 Russell 2000 +0.72%、SOX +0.14% | 方向和幅度接近，表内仍用指数 |
| S&P 500 期货 +0.1%、Dow 期货 +55 点 +0.1%、Nasdaq-100 期货持平 | CNBC 经 KhanList (18:06 ET)；金十纳指期货 +0.02% (18:00 ET) | 一致 |
| WTI 期货 $80.96 −0.7% | 金十 18:01 ET；对 1 月合约结算 $81.25 是 −0.36% (我方计算) | 基准合约不明，列有疑问 |
| Brent 离 $95 5.5% | 95 ÷ 90.02 − 1 = 5.53% | 我方计算 |
| FedWatch 83.8% | 金十 17:15 ET；CNBC “nearly an 83%” | 一致 |
| forward P/E 17.1、差值 0.85 | 沿用上一份报告的计算，价格和收益率没有变化 | 不变 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | Chip Security Act 随 Export Controls Modernization Act 由参议院一致通过，要求位置验证等安全机制 | Cotton 参议员办公室新闻稿 2026-12-20 (原始来源): “the Senate unanimously passed the Chip Security Act” | 原始来源一致；“unanimous consent”和 S.6088 编号来自 GSM 引 Congressional Record |
| 2 | 联军只证实吉达 Khazeen Gas Company 被击中；吉赞港、泵站未证实 | GSM Global News 页脚 “Source: Reuters”；tafs.uz 说损坏说法 “have not yet been confirmed” | 两家一致说未证实；Reuters 原文没打开 |
| 3 | 巴士拉港两艘油轮被无人机波及，无伤亡 | Reuters 经 WTAQ (US News 原页 robots.txt 拒绝) | 一致；没有出口中断的报道 |
| 4 | 期货开盘 S&P 500 +0.1%、Dow +55 点 | CNBC 直播经 KhanList 镜像，18:06 ET；CNBC 原页客户端错误 | 镜像一致；和金十纳指 +0.02% 同方向 |
| 5 | OpenAI 芯片抵押贷款期限 5 年 → 最短 3 年 | FT 经 Let's Data Science 和 Longbridge；FT 原文没读 | 两家二手转述一致；金额未披露 |
| 6 | Anthropic 限制 pretraining 研究，2026-12-18 公布 | Android Headlines、Crypto Briefing；Anthropic 博客页打不开 | 二手一致；报告不以此判断状态 |
| 7 | 当天原因的检查: 中东说法如被市场当真，油价应涨、股指应跌 | 实际 WTI 期货 −0.7% (金十)，S&P 500 期货 +0.1% (CNBC) | 吻合“没有被定价为供应中断”；样本只有开盘几分钟 |

## 失败
- CNBC 直播原页: 客户端错误，改用 KhanList 镜像
- US News (Reuters 巴士拉): robots.txt 拒绝，改用 WTAQ
- FRED BAMLH0A0HYM2、DFII10、DGS2、BAMLC0A0CM: 抓取工具拒绝 (PROVENANCE_REQUIRED)，沿用 2026-12-17 读数
- Anthropic 博客 expanding-safeguards-ai-research: 抓取工具拒绝

## 有疑问
- WTI 期货 −0.7% 的基准合约不明 (对 1 月合约只有 −0.36%)
- The Company Chronicle 引 Yahoo 连续合约 2026-12-18 WTI $80.69、Brent $87.80，和结算价 $81.25、$90.02 不同；它自称 indicative
- 2 年期收益率 4.81% (The Company Chronicle 引财政部) 对 4.822% (TheStreet Pro)，口径不同
- 初请预期 187,000 (上一份报告) 对 190,000 (The Company Chronicle)
- FX Leaders 的期货上涨原因 (Apple–Micron $8.5B) 是 2026-12-16 旧消息，且只有摘要可读
- GSM 说联军证实吉达一处，tafs.uz 说沙特未评论新说法
- FedWatch 周末从 82.7% 变 83.8%，期货没有交易，差别来自页面计算

## 匹配
- 金十的胡塞武装三次行动、巴士拉油轮、参议院芯片法案、OpenAI 贷款收紧、Anthropic 抵制、FedWatch 都和英文来源一致
- 金十把 Anthropic 消息放在 2026-12-20，英文来源说 2026-12-18 公布，2026-12-19 起发酵；报告用 2026-12-18

## 新来源
- Cotton 参议员办公室新闻稿、GSM Global News、tafs.uz、WTAQ (Reuters 转载)、Let's Data Science、Longbridge、Android Headlines、Crypto Briefing、KhanList (CNBC 镜像)、The Company Chronicle、FX Leaders

## 对上一份报告的检查
- 没有更正
- 更新: FedWatch 82.7% → 83.8%；PCE 总体同比预期 3.7% 由 CNBC (Dow Jones) 印证
- 上一份报告写“周末股指或原油的可靠报价”没查到，今天补到期货开盘读数
- 标记变化: fundamentals 和 1b 由 ➖ 改 🔺 (OpenAI 融资收紧、芯片法案)；policy-geopolitics 由 🔺 改 ➖ (新增说法未证实，油价开盘小跌)；credit-funding 由 🔻 改 ➖ (没有新利差，OpenAI 消息记在 1b)
- 触发信号: 今天没有现货交易，没有一条触发

Status: complete
