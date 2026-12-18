# US Source Notes - 2026-12-19

- 写作时间: 2026-12-18 18:45 ET
- 对象: Reports/2026-12-19/US Market Report.md
- 输入: Drafts/2026-12-19/Data Snapshot.md (2026-12-18 17:02 ET 读表, Status: complete) ; Drafts/2026-12-19/News Summary.md (金十, 窗口 2026-12-18 00:06–17:02 ET, Status: complete) ; code/data/jin10/2026-12-18.md
- 读取方式: 网页由抓取工具读取并摘录，没有人工逐字核对原页；引语来自摘录

## 数字核对

| 数字 | 核对 | 结果 |
| --- | --- | --- |
| S&P 500、Nasdaq、Dow、VIX、DXY、GLD、NVDA、ORCL、TNX | 快照逐行 | 一致 |
| 本周 S&P 500 +3.33%、Nasdaq +5.51%、Dow +1.19% | 对 2026-12-11 快照 7,066.17 / 23,587.96 / 48,993.88；Reuters 同 | 一致 |
| S&P 500 三天 +5.9% | 7,301.33 ÷ 6,893.46 − 1 = +5.92% | 一致 |
| 距高点 −6.6% | 7,301.33 ÷ 7,818.93 − 1 = −6.62%；AP、TheStreet 同 | 一致 |
| forward P/E 17.2 | 16.6 × 7,301.33 ÷ 7,046.57 = 17.20 | 我方计算 |
| 盈利收益率差 0.83 / 0.93 / 1.32 个百分点 | 5.814 − 4.979；5.899 − 4.971；6.158 − 4.839 | 我方计算 |
| real yield 差 3.0 个百分点 | 5.814 − 2.81 (2026-12-16) | 我方计算，两端日期不同 |
| VIX 日波动 1.10% | 17.39 ÷ √252 | 我方计算 |
| Brent 本周 +6.19%，WTI +5.25% | 90.02 ÷ 84.77；81.25 ÷ 77.20 | 一致 |
| Brent 距 $100 11.1% | 100 ÷ 90.02 − 1 | 我方计算 |
| Nvidia 和 Micron 占 CY2027 增长约 42% | (16.4 − 9.5) ÷ 16.4 | 我方计算，近似，未调整基数 |
| SOX 三天 +15.3%，距高点 −30% | 10,194 ÷ 8,840.19；10,194 ÷ 14,635 | 我方计算 |
| Oracle 本周 +24.0% | 120.46 ÷ 97.18 | 我方计算 |

## 关键说法对原始来源

| # | 说法 | 来源和证据 | 结果 |
| --- | --- | --- | --- |
| 1 | 当天没有单一触发新闻，是仓位回补 | TheStreet Pro 引 Bespoke 的 Pearkes “we ran out of sellers on AI names”、Morgan Stanley IM 的 Slimmon；Reuters 引 Wedbush 的 Massocca “It's all oversold”；Yahoo 引 Sosnick 说是前一天动量的延续 | 三家媒体方向一致；没有资金流数据，把握程度写中 |
| 2 | 盘中路径：平开，−0.2%，12:04 ET 高点 7,314.19 | TheStreet Pro 收盘稿和盘中更新；金十 09:30 开盘 +0.04% | 一致 |
| 3 | high yield 利差 3.71%，investment grade 0.99% (2026-12-17) | FRED 系列页，2026-12-18 更新 | 原始来源一致 |
| 4 | 利率没有帮忙 | 快照 TNX；TheStreet 2 年期 4.822%；Newsquawk 2 年期 4.813%；FedWatch 52bp | 各来源变动都不超过 1.4bp |
| 5 | 宽度 402/95 | TheStreet Pro；investingLive 约 4 比 1 | 一致 |
| 6 | CY2027 盈利增长 16.4%，去掉两家 9.5% | FactSet 2026-12-18 文章 | 原始来源一致 |
| 7 | Carnival 业绩和指引 | Carnival 8-K | 原始来源一致；预期值来自 CTOL |
| 8 | Darden 业绩和指引 | Darden 8-K | 原始来源一致；预期值和原指引来自 CTOL |
| 9 | Williams 引语 | Reuters 经 Yahoo，引 CNBC 采访 | 一致 |
| 10 | GDPNow 1.5% | Atlanta Fed 官网 | 原始来源一致；上一份报告写 1.47% 是未取整值 |
| 11 | Brent $90.02、WTI $81.25 | The Circuitry、金十；AP 有 Brent；Investrade 两者都有 | 一致 |
| 12 | CoreWeave CDS 1,180bp，−105bp | The Inference、NewsBytes，都引 Bloomberg 数据 | 同一底层来源，不算独立印证 |

## 失败
- CNBC (Anthropic、Treasury、Nvidia 合规)、Washington Post、Washington Times、ETF Trends、Swingfolio、MarketAlleys、Neo Reports、Zack Eiseman Substack: 抓取工具返回客户端错误
- HuffPost: robots.txt 不允许
- FactSet Earnings Insight PDF (2026-12-11 和 2026-12-18 版): 抓取工具拒绝打开；官网入口当时仍指向 2026-12-11 版

## 有疑问
- 10 年期收益率当日方向: 快照 +0.8bp，TheStreet −0.6bp，Newsquawk −1.4bp；按持平处理
- Brent: Newsquawk 写 $87.80，是 3 月合约；报告用 2 月合约 $90.02
- WTI: 2 月合约结算 $80.69；报告用 1 月合约 $81.25，和上一份报告同口径；1 月合约 2026-12-21 到期，下一份报告要换合约
- 2027-01 加息概率: 85% (TheStreet、金十、Trading Economics)，GlobalEye24 写 81%；金十前一天 87.3% 的口径不同，不和今天比较
- 到期期权规模: Citigroup $7.6T，Asym $8.3T，Vista 近 $10T；口径不同
- 核心 PCE 预期: TheStreet 同比 3.3%，金十汇总 3.4%
- University of Michigan 信心: 金十另一条说“比上月升近 5 点”，与初值 55.7 的比较对象不同

## 匹配
- 快照与 AP、Reuters、Yahoo 的指数收盘一致；金十收盘是初步值 (S&P 500 7,301.54)，报告用快照
- 板块: TheStreet 的七个板块与 Newsquawk 的十一个板块一致

## 新来源
- FRED BAMLH0A3HYC (CCC 利差)、The Inference、NewsBytes (CDS)、Newsquawk (全部十一个板块)、Unusual Whales (52 周新高新低)、The Circuitry (油价结算)、CTOL 消费股稿 (页面注明为用户投稿，预期值未复核)

## 对上一份报告的检查
- 没有数字更正
- 信用: 上一份写“利差几乎没收窄”，当时最新值是 2026-12-16；2026-12-17 的值后来公布为 3.71%，印证了它预计的明显收窄
- 触发信号: Brent $90 触发 ($90.02) ; high yield 低于 3.7% 未触发 (3.71%) ; 10 年期收益率收在 5% 以上未触发 ; FactSet CY2027 低于 16% 未触发 (16.4%) ; Oracle CDS 高于 385bp 未触发 (360bp)

Status: complete
