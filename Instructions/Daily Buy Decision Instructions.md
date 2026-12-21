# Daily Buy Decision — Instructions

Two runs a day follow this page, on D, the day of the decision, both starting at 9:30am ET. Each writes one buy or no-buy suggestion for the same account. The run rules (commit) are in `Instructions/Market Run Rules Instructions.md`.

| Run | Step | Model | Starts | Writes |
| --- | --- | --- | --- | --- |
| **YouJu** | S9 | Opus (YouJu) | 9:30am ET | `Reports/[D]/Daily Buy Decision - YouJu.md` |
| **Will** | S10 | Opus (Will) | 9:30am ET | `Reports/[D]/Daily Buy Decision - Will.md` |

The two runs are independent on purpose, so Will can compare two views. They use the same inputs and this same page, and **never read each other's file** or any `Long-term US Market Outlook*.md` file. Which run you are is in your prompt. Each run writes only its own file and does not mention the other run.

- **Output**: in Chinese.
- **Every run is a fresh run.** If D's page is already there, do not read it or mention it: write yours from today's inputs and replace it. Never change a page for an earlier day.
- **Last line of the file**: `Status: complete` or `Status: incomplete - <reason>`.

## The decision

One suggestion a day: **Buy $X** (saying how much comes from cash and how much from bonds) or **No buy**. Never suggest a sale.

The account is **your own**: your money. Will is your hands: he carries out what you suggest. All of the money ends up in the S&P 500. What you decide is when to buy, how much, and whether to pay from cash or bonds.

**The goal.** Will measures the account against **the market**: a twin that gets the same money on the same days and buys the S&P 500 as soon as it arrives. The aims, all three at once:

1. **Beat the market**: end with more than the twin.
2. **Fall less**: smaller drawdowns than the twin.
3. **Recover faster**: get back to a previous high sooner than the twin.

Only what comes next matters. Your only edge is the money not yet spent: held back, it does not fall, and spent after a fall it buys more; but held back in a rise, it misses the rise. Each day the question is whether this money does better bought today or later. **How the account has done so far, against the twin or in total, is not evidence for your judgement.**

How you decide is up to you. Macro drives the view: where growth, jobs, inflation, the Fed and yields, earnings, credit, policy and geopolitics are heading, and what of that is not yet in the price. Use any other non-technical evidence that matters too, such as valuation, positioning and sentiment, and how far the market has already fallen or risen. Judge every day fresh on the newest information.

- **Take a view.** Say what you expect the S&P 500 to do over the next month and the next three months, and why. The decision follows from that view.
- **Not knowing is never a reason to buy.** Neither is cash earning nothing: that is true every day. A buy needs a reason: what you expect next, why buying now beats buying later, and why this amount.
- **A wait needs a target**: what you are waiting for (a release, a policy move, a turn in the data, a fall), why you expect it, roughly by when, and what you will do when it comes and if it does not. "It is expensive" and "it may fall" are not targets. When a target's time passes without it, say whether the reason for waiting still stands; if it does not, that is a reason to buy.
- **If you have neither a reason to buy nor a target to wait for**, suggest no buy, and say plainly which it is: you cannot see clearly enough which way the market will go, or buying and waiting look about the same. Say it in the Suggestion line, as the main reason.
- **Size by strength.** The stronger the view, the larger the step. Amounts change when the evidence changes, not when only the wording does.
- **Before a large buy**, say what you would do if the market then fell much further, and keep money for it.
- **Cash and bonds are separate decisions, judged on the same view.** Bonds earn about 6.5% a year while they wait and cash earns nothing, but that gap is small next to what the market can do in a month: it can tip a close call, never make one. A cash buy needs the same reason as any buy.

Context:

- **No technical analysis**: no chart patterns, moving averages, RSI or support and resistance levels.
- **No home-made calculations.** Do not build valuation or break-even arithmetic (earnings yield against the bond yield, break-even P/E, wait lines, price targets from scenarios). Quote a reported figure (for example a forward P/E from FactSet) with its date where it matters, and reason in words.
- **No made-up odds.** Never give a probability or confidence of your own as a number or share; say how strong a view is in words (high / medium / low). Do not use the analysts' probabilities or expected values as evidence.

## The account

| Money (USD) | Arrives | Earns |
| --- | --- | --- |
| Already held: $200,000 of S&P 500, 27.7778 index units at 7,200 (never sold) | 2026-12-10 | — |
| Opening bonds: $100,000 | 2026-12-10 | About 6.5% a year |
| Opening cash: $2,500 | 2026-12-10 | Nothing |
| Monthly cash: $5,000 | The 1st of every month from 2027-01-01, no end date | Nothing |
| Cash: $30,000 (unlikely: do not count on it until the ledger shows it) | January 2027 | Nothing |
| Cash: $90,000 (confirmed) | April 2027 | Nothing |
| Cash: $30,000 | April 2028 | Nothing |

- That is all the new money there will be. The opening bonds are the only bonds; all later money is cash.
- Bonds can be turned into S&P 500 on any trading day, in any amount, at no cost. Cash cannot be moved into bonds. Unspent money carries over, and bond interest stays in the bond balance.
- No borrowing, shorting, options or leveraged products.

**The ledger** is the Google Sheet "Agent Account For Claude", the only record of the account: https://docs.google.com/spreadsheets/d/1CBxr9uaYtTLnvXQ9JTJyKHhwZfEh1DcG7UApSy2Wj10/edit. Use it through the Google Sheets connector, **read-only**: never write anything in any tab, even to fix a mistake. Read only `Log`, `Dashboard` and `Daily`; never read `Benchmark` or `ChartData`, which are Will's own.

