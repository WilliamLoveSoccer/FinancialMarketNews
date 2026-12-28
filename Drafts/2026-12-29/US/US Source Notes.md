# US Source Notes - 2026-12-29

- 写作时间: 2026-12-28 18:46 ET
- 对象: Reports/2026-12-29/US Market Report.md
- 输入: Drafts/2026-12-29/Data Snapshot.md (2026-12-28 17:03 ET 读表, Status: complete) ; Drafts/2026-12-29/News Summary.md (金十, 窗口 2026-12-28 00:04–17:32 ET, Status: complete) ; code/data/jin10/2026-12-28.md (到 18:13 ET)
- 读取方式: 网页由抓取工具读取并摘录，部分是存档副本，没有人工逐字核对原页

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、等权指数、Nasdaq、Dow、VIX、TNX、DXY、GLD、NVDA、ORCL、IWM、QQQ、SOXQ | 2026-12-29 快照逐行 | 一致 |
| S&P 500 7,418.97、Nasdaq 25,090.63、Dow 50,481.92 | Yahoo Finance、The Company Chronicle、The Circuitry | 一致；金十 16:05 的 7,418.96 和 50,482.13 是初值 |
| 10 年期收益率 +0.8bp | 5.036 − 5.028 | 我方计算；The Circuitry 写 5.035%，+0.4bp |
| SOX +0.84% | 9,825.07 ÷ 9,743.25 − 1 | 和 The Company Chronicle 一致；Nasdaq 页净变动 +76.73 有约 5 点差 |
| SOX 盘中低点 −1.8% | 9,571.59 ÷ 9,743.25 − 1 = −1.76% | 和 TheStreet Pro “早盘最多 −1.8%” 一致 |
| 距高点 −5.1% | 7,418.97 ÷ 7,818.93 − 1 = −5.12% | 我方计算 |
| forward P/E 17.42；差值 0.70 | 16.9 × 7,418.97 ÷ 7,196.60；100 ÷ 17.42 − 5.036 | 我方计算 |
| 7,695 和 5.24% | 差值为 0.5 个百分点时的指数和收益率 | 我方计算 |
| 盘中低点 −0.70%，收回 0.54% | 7,379.10 ÷ 7,430.93；7,418.97 ÷ 7,379.10 | 我方计算 |
| VIX 到 18 需升 16.7%；日波动 0.97% | 18 ÷ 15.43 − 1；15.43 ÷ √252 | 我方计算 |
| 策略师目标 +11.2% | 8,250 ÷ 7,418.97 − 1 | 我方计算 |
| CRWV +1.30% | 57.79 ÷ 57.05 − 1 | 一致 |
| MU 约 $746.66 | 760.19 × (1 − 1.78%) | 我方计算 |
| Brent 3 月合约门槛 $87.42 和 $92.42；距离 5.0% | 90 − 2.58；95 − 2.58；92.42 ÷ 87.99 − 1 | 我方计算 |
| 其余成分股约 +2 点 | −12 − (−14) | 我方计算，两个数都已取整 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 商品逆差 $162.7B，进口 $373.6B，出口 $210.9B，资本品进口 $181.5B | Census CB26-208 原文 (原始来源) | 一致；金十数字相同 |
| 2 | SOX 收 9,825.07，低点 9,571.59 | Nasdaq 指数页 (原始来源) | 点位一致；该页涨跌幅栏显示 0.00%，是页面错误 |
| 3 | high yield 3.55%，CCC 13.32%，SOFR 4.22%，real yield 2.86% | FRED 四个页面 (原始来源) | 一致 |
| 4 | WTI $79.89，Brent $90.15 结算 | Rigzone 引 Bloomberg；The Circuitry 引 Reuters；金十 | 三处一致 |
| 5 | 2 年期 4.864%、5 年期 4.888% 拍卖 | TheStreet Pro 和金十 | 一致；Treasury 原始结果文件没有打开 |
| 6 | 设备股上涨 (当天原因的反证) | TheStreet Pro 和 FinancialMarkets.com 各自给出 LRCX +3.8%、KLAC +2.3%、ASML +4.3% | 一致 |
| 7 | 空袭古巴的时间和 Trump 的说法 | CBS 经 Rio Times；GV Wire (Reuters)；NPR 经 Babypips；金十 | 一致；Trump 当天的说法前后不同，报告两种都写 |
| 8 | OpenAI 未达内部目标 | FT 经 Yahoo Finance、Seeking Alpha；WSJ 2026-12 上旬经 Seeking Alpha、MLQ.ai (标题) | 一致，都是二手；FT 和 WSJ 原文没有读 |
| 9 | CXMT 移出 1260H 名单 | 四个英文来源引同一份 Federal Register 2026-26493 | 一致；Federal Register 原件没有打开。金十新闻摘要没有这一条 |
| 10 | 五只大型科技股合计 −14 点 | 只有 TheStreet Pro；等权指数 −0.05% 和涨跌家数 245/252 支持“跌幅集中” | 方向得到支持，数值没有第二来源 |

## 失败
- CNBC (市场直播、Trump 谈 Fed)、WoodTV (AP)、StockMarketWatch: 客户端错误
- US News: 网站不允许抓取
- investingLive (贸易数据): 服务器错误
- Federal Register 原件: 抓取工具拒绝

## 有疑问
- 见报告 来源 的“有疑问”；影响结论的有三项: 五只大型科技股的贡献 (当天原因) ; 净出口拖累 3.4–3.6 个百分点 (inflation-data 标记 🔺) ; Oracle CDS 420bp 以上没有日期 (credit-funding 和 1b 没有改标记)

## 匹配
- 金十的收盘、油价结算、拍卖、贸易、古巴、OpenAI、SPR 都和英文来源一致
- 金十的商品贸易共识 (−$148.0B) 和英文来源 (−$145B 至 −$147B) 不同

## 新来源
- Census advance report、FRED SOFR、Nasdaq 指数页 (原始来源)
- Rigzone、GV Wire (Reuters)、BNN Bloomberg (Reuters)、FinancialMarkets.com、Chip Dispatch (CXMT)、Hardware Busters、Coinpaper (CDS 日度表)
- 质量较低，只作辅助: The Boston Report (部分由 AI 撰写)、TradingNews、Eastern Herald、FXBrokerTrust、Startup Fortune

## 对上一份报告的检查
- 更正: 没有
- 上一份报告定的检验: 2026-12-28 开盘后的芯片股；结果是 SOX +0.84%，支持“剩余风险主要是中国反制，不是法案本身”
- 触发信号: policy-geopolitics 两个条件同时触发且方向相反 (对古巴动武 🔺，Brent 2 月合约低于 $90.80 🔻)，取 🔺
- 状态变化: 没有
- 标记变化: inflation-data ➖ → 🔺 (判断，不是预设条件) ; policy-geopolitics 保持 🔺 ; 其余保持 ➖
- 改判条件有修改: Brent 门槛从 2 月合约的 $90 和 $95 改为 3 月合约的 $87.42 和 $92.42 ; “对古巴动武”改为“对古巴第二轮打击” ; Oracle CDS 门槛注明 Bloomberg 口径
- 覆盖缺口: 金十新闻摘要没有 CXMT 移出名单、五只大型科技股贡献和设备股上涨，已由英文来源补上 ; 2026-12-28 17:32 ET 之后已看金十原始文件到 18:13 ET，没有影响美股的新消息

Status: complete
