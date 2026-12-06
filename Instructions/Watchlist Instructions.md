# Watchlist — Instructions

The watchlist step (S1b of `Plan/agentDesign.md`). Claude Sonnet runs it as one main agent (it may use subagents if it decides they help) at 10:37pm ET on trading day D, after the data snapshot. Will can also run it by hand at any time, or ask for an update in any chat; whoever updates a watchlist follows the rules below. Edit these rules and the next update follows them.

Output: `Watchlist/US/[D]-watchlist.md`, a new file every run. Each file is a full copy of the latest earlier file with the day's changes applied, so the list itself does not need to be redone each day, and comparing two files shows what changed. Today only the US watchlist exists. Canada and Gold get their own folders later (`Watchlist/Canada/`, `Watchlist/Gold/`), with the same rules.

## Role

Keeps the watchlist current. A watchlist is a checklist of what could move the market, grouped by driver. It records facts, readings and trigger levels. Analysis and narrative live in the market reports, not here.

## When it runs

Weekdays at 10:37pm ET, as its own scheduled step, with no push notification. D is today's date in ET. Will can run it by hand whenever important news breaks, or ask in any chat ("update the watchlist, because of X"). A manual update follows these same rules, goes into 今日变化 with its date and time, and is marked "requested by Will".

## What a run does

1. Pull the repo. Read this page, the latest earlier watchlist (the newest `Watchlist/US/*-watchlist.md` dated before D), and the US final report for the previous trading day (`Market Reports/US/US Market Report - [date].md`, the latest one before D). Read only the `Closed:` and `Status` lines of `Drafts/Data/Data Snapshot - [D].md`. If the snapshot is `skipped` or lists the US as closed, stop and write nothing.
2. Copy the latest earlier watchlist to `Watchlist/US/[D]-watchlist.md`. If a file for D already exists (a rerun or a manual update), edit it in place instead. If there is no earlier watchlist, create the file from the layout below.
3. For each core item, check its number or event against fresh English-language sources. Take sheet-tracked figures from today's snapshot and find macro figures by search, as `Instructions/Getting Market Data Instructions.md` says. Change only the items that have news: update the reading with as-of dates and the arrow. An item with nothing new keeps its reading, gets the arrow → and the note 今天没有新数据 (replace yesterday's note, do not add another).
4. Apply the rules below to add, promote, make dormant or drop items.
5. Rewrite the 今日变化 section so it lists only this run's changes. Earlier days stay in earlier files.
6. Set the last line of the file: `Status: complete`, or `Status: incomplete - <reason>`.
7. Commit and push the file.

If the US report or the earlier watchlist is missing, still run on what exists and fresh sources, and say so in 今日变化.

## File layout

Keep the layout of the latest earlier file. If there is none, create it like this, and seed it from the themes in the US report:

```
# 美股 Watchlist - [D]
更新: [date time] ET

## 今日变化
## 核心清单
### [driver]
**[n]. [item]** [arrow]
- 为什么重要 / 现在 / 触发条件 / 更糟 / 缓解 / 下次检查
## 其他观察项
## 驱动因素覆盖
## 休眠项
## Will's notes

Status: complete
```

Keep the item layout and any reference table in the earlier file (for example the credit chain table). An item may carry a label such as [AI支出]. Labels have no weight.

## Keep it short

- The 现在 line holds only the latest facts with their as-of dates, plus the one or two earlier values that show the trend. Move older detail out, and do not repeat what an earlier run already recorded.
- No analysis or "my view" paragraphs. Those belong in the market reports. A short 备注 is fine where a reader needs a caveat, such as a conflict of interest.
- Each item says whether it is past its trigger: 已触发, or 未触发 with how close it is.

## Daily versus weekly

On normal days update readings and arrows, and add new items to "Also watching". Promotions, Dormant moves and drops happen in the weekly review on the Friday run (so the Saturday weekly report reports them), unless the item's dated event has already passed or there is a clear reason, which you state in 今日变化.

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

Every item has a trigger level: the number or event that would make it a concern. An item that is past its trigger says so (已触发), and its arrow shows whether it is getting worse.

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

A new item goes to "Also watching", which is the probation list. After a second data point, or clear confirmation from the market, you may promote it to the core list on your own, with the reason in 今日变化. Will can undo it.

## When to drop

Add fast, drop slowly.

- By default an "Also watching" item that has not spread 1–2 weeks after its event is dropped (you may shorten or extend that, with a stated reason).
- An item that stays calm with no dated event ahead moves to "Dormant", with the trigger that would bring it back written next to it. Do not delete it.
- If a figure cannot be found three checks in a row, do not drop the item quietly: say so in 今日变化 and flag it so the Daily Brief tells Will.
- If an item's logic turns out to be wrong, drop it and write the evidence.

## No moving the goalposts

When you add an item, record its baseline, its trigger level and its source. Change a trigger level only with a line in 今日变化 (old value, new value, reason), never just to change a reading. A reading changes only on a number or an event.

## 今日变化 (the day's changes)

Each file has one 今日变化 section at the top, for this run only. Write it in this form:

- date and time (ET)
- who (scheduled run, or requested by Will)
- the net changes, grouped as: 变严重 (items or arrows that got worse), 变轻松 (got better), 新增, 删除, 晋升, 休眠, 阈值变更

For each change say which item moved and why, with an evidence link. Leave out empty groups. If nothing changed, write "无变化". If a run is repeated or updated by hand on the same day, add its entry to the same section, with its time. Keep every entry self-contained, so a reader can use it without the other files.

## Weekly review (Friday run)

There is no fixed cap on the number of items. Ask:

- Did each item change the view this week?
- If not, is there a dated event next week, and if neither, why is it still here?
- Is the list so long that the key items are hard to see?
- Is every driver covered?

## Will's notes

A line under "Will's notes" in the watchlist file, or a request in chat, is an instruction. Do it, and log it as requested by Will. Copy the notes forward each day. When a question for Will has been answered, remove it and say so in 今日变化.

## Conflicts and failures

A scheduled run and a manual update can overlap. Pull right before editing, never overwrite a newer edit, and if the push is rejected, pull with rebase and apply your edit again on top. If a run cannot finish, still write the file with a 今日变化 entry saying what was not updated, and end with `Status: incomplete - <reason>`, so later steps can say so.

## Language

Write the watchlist in Chinese. Keep market and financial terms in English (for example Fed, CDS, free cash flow, capex, S&P 500), and keep tickers and company names as they are. These Instructions stay in English.

## Rules

English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo (no other Chinese-language source). Label every figure with its as-of date; if something can't be found, write "没查到" and never guess. No push notifications from this step.

## Data sources

Before fetching any figure, read `Instructions/Getting Market Data Instructions.md` and follow it. Read it only, and note a failed or doubtful source in 今日变化.
