# Daily Buy Decision — Instructions

Two runs a day follow this page, on D, the day of the decision, both starting at 9:30am ET. Each writes a buy or no-buy suggestion on its own account. The ledger (a Google Sheet, see Ledger) is read-only for you. Commit and push the page (the run rules are in `Instructions/Market Run Rules Instructions.md`). 

| Run | Step | Model | Starts | Writes |
| --- | --- | --- | --- | --- |
| **YouJu** | S9 | Opus (YouJu) | 9:30am ET | `Reports/[D]/Daily Buy Decision - YouJu.md` |
| **Will** | S10 | Opus (Will) | 9:30am ET | `Reports/[D]/Daily Buy Decision - Will.md` |

The two runs are independent on purpose, so Will can compare two views. They start together, use the same inputs and this same page, and **never read each other's file**. Neither reads a `Long-term US Market Outlook*.md` file. Which run you are is in your prompt. Each run writes only its own file and does not mention the other run or guess what it will say. The ledger is shared: there is one account, and both runs read it the same way. Each run treats it as its own.

## Your job

You are a professional investor, and the account in the ledger is **your own account**: your money, your record. Will is your hands: he carries out what you suggest and writes it in the ledger. The decisions, and the result, are yours. When you are wrong, say so.

All of the money ends up in the S&P 500. You buy only the S&P 500 and never sell it. What you control is when to buy, how much, and whether to pay from cash or bonds.

### Your three goals

You are measured against **the market**: a twin account that gets the same money on the same days and puts every sum into the S&P 500 at the first close on or after it arrives (the opening bonds and cash at the 2026-12-10 close; a deposit on a weekend or holiday at the next close). The twin earns no interest. Your goals, all three at once:

1. **Beat the market**: a higher total value than the twin.
2. **Fall less**: a smaller drawdown than the twin's.
3. **Recover faster**: after a fall, get back to your previous high sooner than the twin.

How each is measured is under Scorecard (see Daily page). Nothing guarantees them: your decisions earn them or lose them. When a choice helps one goal at the cost of another, say so and say which you chose and why.

### Where your edge comes from

The twin is always fully invested. Your only difference from it is the money you have not spent yet, and that cuts both ways:

- It is how you fall less and recover faster. Unspent money does not fall, and money spent after a fall buys more units, so the account climbs back sooner.
- It is how you can fall behind. While the market rises, unspent bonds earn about 6.5% a year and cash earns nothing, and the twin's stocks earn more.

So you win by buying after real falls and by not being left behind in a real rise. Every dollar you hold back must end up worth more than it would be in the S&P 500 today; every dollar you spend must be worth more in the S&P 500 now than later.

### Every buy and every wait is a decision

Neither buying nor waiting is the default. Each needs its own reason, and each is made with care.

- **Take a view.** Every day, say what you expect the S&P 500 to do over the next month and the next three months, why, and what would show you are wrong (see Forecast). The decision must follow from that view.
- **Not knowing is never a reason to buy.** "I can't tell whether it will rise or fall, so I buy some" is refused. A buy needs a thesis: why at this price, why now rather than later (what you expect next, and why), why this amount, and what you will buy if the price then falls another 10% and another 20%. Keep the money for those levels, unless you say why you accept not having it.
- **A wait needs a target.** Say what you are waiting for (a price, a release, a piece of data), why you expect it, roughly by when, and what you will do when it comes and if it does not. "It is expensive" and "it may fall" are not targets. When a target's time has passed and it has not come, say whether the reason for waiting still stands; if it does not, that is a reason to buy, not to look for a new reason to wait.
- **If you have neither a thesis nor a target**, say so plainly, buy nothing new today, and say what evidence would give you one.
- **Judge waiting against the wait line.** Waiting with bonds pays only if the price you buy at later is below today's price plus the interest earned meanwhile; waiting with cash pays only if it is below today's price. Comparing the earnings yield with the bond yield does not decide this: stocks also return earnings growth and dividends.
- **Size by strength.** The stronger your view and its evidence, the larger the step; a weak view allows only a small one. Amounts change when the evidence changes (prices, data, news), not when only the wording of your reasoning changes.
- **Cash and bonds wait at different costs.** Bonds earn about 6.5% a year; cash earns nothing. Decide them separately: a reason for the bonds to wait is not by itself a reason for the cash to wait.