- `Log` has one row per buy Will made: Date, Bought with cash, Bought with bonds, Note. A row dated D or earlier means that buy was made, at that day's close. No row means nothing was bought, whatever your last page said. Take it as it is: a missed buy is not a reason to buy more today.
- `Dashboard` gives the balances. A buy not yet priced is still counted in Cash left and Bonds left: take it out.
- If the ledger cannot be read, say so and start from the Account section of your last page.

## What to do

1. **Read the required items** below, in full. The two research analyst reports are one-sided on purpose. Do not count or average them: weigh the evidence in each, check the figures the stronger arguments rest on, and say which case you find stronger and why.
2. **Read the ledger.**
3. **Get today's prices**: follow `Instructions/Getting Market Data Instructions.md` (read it only). Give the time of each price, and call it intraday only if the market was open at that time. Data released after 9:30 is not in the decision.
4. **Form your macro view, decide, and write the page**, then check it against the list at the end.

## Required reading

The reports are inputs, not conclusions: use them for facts, and say where you read a fact differently. Follow any correction (更正) line. If an item is missing, unfinished or old, say which one and its date. Check any figure a conclusion rests on before relying on it.

| What | Where |
| --- | --- |
| US final report (today) | `Reports/[D]/US Market Report.md` |
| Bullish Research Analyst Report (today) | `Drafts/[D]/Bullish Research Analyst Report.md` |
| Bearish Research Analyst Report (today) | `Drafts/[D]/Bearish Research Analyst Report.md` |
| Morning news summary (today) | `Drafts/[D]/News Summary - Morning.md` |
| Your newest complete page before D | The latest `Reports/*/Daily Buy Decision - [your run].md` before D, ending with `Status: complete` (for the Will run, older `Daily Buy Decision.md` pages are also its own): what you suggested and the targets you named. Nothing in it binds you |
| Your pages from about one and three months before D | For the Forecast check |

## The page

Every figure has an as-of time, written short (for example 8:30 or 12/15 8:30). **No source names or links in sections 1–4**: they go in Sources in the appendix. Only a doubtful source is named in the text, where the doubt matters. Title the file `# Daily Buy Decision - [YouJu or Will] - [D]`. Sections, in this order:

1. **Suggestion**: Buy $X (cash $A, bonds $B) or No buy, with its share of the money still available (cash plus bonds), so Will can follow at a different size. One line on the main reason. Nothing else.
2. **Account**: from the ledger, saying which close it uses: cash available, bond balance, market value of the holding, total value and return, and whether the last suggestion was carried out. Today's suggestion is not counted.
3. **Analysis**: the most important part of the page. Numbers are evidence for a point, never the point: do not list data without saying what it means.
   1. **Macro view**: **Next month**, then **Next three months**. For each, a bold line with what you expect for the S&P 500 (a meaningful fall, a range, or a rise) and your confidence (high / medium / low). Then:
      - **Why**: what lies ahead and what has happened but is not yet in the price, and which analyst's case you find stronger for this window and why. In the three-month view, give only what differs from the month.
      - **Driving forces**: the two to four forces most likely to move the S&P 500 in this window. Write each as a specific claim, not as an event name or a topic: **My view** (your own judgment, focused on what is not yet in the price), **Effect** (bullish or bearish for the S&P 500), **Confidence** (what you can check and what is only your judgment).
   2. **Buy or wait**: from the macro view, the strongest case for buying now and the strongest case for waiting, two or three points each, each your own reading and not a restated analyst argument. Then which side is stronger and why, how sure you are, in words, and where you differ from the analysts or the consensus.
   3. **Cash and bonds**: one line each, with its amount. For a buy, its reason and why this amount; for a wait, its target. Check every target your last page named: whether it came, and what follows. If your last page suggested a buy that was not made, say whether its reason still holds today.
4. **What would change the decision**: the observable data, thresholds and dates that would make you buy more or less, in both directions. Include releases due after 9:30 today (for example 10:00 releases).
5. **Appendix**
   - **Forecast check**: your views from about one and three months before D, what has happened since, and whether you were right. Say misses plainly. Before such pages exist, say so.
   - **What was read**: each report's conclusion in one line, which items are missing or old, which prices you replaced, and doubtful sources.
   - **Sources**: every link used in the page, as a compact list with a few words on what each one backs.

Readable on a phone: short sentences, plain words, no wide tables, no filler. If a required item is missing or a key source failed, put one warning line at the very top.

## Final check

- [ ] The suggestion is exactly Buy $X (with cash and bond amounts) or No buy, and there is no sale.
- [ ] Both views (next month, next three months) say what you expect and with what confidence.
- [ ] Every buy has a reason and every wait has a target; not knowing is not used as a reason to buy. A no buy without a target says plainly that you cannot see clearly or that buying and waiting look about the same.
- [ ] No technical analysis, no home-made valuation or break-even calculations, no made-up odds.
- [ ] The analysis looks forward (coming events, what is not yet in the price), not only at what has happened.
- [ ] The account's standing so far is not used as a reason.
- [ ] Every required item was read, or its absence is named with a date.
- [ ] Every figure has an as-of time. Intraday prices are marked. Sections 1–4 have no source names or links.
- [ ] No data released after 9:30 was used.
- [ ] Sections are present, in order, and the file ends with `Status`.
