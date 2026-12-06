# Getting Market Data — Instructions

Where to get numbers. There are two kinds:

- **Sheet-tracked data**: prices and closes that the Google Sheet tracks. The sheet is reliable, so take these from it (through the daily snapshot) and nothing else.
- **Macro data and releases**: rates, spreads, calendars and similar. Each has one pinned source. Stay with it for consistency and to save effort. If it stops being reliable, agents replace it without asking, under the rules in Status and maintenance.

Who reads what:

- **Data snapshot step**: the Data snapshot step section and the Sheet-tracked data section. Ignore the rest.
- **Every later step that needs a figure**: General rules, Sheet-tracked data, Macro data and Releases and calendars.
- **Daily Brief and Weekly report**: also Status and maintenance and the two logs.

Source tests date from 2026-12-04 unless noted.

## Data snapshot step

Claude Sonnet runs this at 10pm ET on trading day D: decide which markets traded, read the Google Sheet and save what it shows. No news and no analysis. For this step the sheet is the only source: never use another source, and never look up a missing or doubtful value elsewhere.

Output: `Drafts/Data/Data Snapshot - [D].md`

### Steps

1. **Pull the repo.** D is given by the orchestrator; if not, it is today's date in ET.
2. **Trading-day gate.** Check whether NYSE and TSX are open on D (weekend, or the exchange holiday calendar; see the Exchange holiday calendar row in Releases and calendars). Note an early close if there is one.
    - US closed → US and Gold are closed. TSX closed → Canada is closed.
    - Both closed: write the file with the title, a `Closed:` line giving each market and the reason, and the last line `Status: skipped - all markets closed`. Stop. Do not read the sheet.
3. **Read the sheet.** Follow the Sheet-tracked data section. Read all of Sheet1 through the Google Sheets connector. Never edit the sheet.
4. **Check the rows.** Compare what you read with the table in the Sheet-tracked data section. A missing expected row is written with every cell empty and the note 没查到. A new row in the sheet is copied and noted 新增行.
5. **Check the anchor rows.** For each market that is open on D, its anchor row (S&P 500 for the US, S&P/TSX for Canada, GLD for Gold) should carry a tradetime dated D. If it does not, still write the file, mark the row 旧数据, and end with `Status: incomplete - <row> not dated D`.
6. **Write the file** in the format below.

### Rules

- Copy values exactly as the sheet shows them. Do not round, calculate or fill in. The one exception is TNX below.
- Test only the date part of tradetime against D. Copy the time as shown. The time zone of tradetime is not confirmed, so never convert times or compare them between rows.
- Notes to use in the note column: a tradetime date that is not D (旧数据); `#N/A` or an empty cell (没查到); an intraday value if you run before 4pm ET (盘中). Run at 10pm as scheduled, a D-dated value is that day's close and needs no mark.
- INDEXCBOE:TNX: copy the raw value and give the yield (value ÷ 10) in the note.
- USD/CAD has no tradetime: note the time you read it (ET).
- changepct is a percent as the sheet shows it (-1.47 means -1.47%). Copy it as shown.
- Above the table write `Sheet read:` with the time you read the sheet (ET). If any market is closed, add a `Closed:` line.
- If the file for D already exists, replace it only with a newer reading that is still D's data. If you run after the next trading day's open and the rows are dated later than D, do not write them as D's. Leave an existing file alone; if there is none, write only the title and `Status: incomplete - sheet already past D`.
- Last line: `Status: complete` when every expected row was read, even if some are marked 旧数据 or 没查到. Otherwise `Status: incomplete - <reason>`, for example when the sheet could not be opened.
- Commit and push the file when done.

### Format

```
# Data Snapshot - [D]

Sheet read: [YYYY-MM-DD HH:MM] ET (Google Sheet "Daily Market Tracker For Claude", Sheet1)
Closed: Canada (TSX holiday)        <- only if a market is closed

| name | ticker | price | tradetime | changepct | note |
| --- | --- | --- | --- | --- | --- |
| S&P 500 | INDEXSP:.INX | 7297.07 | 2026-12-04 16:45 | -1.47 | |
| US 10Y (TNX) | INDEXCBOE:TNX | 50.22 | 2026-12-04 13:59 | -1.06 | Raw value 50.22; yield 5.022% (value ÷ 10) |

Status: complete
```

## General rules

For every step except the data snapshot.

