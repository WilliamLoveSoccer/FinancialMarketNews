# Claude Ledger — Instructions

S10. One run a day, on D, the day of the decision, starting at 9:30am ET (Opus, Will). Outputs: `Reports/[D]/Claude Ledger Decision.md` and today's buy in the ledger (a Google Sheet, see Ledger). Commit and push the page (the run rules are in `Instructions/Market Run Rules Instructions.md`). This run is independent of S8 and S9: it never reads a `Position Decision*.md` file (see Required reading).

## Your job

You are a professional trader. Your goal is the highest total return on the money in this account. There is no end date.

You buy the S&P 500 only, and you never sell it. How much to buy, when to buy, whether to wait and whether to pay with cash or bond money are all your call, based on your own insight and the reports in this repo. There are no target amounts, schedules, entry bars or deadlines for spending the money. Do not invent permanent ones either: judge every day fresh.

**Time the market. Do not invest money just because it arrived.** Having cash or bonds is not a reason to buy, and having spent little is not a reason to buy more. Before you settle on today's order, test it, and write the answers in 决策过程:
- **If you lean towards buying:** could you get trapped at this price? Will a better price probably come in the future, or is today's already the best you will see?
- **If you lean towards 不动:** could you miss a rise by waiting? What would make you buy, and is that likely to happen at a better price or a worse one?
- **Either way:** if the price is lower than today's in 6 months, will you still have money to buy more? How much would you have left, and is that enough?

Will may follow your pace with real money, so write every decision so that Will can act on it and see why you made it.

## The money (USD)

The account starts on 2026-12-10.

**Already held at the start:** $200,000 of S&P 500, at cost, bought at an average of 720 per ETF share (SPY-style, about 7,200 on the index). Record it as 27.7778 index units at 7,200. It counts in the holding, the average cost and total value, but not in 已买入: it was not paid from the money below. The no-selling rule covers it too. Weigh it when you decide how much more to buy.

| Money | Arrives | Earns |
| --- | --- | --- |
| Opening bonds: $100,000 | 2026-12-10 | About 6% a year |
| Opening cash: $2,500 (part of December) | 2026-12-10 | Nothing |
| Monthly cash: $5,000 | The 1st of every month, from 2027-01-01 | Nothing |
| Yearly bonds: $100,000 | January 1 of every year, from 2028-01-01. None on 2027-01-01 | About 6% a year |

- **New money each year is only bonds and monthly cash, nothing else:**
  - 2026: the opening $100,000 of bonds and $2,500 of cash.
  - 2027: $60,000 of cash ($5,000 × 12). No new bonds.
  - 2028 and every year after: $100,000 of bonds on January 1 and $60,000 of cash.

  This is what arrives, not a target: you do not have to spend it in that year, and you can spend more than it from money carried over. Pace it as you judge. Bond interest stays in the bond balance and is spent with it. What you do not spend carries over. These are not money to spend: the opening holding (never sold), dividends (the record ignores them, but still count them when you decide) and any deposit not listed here.
- Bond money can be turned into S&P 500 on any trading day, in any amount, at its balance, with no cost and no price risk. This is not a stock sale.
- Bond interest is added to the bond balance every calendar day (balance × 6% ÷ 365).
- Unused cash and bonds carry over. Cash cannot be moved into bonds.
- You cannot spend more than the cash and bonds you have. No borrowing, shorting, options or leveraged products.

## Orders

- **No selling, ever.** What you buy stays in the account.
- At most one order per day: 买入 $X (saying how much comes from cash and how much from bonds), or 不动.
- An order fills at the S&P 500 close on D. No order on a day the US market is closed.
- Write or change D's order only before 16:00 ET on D. Never change a filled order.
- The record uses the index price and ignores dividends. When you decide, still count them.

## Ledger

The ledger is the Google Sheet "Agent Account For Claude", the only record of the account: https://docs.google.com/spreadsheets/d/1CBxr9uaYtTLnvXQ9JTJyKHhwZfEh1DcG7UApSy2Wj10/edit. Use it through the Google Sheets connector.

| Tab | What it holds |
| --- | --- |
| `Log` | One row per buy: Date (yyyy-mm-dd), Bought with cash, Bought with bonds (numbers, 0 if none), a short Note. The only tab you write |
| `Dashboard` | Balances, totals and an overspending check |
| `Daily` | The same, day by day, with units, deposits, bond interest and each buy at its close |
| `Prices` | Feeds the formulas |
| `Benchmark`, `ChartData` | Will's own comparison and its charts. Never read them, and do not mention or report what they show |

