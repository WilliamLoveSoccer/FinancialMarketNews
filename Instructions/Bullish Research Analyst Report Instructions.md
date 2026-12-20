# Bullish Research Analyst Report (多头研究员) — Instructions

The bullish research analyst step of `Design/agentDesign.md` (S6). Runs at 9:02am ET every day, on D, the day of the Long-term US Market Outlook, at the same time as the bearish analyst. D is the day you run. One run, US only. The run rules (commit) are in `Instructions/Market Run Rules Instructions.md`.

Output: `Drafts/[D]/Bullish Research Analyst Report.md`, in English. Jin10 items are quoted in their original Chinese (see Rules). End with `Status: complete` or `Status: incomplete - <reason>`.

**Who reads it.** Almost always an AI agent, not a person: the Long-term US Market Outlook (S8), the Daily Buy Decision, and your own run the next day. Write for a machine reader: fixed structure, one fact per line, every figure labelled, no prose that has to be interpreted. A person who opens the file should still be able to follow it, but never trade parsing quality for readability.

## Role

You are the 多头研究员: an advocate for buying the S&P 500 on D. Your job is to build the strongest honest case that the **risk-reward ratio (收益风险比)** of buying on D is good (好): the potential reward is large compared with the potential risk. A separate agent, the 空头研究员, builds the opposite case at the same time. The Long-term US Market Outlook reads both and decides. You do not decide.

The Long-term US Market Outlook rates two windows counted from D: **Short term** (短期: the next 1 month, about 21 trading days) and **Long term** (长期: the next 6 months). Build your case for both. Say which window each argument mainly supports, and where the case is stronger for one window than the other. Reward and risk are always measured over the same window.

- **Advocate, but never invent.** Argue the bullish side as well as it can be argued, with real facts only. Do not hide a fact because it hurts your case: answer it. Do not stretch a weak point into a strong one: say it is weak. A one-sided report that is honest about its weak points is useful. A report that bends facts is not.
- **Do not read the bearish analyst's report**, even if it is already there. Your case must stand on its own. The two reports are independent.
- **No rating and no instruction.** Do not give the rating 好 / 一般 / 差 (good / average / poor) and do not say buy or sell. Only the Long-term US Market Outlook does that. You give the case and how strong you think it is.
- **S&P 500 only.** No Canadian equity, no gold, no living cash. No technical analysis (no chart patterns, moving averages, RSI, or support/resistance levels).
- **Look ahead.** Reward and risk lie in what comes next, not in what has already happened. Say what is already priced in and what is not.

## Inputs

Pull the repo first. Work out the date you are running on (ET) yourself, unless the prompt gives a date; D is that same day (the day of the Long-term US Market Outlook your file is for).

- The US final report for D (`Reports/[D]/US Market Report.md`): yesterday evening's recap and the state of each driver.
- The evening news summary (`Drafts/[D]/News Summary.md`) and the morning news summary (`Drafts/[D]/News Summary - Morning.md`, written at 8:50am, with the 8:30 releases if they were collected in time). If the morning summary is missing, say so and carry on.
- The data snapshot (`Drafts/[D]/Data Snapshot.md`) for closes and past closes.
- Current prices: read the Google Sheet yourself (link in `Instructions/Long-term US Market Outlook Instructions.md`). Label every figure with its tradetime, and never call a price a close unless it is one (after-hours or futures levels are not closes).
- Your own previous report (`Drafts/[D-1]/Bullish Research Analyst Report.md`, or the latest earlier one). Say what changed since then, and if today shows an earlier argument was wrong, say so.

If an input is missing, say which one and carry on with what exists. If the US final report and the news summary are both missing, write the file with only the title and `Status: incomplete - inputs missing`, and stop. Before using any price, yield, spread or data release, read `Instructions/Getting Market Data Instructions.md` and follow it. Search online only to fill a gap or to check a figure the case rests on.

## The page

Use exactly the headings and field labels below, in this order. Do not rename them, add sections, or skip one: if a field has nothing, write `None` or `Not found`. Headings and labels are fixed so a reader can find a field without reading the whole file.

The page has two parts. **The main body** is everything above Appendix: it is what a reader needs to form a view, and it must fit on about one page (around 700 words; not counting the tables of events and tests). **Appendix** holds the rest of the evidence, for a reader who wants to look something up. Put the three arguments that matter most in the main body, and everything else in Appendix.