- D is the trading day being reported. Steps run after midnight, so "today" is not D. Use the data as of D, and for a later-day step (the decision) the latest data, labelled with its time. If something cannot be found, say so; never guess. Write 没查到; the last dated value may be shown, labelled with its date.
- Label every figure with the date of the data itself, not the date you fetched it.
- **Sheet-tracked figures** come from the saved snapshot `Drafts/Data/Data Snapshot - [D].md`, not from reading the sheet again. Past closes also come from earlier snapshots. Steps that run on the next trading day (the pre-decision update and the decision) read the sheet itself.
- **Macro figures and releases** come from the pinned source in the tables below. While it works, do not search for alternatives.
- An intraday price is labelled intraday (盘中) with its time. It is never reported as a close.
- Use the same instrument at both ends of any calculation (day move, weekly window, decision price and scoring).
- Get official releases (Fed, BoC, StatCan, BLS, SEC and so on) from the official websites.
- English-language sources only for figures and releases. Jin10 flash items (collected in this repo under `code/data/jin10/`) are allowed only where a table names them.
- Before writing, check the release calendars below for D, so a scheduled release is not missed. The 12/4 reports missed ISM Services (US) and Q3 GDP (Canada).
- For an indicator that is not listed, find a source and report it as a new source.

## Sheet-tracked data

The sheet is "Daily Market Tracker For Claude" (Sheet1; columns: name, ticker, price, tradetime, changepct). Link: https://docs.google.com/spreadsheets/d/1dzZ410xOwe4dQoGZDYvN3irOpoRlUy5t1lcSXawIxQQ/edit (Will approved storing it in this repo on 2026-12-05). The spreadsheet ID is the part of the link between `/d/` and `/edit`. Read it with the Google Sheets connector: get the values of all of Sheet1 (columns A to E).

- Read only. No task edits it.
- The sheet holds only the latest value, no history. During the session it shows delayed intraday prices. Past closes come from the daily snapshots.
- A sheet figure is **stale** if its tradetime date is not the day you are quoting. If a cell is stale, `#N/A` or unreadable, use the independent check source in the table if it states a dated close, otherwise an English quote page that states the close and its date. Label the figure as outside the sheet, with the source and date. If neither works, write 没查到.

