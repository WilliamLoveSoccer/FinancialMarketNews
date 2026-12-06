# Watchlist — Instructions

The watchlist step (S1b of `Plan/agentDesign.md`). Claude Sonnet runs it as one agent, with no subagents, at 10:30pm ET on trading day D, after the data snapshot. Will can also run it by hand at any time, or ask for an update in any chat; whoever updates a watchlist follows the rules below. Edit these rules and the next update follows them.

Output: `Watchlist/US Watchlist.md`, edited in place. Today only the US watchlist exists. Canada and Gold get their own file later (`Watchlist/Canada Watchlist.md`, `Watchlist/Gold Watchlist.md`), with the same rules.

## Role

Keeps the watchlist current. A watchlist is a checklist of what could move the market, grouped by driver. It records facts, readings and trigger levels. Analysis and narrative live in the market reports, not here.

## When it runs

Weekdays at 10:30pm ET, as its own scheduled step, with no push notification. D is today's date in ET. Will can run it by hand whenever important news breaks, or ask in any chat ("update the watchlist, because of X"). A manual update follows these same rules, goes into the change log with its date and time, and is marked "requested by Will".

## What a run does

1. Pull the repo. Read this page, the watchlist, and the US final report for the previous trading day (`Market Reports/US/US Market Report - [date].md`, the latest one before D). Read only the `Closed:` and `Status` lines of `Drafts/Data/Data Snapshot - [D].md`. If the snapshot is `skipped` or lists the US as closed, stop and write nothing.
2. For each core item, check its number or event against fresh English-language sources. Take sheet-tracked figures from today's snapshot and find macro figures by search, as `Instructions/Getting Market Data Instructions.md` says. Update the arrow and the reading with as-of dates. An item with nothing new gets the arrow → and "今天没有新数据".
3. Apply the rules below to add, promote, make dormant or drop items.
4. Append one entry to the change log.
5. Set the last line of the file: `Status: complete`, or `Status: incomplete - <reason>`. It describes this run only.
6. Commit and push the file.

If the US report is missing, still run on the watchlist and fresh sources, and say so in the change-log entry.

## File layout

Keep the layout of the existing file. If it does not exist, create it like this, and seed it from the themes in the US report:

```
# US Watchlist
更新: [date time] ET

## 核心清单
| # | Driver | Item | Reading (as of) | Arrow | Trigger level | Baseline | Source | Next check |
## Also watching
(same columns)
## Dormant
| Item | What would bring it back |
## Coverage
| Driver | Items | Note |
## Will's notes
## Change log

Status: complete
```

An item may carry a label such as [AI支出]. Labels have no weight.

## Daily versus weekly

On normal days update readings and arrows, and add new items to "Also watching". Promotions, Dormant moves and drops happen in the weekly review on the Friday run (so the Saturday weekly report reports them), unless the item's dated event has already passed or there is a clear reason, which you state in the change log.

## Drivers and coverage

The watchlist is not only about AI spending or single companies. Any important news that can move the market belongs on it if it passes the admission tests. Every major driver needs at least one item. For the US the drivers are:

- rates and the Fed
- inflation and economic data
- credit and funding
- earnings and AI spending
- valuation and sentiment
- policy and geopolitics

Check this in the weekly review against the Coverage table. If a driver has no item, add one or write why it has none.

## The report guides the list

When the latest US report shows the market clearly trading on a theme (it is moving prices, yields or spreads) and the watchlist has no item for it, add one that run, as "Also watching" unless it already passes the promotion test. When a theme splits into parts that can move separately (for example the Fed path, the 10-year yield, inflation and jobs), keep them as separate items so you can see which part moved. Also check the other direction: if the report contradicts an item's reading, find out why before leaving it.

## Arrows

Every item carries an arrow for the move since the last check:

| Arrow | Meaning |
|---|---|
| ↑ | worse |
| ↓ | better |
| → | unchanged |
| — | first record |

Every item has a trigger level: the number or event that would make it a concern. An item that is past its trigger says so in its reading, and its arrow shows whether it is getting worse.

## Admission tests

An item gets on the list only if it passes all three:

1. **Material**: if it reaches its trigger, you can say how it hits the market or changes another item.
2. **Checkable**: one number or event from an English source, with a trigger level and a dated next check.
3. **Not a duplicate**: if it tells the same story as an existing item, merge it in.

## When to add

1. The market is already reacting (the index, VIX, credit spreads or the 10-year yield moved clearly on it).
2. A dated event within about two weeks could change an item.
3. It spills into an existing item.

In the weekly review also ask: what could hurt the market that I am not watching? Look on purpose outside the obvious places: jobs, consumers, housing, oil, politics, other credit markets.

## Probation and promotion

A new item goes to "Also watching", which is the probation list. After a second data point, or clear confirmation from the market, you may promote it to the core list on your own, with the reason in the change log. Will can undo it.

## When to drop

Add fast, drop slowly.

- By default an "Also watching" item that has not spread 1–2 weeks after its event is dropped (you may shorten or extend that, with a stated reason).
- An item that stays calm with no dated event ahead moves to "Dormant", with the trigger that would bring it back written next to it. Do not delete it.
- If a figure cannot be found three checks in a row, do not drop the item quietly: log it and flag it so the Daily Brief tells Will.
- If an item's logic turns out to be wrong, drop it and write the evidence.

## No moving the goalposts

When you add an item, record its baseline, its trigger level and its source. Change a trigger level only with a change-log line (old value, new value, reason), never just to change a reading. A reading changes only on a number or an event.

## Change log

Append one entry per run (and per manual update) at the end of the change log, newest last, in this form:

- date and time (ET)
- who (scheduled run, or requested by Will)
- the net changes, grouped as: 变严重 (readings or arrows that got worse), 变轻松 (got better), 新增, 删除, 晋升, 休眠, 阈值变更

For each change say what moved and why, with an evidence link. Leave out empty groups. If nothing changed, write "无变化". Keep every entry self-contained, so a reader can use the entries written since the last time they looked.

## Weekly review (Friday run)

There is no fixed cap on the number of items. Ask:

- Did each item change the view this week?
- If not, is there a dated event next week, and if neither, why is it still here?
- Is the list so long that the key items are hard to see?
- Is every driver covered?

## Will's notes

A line under "Will's notes" in the watchlist file, or a request in chat, is an instruction. Do it, and log it as requested by Will.

## Conflicts and failures

A scheduled run and a manual update can overlap. Pull right before editing, never overwrite a newer edit, and if the push is rejected, pull with rebase and apply your edit again on top. If a run cannot finish, still write a change-log entry saying what was not updated, and end with `Status: incomplete - <reason>`, so later steps can say so.

## Language

Write the watchlist in Chinese. Keep market and financial terms in English (for example Fed, CDS, free cash flow, capex, S&P 500), and keep tickers and company names as they are. These Instructions stay in English.

## Rules

English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source). Label every figure with its as-of date; if something can't be found, write "没查到" and never guess. No push notifications from this step.

## Data sources

Before fetching any figure, read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only, and note a failed or doubtful source in the change-log entry.