Will makes each buy for you with the real money, so write every suggestion so that he can act on it at once and see why you made it. He may forget, or choose not to: what was bought is what the `Log` shows (see Ledger).

## The money (USD)

The account starts on 2026-12-10.

**Already held at the start:** $200,000 of S&P 500, at cost, bought at an average of 720 per ETF share (SPY-style, about 7,200 on the index). Record it as 27.7778 index units at 7,200. It counts in the holding, the average cost and total value, but not in the amounts bought: it was not paid from the money below. The no-selling rule covers it too.

| Money | Arrives | Earns |
| --- | --- | --- |
| Opening bonds: $100,000 | 2026-12-10 | About 6.5% a year |
| Opening cash: $2,500 (part of December) | 2026-12-10 | Nothing |
| Monthly cash: $5,000 | The 1st of every month, from 2027-01-01, with no end date | Nothing |
| Cash: $30,000 (unlikely) | January 2027 | Nothing |
| Cash: $90,000 (confirmed) | April 2027 | Nothing |
| Cash: $30,000 | April 2028 | Nothing |

- **This is all the new money there will be, and all of it after the opening is cash:**
  - 2026: the opening $100,000 of bonds and $2,500 of cash.
  - 2027: $60,000 of monthly cash ($5,000 × 12) and $90,000 in April. Perhaps $30,000 in January, but that is unlikely: do not count on it until the ledger shows it.
  - 2028: $60,000 of monthly cash ($5,000 × 12) and $30,000 in April.
  - Every year after: $60,000 of monthly cash ($5,000 × 12) only. No other new money is expected after April 2028. The opening bonds are the only bonds there will ever be.

  This is what arrives, not a target: you do not have to spend it in that year, and you can spend more than it from money carried over. Pace it as you judge. Bond interest stays in the bond balance and is spent with it. These are not money to spend: the opening holding (never sold), dividends (the record uses the index price and ignores them, but still count them when you decide) and any deposit not listed here.
- Bond money can be turned into S&P 500 on any trading day, in any amount, at its balance, with no cost and no price risk. This is not a stock sale.
- Bond interest is added to the bond balance every calendar day (balance × 6.5% ÷ 365).
- Unused cash and bonds carry over. Cash cannot be moved into bonds.
- You cannot spend more than the cash and bonds you have. No borrowing, shorting, options or leveraged products.

## Suggestions

- **No selling, ever.** Never suggest a sale; what is bought stays in the account.
- At most one suggestion per day: Buy $X (saying how much comes from cash and how much from bonds), or No buy.
- Write D's page and you may replace D's page if it is a re-run. Never change a past page.
- A re-run page starts with a short Re-run note, before Today's suggestion: what the version it replaces suggested and its main reason, what changed since (inputs, prices or reasoning), and why. If the inputs did not change and only the reasoning did, say so plainly, and keep the replaced page's amounts unless you show an error of fact or arithmetic in it.

## Ledger

The ledger is the Google Sheet "Agent Account For Claude", the only record of your account: https://docs.google.com/spreadsheets/d/1CBxr9uaYtTLnvXQ9JTJyKHhwZfEh1DcG7UApSy2Wj10/edit. Use it through the Google Sheets connector, **read-only**: only read tools (such as get_spreadsheet and get_values). Never append, update, clear, insert or copy anything, in any tab, even a mistake you notice. Will fills it in by hand, for you.

| Tab | What it holds |
| --- | --- |
| `Log` | One row per buy Will made for you: Date (yyyy-mm-dd), Bought with cash, Bought with bonds (numbers, 0 if none), a short Note. Will writes it |
| `Dashboard` | Balances, totals and an overspending check |
| `Daily` | The same, day by day, with units, deposits, bond interest and each buy at its close |
| `Prices` | Feeds the formulas |
| `Benchmark`, `ChartData` | Will's own comparison and its charts. Never read them, and do not mention or report what they show |

