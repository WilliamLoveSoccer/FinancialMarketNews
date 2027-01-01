# US Source Notes - 2027-01-02

- 写作时间: 2027-01-01 18:43 ET
- 对象: Reports/2027-01-02/US Market Report.md
- 输入: Drafts/2027-01-02/Data Snapshot.md (2027-01-01 17:02 ET 读表, Status: complete，元旦，各行为 2026-12-31 收盘) ; Drafts/2027-01-02/News Summary.md (金十, 窗口 2027-01-01 00:06–17:05 ET, Status: complete) ; Drafts/2027-01-01/News Summary - Morning.md ; code/data/jin10/2027-01-01.md ; 金十快讯接口 (到 2027-01-01 18:29 ET)
- 读取方式: 网页由抓取工具读取并摘录，部分是存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、等权指数、Nasdaq、Dow、VIX、TNX、GLD、NVDA、ORCL、IWM、QQQ、SOXQ | 2027-01-02 快照逐行，和 2027-01-01 报告对比 | 一致；指数和 VIX 另有 PreMarket Daily 印证 |
| DXY 107.45 | 快照 (读数时间 2026-12-31 19:05)；上一份快照 107.47 | 采用新值；本周 107.45 ÷ 106.12 − 1 = +1.25% |
| WTI $80.87、Brent $90.33 | CEO Economy、FinFlash、PreMarket Daily | 一致 |
| 10 年期 real yield 约 3.01%，+11bp | 5.21 − 2.20；FRED DFII10 2026-12-30 为 2.90 | 我方计算，误差约 1bp；2026-12-30 验算 2.90 + 2.16 = 5.06，成立 |
| forward P/E 17.06；差值 0.661；改判线 5.36% 和 7,471 | 16.9 × 7,265.61 ÷ 7,196.60；100 ÷ 17.062 − 5.200 | 我方计算，和上一份报告相同 |
| S&P 500 到 7,196.60 −0.95%；VIX 到 18 +1.8%；到 7,378.44 +1.6% | 按 2026-12-31 收盘 | 我方计算 |
| Brent $84 至 $97；WTI $86.77 | 90.33 × 0.928 和 × 1.073；80.87 × 1.073 | 我方计算；幅度来自 Clash Report 的 −7.2% 和 +7.3% |
| 韩国芯片出口环比 +18.2% | 74.45 ÷ 62.98 − 1 | 我方计算；11 月值来自金十 2026-12-01 |
| Bitcoin −7.2% | 47,864 ÷ 51,600 − 1 | 我方计算；两个端点来源不同 |
| CRWV 本周 −9.6% | 51.57 ÷ 57.05 − 1 | 我方计算 |
| 利差 2026-12-23 到 2026-12-30 | FRED 逐行: high yield 3.55 → 3.56，BB 2.08 → 2.09，CCC 13.32 → 13.44，investment grade 0.96 不变 | 一致 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 美国恢复打击伊朗，Trump 确认 (N1) | The War Zone 和 Townhall 引 Truth Social 原文；CBS、USA Today、金十独立报道 | 一致；Truth Social 原帖没有打开 |
| 2 | 以色列军方恢复打击及目标 (N1) | The Defense Post 引以色列军方声明 | 单一转述来源，和 Axios 报道方向一致 |
| 3 | 没有能源设施被击中 (N1) | 查了 The War Zone、CBS、USA Today、ABC7、The Defense Post、The New Arab、Townhall、金十，都没有提到 | 截至 2027-01-01 18:40 ET；没有报道不等于没有发生 |
| 4 | 伊朗发射导弹 (N1) | 金十和 ABC7 (AP) 引伊朗国家电视台 | 两处一致，同一个原始说法；没有落点 |
| 5 | 2026-12-31 breakeven 2.20% (更正) | FRED T10YIE (原始来源)，2026-12-31 16:02 CST 更新 | 一致 |
| 6 | 2026-12-30 利差 3.56%、2.09%、13.44%、0.96% | FRED 四个页面 (原始来源) | 一致；上一份报告用转载的 3.56% 得到证实 |
| 7 | 出口法案成为法律 (N2) | Daily Letter 写 2027-01-01 成为法律；ROIC 引 Reuters；Troutman 对条文的分析 | 一致；congress.gov 没有读到 |
| 8 | 韩国 12 月芯片出口 $74.45B (N3) | Korea Times (Yonhap)、Trend & Ticker、Chip Dispatch，都引韩国贸易部 | 一致；贸易部原文没有读 |
| 9 | Jeffries 原话 (N5) | Reuters 经 WHTC 引 FT | 一致；FT 原文没有读 |
| 10 | 休市期间没有美国价格 (当天原因) | 快照各行日期为 2026-12-31；CEO Economy 和 PreMarket Daily 写明 2027-01-01 休市、2027-01-04 恢复 | 一致 |

