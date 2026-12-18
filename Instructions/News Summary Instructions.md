# News Summary — Instructions

An agent runs this twice a day for D (the date of the Long-term US Market Outlook the summary is for): the **evening run** at 6:05pm ET the day before D, and the **morning run** at 8:50am ET on D (see Morning run). The summary covers the US market only.

Output: `Drafts/[D]/News Summary.md` (evening run), `Drafts/[D]/News Summary - Morning.md` (morning run)

## Evening run

Summarize today's news from the Jin10 file for the day you run, `code/data/jin10/YYYY-MM-DD.md` (the date is the day you run, in ET). Pull the repo first, because the file is updated at :15 and :45 past each hour. Read the whole file, then write a summary of what matters for the US market. Do not search the web and do not use other news sources. Skip items that have no clear link to the US market. News about other markets belongs only if it moves US stocks, rates or the dollar. Write in Chinese, with market terms, tickers and company names in English.

When done, commit the file and push. If the push is rejected, pull with rebase and push once more.

## Morning run

Cover the news the evening summary did not. The research analysts (S6, S7) and the Long-term US Market Outlook step (S8) read this file. Everything above and in Format applies (Jin10 only, no web search), with these differences:

- **Window.** It starts where `Drafts/[D]/News Summary.md` ended (its Window line) and ends now. Read the D-1 Jin10 file from that time on and the whole D file; D is the day you run. If the evening summary is missing or incomplete, say so and start at 6pm ET the day before D.
- **Never call the Jin10 connector tools.** Pull the repo first. The files are collected at :15 and :45 past each hour, so at 8:50 the latest collection is the 8:45 one, which should carry the 8:30 releases. Say the time of the latest item used.
- **Releases.** For each release out today, give the figure against consensus and prior as Jin10 states them. If an 8:30 release is due but not in the files yet, say so.
- **Do not repeat** items already in the evening summary, unless there is something new about them.
- **Format.** Title it `# News Summary - Morning - [D]`, and add a `## 今天还会发布` heading before the status line: time in ET, release, consensus and prior ("无" if none). Mark your own time conversions as 我方.
- Leave the evening file unchanged.

## Format

```
# News Summary - [D]

Window: [time of the earliest item used] to [time of the latest item used] ET

Source: Jin10 (all items)

## 美股
- ...

Status: complete
```

- One bullet per news item. Never combine several items in one bullet. Do not attach a source link to any bullet; the Source line covers all items.
- US-relevant news from other markets goes under 美股. Write the 美股 heading even if it is empty ("无").
- End with `Status: complete`, or `Status: incomplete - <reason>` if something stopped you from finishing, for example the Jin10 file for the day is missing.