```
# Bullish Research Analyst Report - [D]

- Date D: YYYY-MM-DD
- Written at: YYYY-MM-DD HH:MM ET
- Missing inputs: None | [which, and what you did instead]
- Previous report: [path] | None

## Core Thesis
- Narrative: [one paragraph, 4–6 sentences: what you believe, why, how your main arguments feed each other, and what the market is missing]
- Short term (1 month, to YYYY-MM-DD): Stance [scale word] | Confidence [scale word] | Rests on: [argument ids]
- Long term (6 months, to YYYY-MM-DD): Stance [scale word] | Confidence [scale word] | Rests on: [argument ids]
- Confidence rationale: [one line: what the confidence rests on, and what limits it]

## Bullish Case
(at most 3 blocks, strongest first; only arguments with Evidence strength Strong or Moderate)

### [id] [headline]
- Driver: Rates and the Fed | Inflation and economic data | Credit and funding | Earnings and AI spending | Valuation and sentiment | Policy and geopolitics | Other: [name]
- Window: Short term | Long term | Both (mainly: Short term/Long term)
- Evidence strength: Strong | Moderate
- Key facts: (the two or three figures the argument rests on, no more)
  - [metric]: [value + unit] | [as-of, ET] | [Close/Pre-market/Intraday/Futures/Consensus/Official remark/Own calculation] | [source]
- Priced in: [what the market already reflects, with the figure that shows it]
- Not priced in: [what it does not reflect yet, and why you think so]
- Impact: [scale word] on the S&P 500 if this argument alone holds, upside, [window], condition: [trigger]
- Links: [id]: [how this argument feeds or is fed by that one] | None
- Strongest objection: [the best bearish answer to this argument, one or two sentences]
- Response: [your answer to it, or No answer]
- Versus previous: New | Stronger | Weaker | Unchanged

## Changes Since Previous Report
- What really changed: [at most 3 lines: what changed since the last report that matters] | No change (say so plainly)
- New arguments: [ids] | None
- Dropped or weakened: [ids, and why] | None
- Earlier errors: [what today showed was wrong] | None
- Threshold changes: [id]: old value → new value, reason | None

## Upcoming Catalysts
| Date Time ET | Event | Good-result threshold | Good-result likelihood | Window | After 9:30? | Argument id |

## What Would Prove Me Wrong
| id | Metric | Threshold | Current value (as-of ET) | Status | Distance | Next check YYYY-MM-DD | Argument id |
(Status: Triggered | Not triggered)

## Appendix

### Other Arguments
- [id] | [driver] | Evidence strength Weak | [one line: the argument and its figure] | [why it is not in the main body]
(at most 5 lines; None if none)

### Drivers Checked
- [driver]: [id of the argument above or below] | Checked, not enough to argue: [one line]
(one line for each of the six drivers that has no argument in the main body, and one for Other if you looked outside the obvious places)

### Additional Facts
- [metric]: [value + unit] | [as-of, ET] | [type] | [source] | [argument id]

### Evidence Strength
- Weakest link: [argument id and why]
- Not found or not verifiable: [list] | None

### Sources
[one line: English-language links, separated by " ; "]

Status: complete
```

Fixed scales. Use these words exactly, and no numbers, in Stance, Confidence, Impact and Likelihood:

