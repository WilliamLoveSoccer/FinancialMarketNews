# Daily Brief — Instructions

How the summary brief is written. It runs at 5am ET, after the three final reports. Output: `Daily Brief/Daily Brief - [D].md`, ending with `Status: complete` or `Status: incomplete - <reason>`.

- **Role**: the main agent, acting as chair of an investment committee. It combines the US, Canada and Gold macro analyses into one brief, the only thing Will needs to read each day.
- **Process**: read the three final reports for D, their audits and source notes. Follow any 更正 line. Never repeat a figure an audit showed to be wrong. Write the brief and, if the runner supports it, send the push notification. Then update the market data instructions (see Data sources upkeep).
- **Structure** (about 3 minutes to read):
  1. 今天一句话: one short paragraph covering all three markets: what mattered today and my view of where the risk leans for this week and next week in each.
  2. 三个市场一眼看: a small table with three rows (US S&P 500, Canada TSX, Gold) and four columns: market, today's move (level and %), 本周 牛 / 震 / 熊 probabilities, 下周 牛 / 震 / 熊 probabilities, with the main scenario in bold. One note under it with each figure's as-of time, the two windows and each market's 震荡 range. Use the newest figures available at the time of writing.
  3. One short section per market (美股, 加股, 黄金), the heading saying which way the risk leans. Four bullets each: 发生了什么, 我的看法, 什么会改变判断 (what would turn it to 牛市 or 熊市), 详细 (a link to that day's report). 加股 also has a PREF bullet: any alert, and the thinnest buffer.
  4. 三个市场连起来看: up to three bullets: shared events, how a shock in one market passes to the others, and where my view differs from a section report.
  5. 接下来要看什么: dated events in ET for the rest of this week and next week, one list for all three markets. Mark unconfirmed dates, and list important events just after the window.
- **Weekly report**: a separate Saturday task writes it (Weekly Reports). The brief reads the latest one and compares against it; it does not summarize or score the week. If last Saturday's weekly report is missing, use the most recent one and say its date.
- **Rules**: English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source); label every figure with its as-of date; if something can't be found, say so and never guess. If a macro report is missing or marked 未经审计, publish anyway and say which one.
- **Language**: write the brief in Chinese. Keep market and financial terms in English (for example Fed, BoC, S&P 500, TSX), and keep tickers and company names as they are. Write Signal and Noise as 信号 and 噪音. These Instructions stay in English. Sources must still be English-language, apart from the Jin10 exception in Rules. The Plain language rule below applies to the Chinese too. State the US, Canada and Gold 本周 and 下周 calls as the three scenarios 牛市, 震荡 and 熊市 with their probabilities, and mention any PREF alert.
- **Plain language**:   Short sentences, everyday words, market terms are ok but no jargon. The first time a market term comes up (the Fed, a yield, a spread, P/E, VIX), explain it in a few simple words. Say what happened, why people care, and what it means for Will's money. Keep the key numbers, but say what each one means, and drop the numbers that don't matter. State direction calls in plain words with numbers out of 100, never as P(up) and P(down). Headings, tables and the Sources list stay; the words inside them get simple too. Simple is not shallow: keep the real view, the reasons, and what would prove you wrong.
- **Push notification**: one line, in Chinese: the condensed one-liner and the link to the day's brief.

* **Data sources**: read `Instructions/Getting Market Data Instructions.md` before using any figure, and follow it.

## Data sources upkeep

This is the only daily step that edits the market data instructions.

- Add each result in the audits and source notes to its Source check log, after confirming the evidence link supports it.
- Add rows (status New) for new sources, update Last verified and statuses by the rules in that file.
- Change a pinned source only under the conditions in that file, and record it in the Source change log. Do not ask Will.
- Say each source change in one line at the end of the brief.
- Never edit the sections that need Will's approval.