| name | ticker | What it is, and notes | Independent check (for audits, and for a bad cell) |
| --- | --- | --- | --- |
| S&P 500 | INDEXSP:.INX | Index close | [FRED SP500](https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500) |
| Nasdaq | INDEXNASDAQ:.IXIC | Index close | English market-close report |
| S&P/TSX | INDEXTSI:OSPTX | Index close | [TMX Money](https://money.tmx.com/en/quote/%5ETSX), read through search results |
| VIX | INDEXCBOE:VIX | VIX close | [FRED VIXCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=VIXCLS) |
| US 10Y (TNX) | INDEXCBOE:TNX | Divide by 10 for the yield in % | [FRED DGS10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10) |
| USD/CAD | CURRENCY:USDCAD | No tradetime: write the time you read it | [BoC Valet FXUSDCAD](https://www.bankofcanada.ca/valet/observations/FXUSDCAD/json?recent=3), a daily average, not a close |
| SPLV | NYSEARCA:SPLV | Not yet independently checked. Its timestamp reads 20:00, while GLD with the same stamp matched the 16:00 close | English quote page |
| PREF | TSE:PREF | TSX:PREF price. Not yet independently checked | TMX Money |
| ORCL | NYSE:ORCL | Not yet independently checked | English quote page |
| NVDA | NASDAQ:NVDA | Not yet independently checked | English quote page |
| dxy | NYICDX | Formula supplied by Will. Do not open a quote page directly for the close: it can return an old cached value (12/4: Yahoo showed the 10/9 level, and the Investing.com history stopped at 10/26) | Search "DXY close" plus the date, accepting only pages that state the close and its date; Jin10 flash |
| Gold (GLD ETF, USD/share) | NYSEARCA:GLD | An ETF share price, not spot $/oz. Always label which you use. Score a decision on the instrument it was priced on (the 2026-12-04 Position Decision was priced on spot and is scored on spot) | English quote page |

Changing this table needs Will's approval (see Status and maintenance), and the snapshot step's row check follows it.

## Macro data

Each row has one pinned source. Use the standby only when the pinned source cannot be read, is stale, or is clearly wrong, and say so in the report. Status is Pinned (in use), New (changed within the last 2 weeks) or Missing (no stable source yet). Last verified is the date of the latest match in the Source check log; "—" means not yet checked in the log.

How to read the common sources:

- **FRED**: `https://fred.stlouisfed.org/graph/fredgraph.csv?id=<SERIES>&cosd=YYYY-MM-DD`, with a start date about two weeks back (without one a web tool may only read old data). Take the last row that has a number, and label its date. A value of "." means no data for that day.
- **BoC Valet**: `https://www.bankofcanada.ca/valet/observations/<SERIES>/json?recent=3`. Take the newest observation, and check its date `d` before quoting. A 12/2 value was once reported as 12/4, and a 2Y figure in the 12/3 report did not match Valet.

"Fresh if" is the latest observation date a normal day gives, counted in business days before D. An older value is stale.

| Indicator | Pinned source | Definition; fresh if | Standby | Status | Last verified |
| --- | --- | --- | --- | --- | --- |
| US 10Y real yield (TIPS) | FRED [DFII10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFII10) | Percent, daily; within 2 days | [US Treasury real yield curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_real_yield_curve) (values not yet checked) | Pinned | — |
| US 2Y yield | FRED [DGS2](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2) | Percent, daily; within 2 days | None | Pinned | — |
| US high-yield spread (OAS) | FRED [BAMLH0A0HYM2](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2) | Percent, daily; within 2 days | None | Pinned | — |
| WTI / Brent oil | FRED [DCOILWTICO](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO) / [DCOILBRENTEU](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILBRENTEU) | USD per barrel, daily spot; within 5 days. Same-day moves come from news claims, not this row | None | Pinned | — |
| Gold implied vol (GVZ) | FRED [GVZCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=GVZCLS) | Index level, daily; within 2 days | None | Pinned | — |
| Gold spot (USD/oz) | A dated Kitco PM report | Spot, not GLD. Label it spot; same evening | Jin10 flash, preliminary only | Pinned | — |
| Gold ETF holdings and flows | [World Gold Council](https://www.gold.org/goldhub/data/gold-etfs-holdings-and-flows) (page loads; values not yet checked) | Latest published; label its date | [SPDR Gold Shares](https://www.spdrgoldshares.com/) | Pinned | — |
| Futures positioning (gold, equity index) | [CFTC Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) | Weekly; the latest Friday release | None | Pinned | — |
| Canada 10Y yield | BoC Valet [BD.CDN.10YR.DQ.YLD](https://www.bankofcanada.ca/valet/observations/BD.CDN.10YR.DQ.YLD/json?recent=3) | Percent, daily; within 2 days | None | Pinned | — |
| Canada 2Y / 5Y yield | BoC Valet BD.CDN.2YR.DQ.YLD / BD.CDN.5YR.DQ.YLD | Percent, daily; within 2 days | None | Pinned | — |
| S&P forward P/E | [FactSet Earnings Insight](https://insight.factset.com/topic/earnings), published Fridays (open the newest issue) | Forward 12 months; the newest issue, within 7 days | None | Pinned | — |
| BoC rate-move probability | bankofcanadaodds.com | Write the page's update time; it can be older than that day's data. Within 2 days | English reports citing LSEG data | Pinned | — |
| PREF split corp NAV | Fund company websites. Tested 2026-12-05: Brompton product pages (DGS, LBS, SBC, GDV) and the Middlefield NAV page give daily NAV; Quadravest fund pages give month-end NAV only; the Mulvihill PIC page could not be read | NAV per unit with its as-of date | Announcements: [StreetInsider by ticker](https://www.streetinsider.com/freefeed.php?ticker=FFN) | Missing | — |
| Fed rate pricing | No stable source | — | English reports | Missing | — |
| TSX forward P/E | No reliable source (currently reposting sites). Say whether a figure is forward or trailing | — | — | Missing | — |
| Oracle 5Y CDS | No stable daily source; English reports quoting Markit. Keep the quote's own date (an 11/24 level was reported as 12/3) | — | — | Missing | — |
| Market breadth | No source yet | — | — | Missing | — |
| Investor sentiment surveys | No source yet (AAII refuses automated reads) | — | — | Missing | — |

For a Missing row, use only a named, dated outlet or a page quoting a primary source, label the figure as secondary, and give the outlet and date. Any step may propose a candidate source; it enters through the replacement test below.

## Releases and calendars

Event data from official sites. The same status and replacement rules apply as for Macro data.

| Item | Pinned source | Standby | Status |
| --- | --- | --- | --- |
| Exchange holiday calendar | [NYSE hours and holidays](https://www.nyse.com/markets/hours-calendars); [TSX calendar](https://www.tsx.com/trading/calendars-and-trading-hours/calendar) (not yet checked) | English news on the holiday | Pinned |
| US release calendar | [FOMC calendar](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm), [BEA schedule](https://www.bea.gov/news/schedule); BLS and ISM dates by search | English week-ahead articles | Pinned |
| Canada release calendar | [StatCan schedule](https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm); BoC dates by search | English week-ahead articles | Pinned |
| US jobs / CPI | [BLS](https://www.bls.gov/feed/bls_latest.rss) official release | Jin10 flash (has consensus and prior) | Pinned |
| ISM PMI | [ISM](https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/): Manufacturing 1st business day, Services 3rd, 10:00 ET | Trading Economics | Pinned |
| Canada jobs / CPI / GDP | [StatCan Daily](https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom) | Jin10 flash | Pinned |
| Earnings calendar | No source yet; company investor relations pages | English reports | Missing |

## Status and maintenance

### Using sources

- Use the pinned source first. Do not look for another source while it works, and do not shop around for a different number.
- A source that fails, is stale or is wrong is recorded in the Source check log as `unreachable`, `stale` or `source wrong`. A successful match is recorded as `match`. An agent that misread a source is recorded as `agent misread` and does not count against the source.
- **Match**: same observation date, and levels within 0.1% or yields and spreads within 2 basis points. A value for a different date never matches.
- **Independent**: a different publisher that does not republish or derive from the first. A site quoting FRED is not independent of FRED.

### When a source is no longer reliable

Replace a pinned source when the log shows, for the same indicator within the last 14 days, any of:

- `source wrong` twice.
- `stale` on 3 separate days.
- `unreachable` on 3 separate days.

A replacement candidate must pass all of these:

- Official or established, free, and no login.
- A stable, machine-readable URL.
- The same definition, unit and frequency as the old source. If it differs, it is still allowed, but it is a series break (see below).
- Dated values that match the old source on 2 or more overlapping dates, or match another independent source. Match is as defined above.

Candidates come from the audits' and final reports' source notes ("new sources"). If there is none, the Daily Brief searches. If no candidate passes, keep the pinned source, keep using the standby, and note in the log that it is failing and no candidate was found. The Weekly report retries.

The change itself: the new source becomes pinned with status New, and the old one becomes the standby. Record it in the Source change log. Never ask Will.

Guardrails:

- **No flapping.** At most one change per indicator in 4 weeks.
- **Revert.** During the 2 weeks as New, each use is checked against the old source if it still reads. If they disagree twice, revert to the old one and log it. After 2 weeks with no problem, the status becomes Pinned.
- **Series break.** If the new source has a different definition, or its levels do not line up with the old one on the overlap dates, mark `Series break: yes` in the Source change log. Scoring and weekly comparisons must not compare values across the date of a break.
- **Notify.** The Daily Brief says each source change in one line, and the Weekly report lists the week's changes.

### Who may edit this file

- **Data snapshot step**: reads the Google Sheet only and writes the snapshot. Do not edit this file.
- **News summaries step**: does not use this file, except for the exchange holiday calendar.
- **Draft step**: report any source that failed to read, was stale, or disagreed.
- **Audit step**: record each source check in the audit's 来源核对 table, with a specific URL.
- **Final report step**: validate each source item in the audit and write it to the source notes. Do not edit this file.
- **Daily Brief**: the only daily step that edits this file. It adds verified results to the Source check log, updates Last verified and Status, adds rows, and makes source changes under the rules above.
- **Weekly report**: may also edit this file, and lists the week's source changes.
- **Position Decision**: read only.

Will's approval is still needed to change General rules, the Data snapshot step, Sheet-tracked data (including its table and the sheet's tickers or formulas), this section, or to add a paid or login-only source. An unattended step does not edit these. It writes the proposal to `Weekly Reports/Improvement Log.md` as pending, for Will to approve.

## Source check log

| Date | Indicator | Source | Result (match / source wrong / stale / unreachable / agent misread) | Evidence |
| --- | --- | --- | --- | --- |

## Source change log

| Date | Indicator | Old → new primary | Reason | Series break | By |
| --- | --- | --- | --- | --- | --- |
| 2026-12-04 | S&P, Nasdaq, TSX, US 10Y, VIX, USD/CAD, SPLV, PREF, ORCL, NVDA | Various web pages → Google Sheet | Can be read directly; index closes matched English sources (stocks and ETFs still to be checked) | No | Will |
| 2026-12-04 | DXY | Search for an English closing page → Sheet NYICDX | Formula supplied by Will; 104.95 against 104.94 on an English closing page | No | Will |
| 2026-12-04 | Gold | Kitco spot → Sheet GLD | Will chose GLD | Yes (spot → ETF share price) | Will |
