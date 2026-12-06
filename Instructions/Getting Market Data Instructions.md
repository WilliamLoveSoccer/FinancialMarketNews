# Getting Market Data — Instructions

Where to get numbers. There are two kinds:

- **Sheet-tracked data**: prices and closes that the Google Sheet tracks. The sheet is reliable, so take these from it (through the daily snapshot) and nothing else.
- **Macro data and releases**: rates, spreads, calendars and similar. The agent searches for these itself. This file only lists which ones to find.

Who reads what:

- **Data snapshot step**: the Data snapshot step section and the Sheet-tracked data section. Ignore the rest.
- **Every later step that needs a figure**: General rules, Sheet-tracked data, Macro data to find, and Macro data rules.

## Data snapshot step

Claude Sonnet runs this at 10:07pm ET on trading day D: decide which markets traded, read the Google Sheet and save what it shows. No news and no analysis. For this step the sheet is the only source: never use another source, and never look up a missing or doubtful value elsewhere.

Output: `Drafts/Data/Data Snapshot - [D].md`

### Steps

1. **Pull the repo.** D is given by the orchestrator; if not, it is today's date in ET.
2. **Trading-day gate.** Check whether NYSE and TSX are open on D (weekend, or the exchange holiday calendar; search for the NYSE and TSX holiday calendars, see Macro data to find). Note an early close if there is one.
    - US closed → US and Gold are closed. TSX closed → Canada is closed.
    - Both closed: write the file with the title, a `Closed:` line giving each market and the reason, and the last line `Status: skipped - all markets closed`. Stop. Do not read the sheet.
3. **Read the sheet.** Follow the Sheet-tracked data section. Read all of Sheet1 through the Google Sheets connector. Never edit the sheet.
4. **Check the rows.** Compare what you read with the table in the Sheet-tracked data section. A missing expected row is written with every cell empty and the note 没查到. A new row in the sheet is copied and noted 新增行.
5. **Check the anchor rows.** For each market that is open on D, its anchor row (S&P 500 for the US, S&P/TSX for Canada, GLD for Gold) should carry a tradetime dated D. If it does not, still write the file, mark the row 旧数据, and end with `Status: incomplete - <row> not dated D`.
6. **Write the file** in the format below.

### Rules

- Copy values exactly as the sheet shows them. Do not round, calculate or fill in. The one exception is TNX below.
- Test only the date part of tradetime against D. Copy the time as shown. The time zone of tradetime is not confirmed, so never convert times or compare them between rows.
- Notes to use in the note column: a tradetime date that is not D (旧数据); `#N/A` or an empty cell (没查到); an intraday value if you run before 4pm ET (盘中). Run at 10:07pm as scheduled, a D-dated value is that day's close and needs no mark.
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
- **Sheet-tracked figures** come from the saved snapshot `Drafts/Data/Data Snapshot - [D].md`, not from reading the sheet again. Past closes also come from earlier snapshots. Steps that run on the next trading day (the pre-decision update and the decision) read the sheet themselves.
- **Macro figures and releases** are found by searching, under Macro data rules.
- An intraday price is labelled intraday (盘中) with its time. It is never reported as a close.
- Use the same instrument at both ends of any calculation (day move, weekly window, decision price and scoring).
- Get official releases (Fed, BoC, StatCan, BLS, SEC and so on) from the official websites.
- English-language sources only for figures and releases. Jin10 flash items (collected in this repo under `code/data/jin10/`) are allowed only as the consensus and prior for a release, and as a same-day gold or oil price labelled preliminary.
- Before writing, check the release calendars for D, so a scheduled release is not missed. The 12/4 reports missed ISM Services (US) and Q3 GDP (Canada).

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

Changing this table needs Will's approval, and the snapshot step's row check follows it.

## Macro data to find

Search for each item. What to find, and a note where the definition matters.

| Item | What to find | Note |
| --- | --- | --- |
| US 2Y yield | Percent, daily | |
| US 10Y real yield (TIPS) | Percent, daily | |
| US high-yield spread | Option-adjusted spread, percent, daily | |
| Canada 2Y, 5Y and 10Y yields | Government of Canada benchmark yields, percent, daily | Check the observation date: a 12/2 value was once reported as 12/4 |
| Fed and BoC rate-move odds | Market-implied odds for the next move | Write the page's update time; it can be older than that day's data |
| WTI and Brent oil | USD per barrel, daily spot | Same-day moves come from the news summary |
| Gold spot | USD per ounce | Not GLD. Always label which one you use. Score a decision on the instrument it was priced on |
| Gold implied volatility (GVZ) | Index level, daily | The Gold report uses it to size its ranges |
| Gold ETF holdings and flows | Latest published holdings and flows | Label the date |
| S&P 500 forward P/E | Forward 12 months, latest weekly figure | |
| Exchange holiday calendar | NYSE and TSX holidays and early closes | The snapshot step and the news summary step use it |
| Release calendars | US: FOMC, BEA, BLS, ISM. Canada: StatCan, BoC | |
| Key releases | US jobs, CPI, GDP, ISM PMI; Canada jobs, CPI, GDP. The official release, with consensus and prior | ISM Manufacturing is on the 1st business day and Services on the 3rd, at 10:00 ET |
| Earnings calendar | Large companies reporting in the window | |

For an item that is not listed and that you need, find it and report it as an extra figure with its source.

## Macro data rules

- Search for it yourself. Use official or primary sources first (central banks, statistical agencies, FRED, exchanges, the issuer), then established English outlets. Skip forums, reposting sites and pages with no date.
- Next to every figure write the value, its observation date, the definition and unit, and the source name with a link.
- Keep the definition the same from day to day. If the latest report for the market (in `Market Reports/`) used a source you can still read, use it again. If you switch to a different source, say so and say why, and do not compare values across the switch.
- A daily series is stale if its latest observation is more than 2 business days before D (oil: 5). For weekly and monthly series use the latest release. Show a stale value only with its date, or write 没查到.
- A quote page opened directly can return an old cached value. Accept only a page that states the value and its date.
- If a probability or an alert rests on a figure, check it against a second, independent source (a different publisher that does not republish the first). The audit does the same.
- If no named, dated source gives the figure, write 没查到.
- Only Will edits this file. To suggest a change, write it to `Weekly Reports/Improvement Log.md` as pending.