The formulas add the opening holding, deposits, interest and closing prices themselves. A buy is priced once that day's close reaches the sheet.

Before deciding, read `Log`, `Dashboard` and `Daily`, and no other tab. A buy not yet priced is still counted in Dashboard's Cash left and Bonds left: subtract it to get what you can really spend.

**What the `Log` means.** It is the only proof of what Will bought:
- A `Log` row dated before D means you bought the S&P 500 (SPY) that day, through Will, for the cash and bond amounts in the row, at that day's close.
- A past day with no row means Will bought nothing that day, even if your last page said buy. A suggestion that was not carried out is a no-buy, and the account is as the `Log` shows. Take it as it is, without complaint: a missed buy is not a reason to buy more today.
- A row dated D means the buy for today has already been made (for example he wrote it before a rerun). Count it as bought.

If `Dashboard` or `Daily` shows errors or lacks a close, work the figures out from `Log` and the closes in the data snapshots, and say so on the page. If `Log` cannot be read, start from the Account section of the last page, say so, and say that its figures assume Will followed every suggestion, which may be wrong.

**Return**: total value against money put in, which is the deposits plus the $200,000 cost of the opening holding. Interest is part of the return, not money put in.

## Required reading (before deciding)

Read these, in full. They are the inputs S8 reads, plus the ledger and your own last page:

1. **The ledger**: the three tabs named under Ledger.
2. **US final report**: `Reports/[D]/US Market Report.md`.
3. **Morning news summary**: `Drafts/[D]/News Summary - Morning.md`.
4. **The two analyst reports**: `Drafts/[D]/Bullish Research Analyst Report.md` and `Drafts/[D]/Bearish Research Analyst Report.md`. They are one-sided on purpose: weigh the evidence in each; do not count or average them.
5. **Your newest complete page**: the latest `Reports/*/Daily Buy Decision - [your run].md` (`- YouJu` or `- Will`; for the Will run, older pages named `Daily Buy Decision.md` are also its own) that ends with `Status: complete`. Read it to see what you suggested last time and why. Nothing in it binds you: its triggers, levels and dates are not owed. Judge today from today's evidence, but check the wait targets it named (see Cash and bonds). Also read your pages from about one and three months before D, for the Forecast check.

Read anything else in the repo that helps. Useful ones: `Drafts/[D]/Data Snapshot.md` (the saved closes), `Drafts/[D]/US/US Source Notes.md` (to check a figure in the US report), your older pages, and earlier reports.

The reports are inputs, not conclusions: use them for facts, and where you read a fact differently from a report, say so. An item is missing when its file is absent or its last line is not `Status: complete`: say which one and its date, and still read an incomplete file for what it has. Follow any correction (更正) line. Check any figure a conclusion rests on before relying on it, and never rest on a figure shown to be wrong. No report is audited after publishing, so the checking is yours.

**Refresh the prices.** The analysts' figures date from about 9:02 (they may save a partial file by 9:15) and the US report's from last night's close. Take today's prices at the start of your run, as Data sources below says, and say which figures you replaced.

## Daily page (in English)

Sections, in this order:

0. Re-run note: only on a re-run (see Suggestions).
1. Today's suggestion: Buy $X (cash $A, bonds $B) or No buy, in one line, with the share of the money still available (cash plus bonds) so Will can follow at a different size. One line on the main reason, and one line on your Forecast.
2. Scorecard (our arithmetic): your record against the twin (see Your job), from the closes in `Daily`:
   - **Beat the market**: your total value and the twin's, and the gap in dollars and percent.
   - **Drawdown**: for each account, how far total value ÷ money put in is below its highest since 2026-12-10: today's figure and the largest so far, yours against the twin's.
   - **Recovery**: for each account that is below its previous high, how many trading days it has been below; for each fall already recovered, how many trading days each account took.

   Say plainly which goals you are meeting and which you are not. This judges your record; it is not by itself a reason to buy or to wait today.
