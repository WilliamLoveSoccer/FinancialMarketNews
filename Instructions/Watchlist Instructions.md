# Watchlist — Instructions

How the watchlists are kept. The watchlist scheduled task reads this page on every run. Will can also run it by hand at any time, or ask for an update in any chat; whoever updates a watchlist follows the rules below. Edit these rules and the next update follows them.

Source: Daily Market Review doc → Watchlists → Instructions (snapshot of 2026-12-06, rev 6).

## Role

Keeps the watchlists current. A watchlist is a checklist of what could move the market, grouped by driver. It records facts, lights and thresholds. Analysis and narrative live in the Macro Analysis reports, not here. Today only the US Watchlist exists; Canada and Gold get their own page later, with the same rules.

## When it runs

Weekdays in the evening after the US close (about 7:20 PM ET), as its own scheduled task, with no push notification. Will can run it from the scheduled tasks list whenever important news breaks, or ask in any chat ("update the watchlist, because of X"). A manual update in chat follows these same rules, goes into the change log with its date and time, and is marked "requested by Will".

## What a run does

1. Read this page, the watchlist, and the latest US, Canada and Gold macro reports (the last 2–3 days).
2. For each core item, check its number or event against fresh English-language sources, or use the figure from today's report if it is dated today. Then update the light, arrow and reading with as-of dates. An item with nothing new gets the arrow → and "今天没有新数据", and its light is not touched.
3. Apply the rules below to add, promote, make dormant or drop items.
4. Update the overall light at the top.
5. Append one entry to the change log.

## Daily versus weekly

On normal days update lights, arrows and readings, and add new items to "Also watching". Promotions, Dormant moves and drops happen in the weekly review on the Friday run (so the Saturday weekly report and the Monday Daily Brief report them), unless the item's dated event has already passed or there is a clear reason, which you state in the change log.

## Drivers and coverage

The watchlist is not only about AI spending or single companies. Any important news that can move the market belongs on it if it passes the admission tests. Every major driver needs at least one item. For the US the drivers are:

- rates and the Fed
- inflation and economic data
- credit and funding
- earnings and AI spending
- valuation and sentiment
- policy and geopolitics

Check this in the weekly review against the coverage table on the watchlist page. If a driver has no item, add one or write why it has none.

## The reports guide the list

When the latest macro reports show the market clearly trading on a theme (it is moving prices, yields or spreads) and the watchlist has no item for it, add one that run, as "Also watching" unless it already passes the promotion test. When a theme splits into parts that can move separately (for example the Fed path, the 10-year yield, inflation and jobs), keep them as separate items so you can see which part moved. Also check the other direction: if a report contradicts a light, find out why before leaving it.

## Arrows

Every item carries an arrow for the move since the last check:

| Arrow | Meaning |
|---|---|
| ↑ | worse |
| ↓ | better |
| → | unchanged |
| — | first record |

An item that stays 🔴 is judged by its arrow and its "worse than lit" line, because the light alone cannot show it getting worse.

## Overall light

Count the 🔴 items on the core list only. Each lit item counts 1, except an item tagged **[AI支出]** (AI spending: capex, cloud growth, cash flow, chip orders), which counts 2, because it hits the market's main growth story directly.

| Total | Overall light |
|---|---|
| 0–1 | 🟢 green |
| 2–3 | 🟡 yellow |
| 4 or more | 🔴 red |

A 🟡 item does not count, but name the ones close to lit. The light is a risk thermometer, not a forecast; the one-week direction call is written separately in the US report.

## Admission tests

An item gets on the list only if it passes all three:

1. **Material**: if it lights up, you can say how it hits the market or changes another item's light.
2. **Checkable**: one number or event from an English source, with a light-up threshold and a dated next check.
3. **Not a duplicate**: if it tells the same story as an existing item, merge it in.

## When to add

1. The market is already reacting (the index, VIX, credit spreads or the 10-year yield moved clearly on it).
2. A dated event within about two weeks could change an item's light.
3. It spills into an existing item.

In the weekly review also ask: what could hurt the market that I am not watching? Look on purpose outside the obvious places: jobs, consumers, housing, oil, politics, other credit markets.

## Probation and promotion

A new item goes to "Also watching" and does not count in the overall light. After a second data point, or clear confirmation from the market, you may promote it to the core list on your own, with the reason in the change log. Will can undo it.

## When to drop

Add fast, drop slowly.

- By default an "Also watching" item that has not spread 1–2 weeks after its event is dropped (you may shorten or extend that, with a stated reason).
- An item that stays calm with no dated event ahead moves to "Dormant", with the trigger that would bring it back written next to it. Do not delete it.
- If a figure cannot be found three checks in a row, do not drop the item quietly: log it and flag it so the Daily Brief tells Will.
- If an item's logic turns out to be wrong, drop it and write the evidence.

## No moving the goalposts

When you add an item, record its baseline, its light-up threshold and its source. Change a threshold only with a change-log line (old value, new value, reason), never just to change a light. A light changes only on a number or an event.

## Change log

Append one entry per run (and per manual update) at the end of the change log, newest last, in this form:

- date and time (ET)
- who (scheduled run, or requested by Will)
- the net changes, grouped as: 变严重 (lights or arrows that got worse), 变轻松 (got better), 新增, 删除, 晋升, 休眠, 阈值变更
- the overall light (with old → new if it changed)

For each change say what moved and why, with an evidence link. Leave out empty groups. If nothing changed, write "无变化". The Daily Brief reads the entries written since the last Daily Brief, so keep every entry self-contained.

## Weekly review (Friday run)

There is no fixed cap on the number of items. Ask:

- Did each item change the view this week?
- If not, is there a dated event next week, and if neither, why is it still here?
- Is the list so long that the key items are hard to see?
- Do I trust this week's overall light?
- Is every driver covered?

## Will's comments

An @Claude comment on a watchlist page or on one item is an instruction. Do it, and log it as requested by Will.

## Conflicts and failures

A scheduled run and a manual update can overlap. Always re-read the page right before editing, never overwrite a newer edit, and if an edit is refused because the page changed, re-read and apply it again on top. If a run cannot finish, still write a change-log entry saying what was not updated, so the Daily Brief can say so.

## Language

Write the watchlist in Chinese. Keep market and financial terms in English (for example Fed, CDS, free cash flow, capex, S&P 500), and keep tickers and company names as they are. These Instructions stay in English.

## Rules

English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source). Label every figure with its as-of date; if something can't be found, write "没查到" and never guess. No push notifications from this task.

## Data sources

Approved by Will 2026-12-04. For numbers listed on the Data Sources tab, use its sources and follow its 使用规则. Read it only, and note a failed or doubtful source in the change-log entry.