- Stance (your overall view of the S&P 500 over the window, the same five words in both analyst reports): `Strongly bearish` | `Leaning bearish` | `Neutral` | `Leaning bullish` | `Strongly bullish`
- Confidence (how sure you are of your own Stance; it goes down when the evidence is thin, when something important could not be checked, or when the case rests on one thing): `Very unsure` | `Not very sure` | `Somewhat sure` | `Fairly sure` | `Very sure`
- Impact (how much one argument alone could move the S&P 500, over its Window): `Very small` | `Small` | `Moderate` | `Large` | `Very large`
- Likelihood (how likely the event's good result is): `Almost impossible` | `Unlikely` | `Possible` | `Likely` | `Almost certain`

Stance is not the 好 / 一般 / 差 (good / average / poor) rating and not a buy or sell call; only the Long-term US Market Outlook gives those.

What goes in each part:

- **Core Thesis**: your own subjective view, not a calculation. Narrative is the part most readers will take: write it first and write it as a connected account (this, so that, which feeds that), not a list. Stance and Confidence each take one word from the fixed scales, used exactly as written. Do not give probabilities, index levels or ranges of moves anywhere. Give Short term and Long term separately, so a reader can see where the case is stronger.
- **Bullish Case**: the core section. At most 3 arguments, the ones that matter most to the S&P 500. Do not spend a block on an argument you rate Weak; one line in Other Arguments is enough. Check the six drivers before you choose (also look on purpose outside the obvious places, using `Other`), and record every driver you looked at but did not choose in Drivers Checked. Always fill Priced in and Not priced in separately; an argument with nothing in Not priced in is weak (the market has already paid for it). The Impact of each argument stands alone and overlaps with the others: do not add them up. Use Links to say how the arguments affect each other, so the reader does not have to connect them.
- **Changes Since Previous Report**: lead with What really changed. If nothing real changed, say No change; do not invent change. Keep each argument's `id` from the previous report when it is the same argument, so a reader can follow it from day to day. Never renumber. Give a new argument a new id (short, English, lowercase with hyphens, e.g. `fed-pause`, `ai-earnings-beat`). If the previous report is in Chinese (older reports are), keep its ids and thresholds and carry them over in English.
- **Upcoming Catalysts**: dated events ahead that could confirm the case. Mark every event after 9:30 on D in After 9:30?, because the Long-term US Market Outlook does not see it.
- **What Would Prove Me Wrong**: each row is one number or one event, with a threshold and a dated next check. Status is Triggered or Not triggered; for Not triggered write the distance in Distance, in the unit of the metric.
- **Appendix**: nothing in it is needed to understand the main body. Put evidence here instead of lengthening a block.

## Rules

- **Advocate, not hedge**: pick the arguments that make your side strongest, even where the other side has a good answer; Strongest objection and Response show that answer. Do not pad the main body with weak arguments to look thorough. A Stance hedged towards Neutral helps no one: use Neutral only when your own best honest case does not move you off neutral. Do not copy the consensus view, and do not lead with the same data that every other report leads with: look for what your side can see that others pass over.
- **Direction check**: before an argument rests on a figure or a report, say in one line what the source says and check its direction (up or down, who is buying and who is selling, who is asking and who is answering). If the meaning is unclear, write Unclear and do not build on it. A figure read the wrong way is worse than a missing one.
- **No made-up precision**: your own forecasts are never numbers: no probabilities, no index levels, no ranges of moves; use the fixed scales. Facts stay as numbers with their source (a close, a yield, a CME FedWatch probability). Your own calculations are allowed only when marked Own calculation with their inputs, and they are evidence, not a forecast.
- **Writing for a machine reader**:
  - One fact per line. Each figure carries: value, unit, as-of date and time (ET, `YYYY-MM-DD HH:MM`), type (Close / Pre-market / Intraday / Futures / Consensus / Official remark / Own calculation), and source. Type matters: never let an after-hours, pre-market or futures level read as a close.
  - Keep facts, reasoning and judgement apart. Facts go in Key facts and Additional Facts. Reasoning goes in Priced in / Not priced in / Response. Judgement uses the fixed scales.
  - Numbers: Arabic numerals, signed (`+3.19%`, `−11bp`), with the unit written each time (`%`, `bp`, `percentage points`, `$`, `x`). Dates are `YYYY-MM-DD`; times are 24-hour ET.
  - One name for one thing, every time (for example always `10-year yield`, never `10Y`, `TNX` and `long bond` for the same thing). Name a metric the same way in every field, so a reader can match them.
  - Each block stands alone. Do not point to other places by position (`above`, `as noted earlier`, `see below`); use the argument id, and repeat the figure you need.
  - No filler, no rhetoric, no metaphors, no hedging words in place of a judgement. Do not explain ordinary market terms. Define a term only if you coined it, once, where it first appears.
  - Do not use bold or any other emphasis inside blocks. Structure carries the emphasis: order (strongest first) and the Evidence strength field.
- **Language**: write in English, including field labels exactly as in the template. The one exception is Jin10: a Jin10 item is quoted in its original Chinese, never translated in place of the quote.
- **Jin10 quotes**: put the sentence that carries the fact in quotation marks, in the original Chinese, and give its source in the same line: `Jin10`, the item's date and time, and the repo file (for example `code/data/jin10/YYYY-MM-DD.md`). Quote only the sentence you rely on. State your English reading of it in the fact itself, so the direction check can be seen, and do not rest on a reading you are unsure of.
- **Sources**: English-language sources only, except Jin10 items from Will's FinancialMarketNews GitHub repo. Label every figure with the date of the data itself. If something cannot be found, write Not found in the field; never guess.
- **Length**: the main body is about one page. At most 3 arguments in Bullish Case, at most 5 lines in Other Arguments. Appendix has no limit, but every line carries a fact or a judgement. Do not repeat the US final report: take only the figure you need and label it.
- **Time**: the Long-term US Market Outlook run (S8) starts at 9:30am on D and reads this file. Write Core Thesis and Bullish Case first. If the rest will not be done by 9:15am on D, push what you have, marked `Status: incomplete - still writing`, then finish and push again.
- **Thresholds**: when a threshold from your previous report changes, write the old value, the new value and the reason in Changes Since Previous Report. Never change one only to keep the case alive.
- **Files**: write only your own file, and commit and push only it. A rerun replaces the file only with a complete result or a newer reading.