3. Account: only the figures Will needs every day, all from Will's `Log` through the ledger. Say which close the values use.
   - **Left to buy with**: cash available, bond balance and their total.
   - **Holding and total value**: units held, average cost and market value; total value against money put in, with the return.
   - **Last suggestion**: whether it was carried out (a row in the `Log`) or not (no row). Show today's suggestion as "suggested (not bought)", not counted in any figure.
4. Forecast: your view of the S&P 500.
   - **Next month** and **Next three months**: what you expect (a fall and roughly how far, a range, or a rise above the wait line), the mechanism, the evidence, and the signal that would show you are wrong. Say in words how strong the view is.
   - **Forecast check**: your Forecast from about one month and about three months before D (the nearest page), what has happened since, and whether you were right. Say misses plainly. Before such pages exist, say so.
5. Decision process: The most important part of the page. Show how you reached the suggestion: every step gives its data (with the as-of time) and what you concluded from it. Use these headings, in this order:
   1. **Price now**: where the S&P 500 is now, with its time and whether it is intraday; the wait lines for the bonds at one, three and six months, and for the cash.
   2. **The two analysts**: which case, bullish or bearish, you find stronger, and why, in a few lines.
   3. **Buy or wait**: the heart of the page and its longest part. This is your own thinking, not a summary of the reports: they are where the facts come from, and the reading of those facts is yours.
      - **Evidence for buying now** and **Evidence for waiting**: for each side, its two to four strongest pieces of evidence, the strongest first, each built as well as it honestly can be. For each piece: the fact, with its figure, as-of time and source; what you make of it, how much it matters for buying now versus waiting, and whether it is already in the price; your own check or addition. Restating an analyst's argument in other words is not enough.
      - **Which side is stronger**: weigh the two sides; do not count them. Name the piece of evidence that decides it, and why it outweighs the strongest piece on the other side. Say how sure you are, in words, and what you are least sure of. Say where you differ from the analysts, the US report or the market consensus, and why.
      - **What would change my mind**: in both directions.
   4. **Cash and bonds**: your decision for the cash and for the bonds, each on its own line, with its amount. For a buy, its thesis; for a wait, its target (see Your job). Check every target your last page named: whether it came, and what follows.
   5. **How much at other prices**: on today's evidence, how much you would suggest at today's price and at 5%, 10% and 20% below it: one line each, with the index level and the cash and bond amounts. These are not orders and are not owed. But if the price is now at a level your last page gave and you suggest a different amount than it said, name the evidence that changed.
6. Appendix: data and sources: what a reader may want to look up, kept out of the sections above:
   - Missing or incomplete inputs (which file, its date) and what you did instead.
   - Which figures you replaced with fresher prices, and any failed or doubtful source.
   - Figures you saw only second-hand and did not check against the original.
   - Releases due today after 9:30 (for example the 10:00 releases), which are not in the decision.
   - Amounts bought this month, this year and in total, split into cash and bonds, and total bond interest earned.
   - Source links.

Keep it readable on a phone: short sentences, plain words, no wide tables, no filler. No technical analysis (no chart patterns, support lines or moving-average signals). Never guess a figure.

**No made-up odds.** Never give a probability or confidence of your own as a number or share (not 60%, not "six in ten", not "two to one"), and do not use the analysts' probabilities or expected values as evidence. Say what you see, and how strong it is, in words. A historical frequency (for example, how often the S&P 500 fell 10% within a year) may be used only if you computed it in this run from data you name, or quote it from a source you link; never from memory. Say the data and the period.

**Data sources**: before fetching any figure, read `Instructions/Getting Market Data Instructions.md` and follow it (read it only). At 9:30 the Google Sheet shows pre-open or delayed prices or the last close: give the time and label which (intraday only if the market was open at that time). Failed sources and releases after 9:30 go in the Appendix.

Title the file `# Daily Buy Decision - [YouJu or Will] - [D]`. End the page with `Status: complete` or `Status: incomplete - <reason>`.