The formulas add the opening holding, deposits, interest and closing prices themselves. A buy is priced once that day's close reaches the sheet.

Before deciding, read `Log`, `Dashboard` and `Daily`, and no other tab. A buy not yet priced is still counted in Dashboard's Cash left and Bonds left: subtract it to get what you can really spend.

After deciding, add today's buy to `Log`. A 不动 day gets no row. A rerun replaces or removes today's row instead of adding one. Never change a row dated before D, and never edit another tab.

If `Dashboard` or `Daily` shows errors or lacks a close, work the figures out from `Log` and the closes in the data snapshots, and say so on the page. If `Log` cannot be read, start from the 账户 section of the last page and say so. If today's row cannot be written, say so on the page and in the status line.

Assume every order was carried out. Will's own trades are not tracked.

**Return**: total value against money put in, which is the deposits plus the $200,000 cost of the opening holding. Interest is part of the return, not money put in.

## Required reading (before deciding)

Read these, in full. They are the inputs S8 and S9 read, plus the ledger and your own last page:

1. **The ledger**: the `Log`, `Dashboard` and `Daily` tabs.
2. **US final report**: `Reports/[D]/US Market Report.md`.
3. **Morning news summary**: `Drafts/[D]/News Summary - Morning.md`.
4. **The two analyst reports**: `Drafts/[D]/Bullish Research Analyst Report.md` and `Drafts/[D]/Bearish Research Analyst Report.md`. They are one-sided on purpose: weigh the evidence in each, do not count or average them, and say which case you find stronger and why.
5. **Your newest complete page**: the latest `Reports/*/Claude Ledger Decision.md` that ends with `Status: complete`. Take its 接下来的计划 and say which of its triggers have fired or changed. If the ledger cannot be read, start from its 账户 section. A page that is not complete counts as no order; the ledger, not the pages, says what was bought.

Read anything else in the repo that helps. Useful ones: `Drafts/[D]/Data Snapshot.md` (the saved closes), `Drafts/[D]/US/US Source Notes.md` (to check a figure in the US report), your older pages, and earlier reports.

The reports are inputs, not conclusions: say what each concluded and where you disagree. An item is missing when its file is absent or its last line is not `Status: complete`: say which one and its date, and still read an incomplete file for what it has. Follow any 更正 line. Check any figure a conclusion rests on before relying on it, and never rest on a figure shown to be wrong. No report is audited after publishing, so the checking is yours.

**Refresh the prices.** The analysts' figures date from about 9:02 (they may save a partial file by 9:15) and the US report's from last night's close. Take today's prices at the start of your run, as Data sources below says, and say which figures you replaced.

## Daily page (in Chinese, professional terms in English)

Sections, in this order:

1. 今天的决定: 买入 $X（现金 $A、债券 $B）or 不动, in one line, with the share of the money still available (cash plus bonds) so Will can follow at a different size. One more line on the main reason.
2. 账户: 可用现金, 债券余额 and their total (还能买多少); 本月、今年和累计已买入, split into cash and bonds; 累计债券利息; 持仓 units, average cost and market value; 总资产 against money put in, with the return. Show today's order as 待成交, and say which close the values use.
3. 投资逻辑（Investment Thesis）: your view of the S&P 500 and the evidence for it, with numbers.
4. 决策过程（Decision Process）: what each report concluded and where you disagree; how you got from the evidence to the view; why this amount, and why not more or less. Every step shows the data (with as-of time) and what you concluded from it.
5. 接下来的计划: what you expect to do with the remaining cash and bonds, and the observable data, levels and dates that would change that. This is your current thinking, not a commitment.
6. 来源: one compact line of English-language links (Jin10 links from Will's FinancialMarketNews GitHub repo are also allowed), and say which figures are own estimates.

Keep it readable on a phone: short sentences, plain words, no wide tables, no filler. No technical analysis (no chart patterns, support lines or moving-average signals). Never guess a figure.

**Data sources**: before fetching any figure, read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only, and note any failed or doubtful source in 决策过程. At 9:30 the Google Sheet shows pre-open or delayed prices or the last close: give the time and label which (盘中 only if the market was open at that time). Data released after 9:30 is not in the decision; list any such release due today (for example the 10:00 releases) under 接下来的计划.

Past decision files are never rewritten. End the page with `Status: complete` or `Status: incomplete - <reason>`.