## 失败
- NBC News 直播、Greenwich Time (AP)、IBTimes 墨西哥: robots.txt 不允许
- CNBC (两篇)、NewsNation、WJBF、ANI、WTRF、Times of Israel 2027-01-02 直播、Chip Dispatch 2026-12-11 文章: 客户端错误
- StockAnalysis CRWV 历史价格: 存档停在 2026-12-11，没有用
- NBC Washington 直播: 只有打击确认前的快照，没有用

## 有疑问
- 影响结论的有四项: 打击没有五角大楼或 CENTCOM 的正式声明 (N1) ; 伊朗导弹没有落点 (N1) ; “没有能源设施受损”只是没有查到报道 (N1、policy-geopolitics、inflation-data) ; 2026-12-31 real yield 是倒推值 (更正、1c、rates-fed)
- 其他见报告 来源 的“有疑问”

## 匹配
- 金十 2027-01-01 18:25 到 18:29 ET 的四条快讯 (美以打击、伊朗导弹、刺杀报道、Trump 确认) 和英文来源一致
- 金十的韩国出口总额和 Korea Times 一致

## 新来源
- 质量较高: Troutman Pepper Locke、Korea Times、WOSU、WHTC (Reuters)、The War Zone、CBS News、FRED T10YIE 的 2026-12-31 值
- 质量较低，只作辅助: Townhall、Breitbart (只用其引述的原文和 Axios)、Clash Report、Daily Letter、ROIC、Trend & Ticker、Nacionale、FourWeekMBA、Bitcoin Sistemi、FinFlash、FX Leaders

## 对上一份报告的检查
- 更正一项: 2026-12-31 收益率升幅的归因，主要是 real yield，不是通胀预期
- 补充: CRWV 收盘 $51.57、AMD 收盘 $466.37、2026-12-31 breakeven 2.20%
- 新闻摘要的问题: 窗口到 17:05 ET，漏掉美以打击 (第一批报道约 17:20 至 17:50 ET)；金十把打击前的决定报道归给 New York Times，英文来源归给 New York Post
- 触发信号: policy-geopolitics 的 🔺 条件“美国恢复对伊朗大规模打击”触发；其他预设条件没有触发
- 状态变化: 没有
- 标记变化: fundamentals、1a、1c、1d、rates-fed、inflation-data 🔺 → ➖ (没有新价格或新读数) ; policy-geopolitics 保持 🔺 (新触发) ; 1b、credit-funding 保持 ➖
- 改判条件有修改: policy-geopolitics 的 🔺 油价线从 $92.42 移到 $97，因为打击已发生，$92.42 只高 2.3%，不能区分风险溢价和供应冲击；增加伊朗和 UAE 的石油设施和海湾港口；🔻 条件换成宣布结束打击或 Brent 低于 $87.42 ; inflation-data 增加 WTI 高于 $86.77 和海湾能源出口中断

Status: complete
