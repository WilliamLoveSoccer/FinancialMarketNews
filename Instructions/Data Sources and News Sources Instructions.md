# Data Sources and News Sources — Instructions

Where to get numbers and news. Every agent reads this page before fetching anything. Rewritten from the Data Sources tab of the "Daily Market Review" doc (rev 14, 2026-12-05). Status and source tests date from 2026-12-04 unless noted.

## General rules

- Check today's date first. Use the latest data. If something cannot be found, say so; never guess.
- Label every figure with the date of the data itself, not the date you fetched it.
- Use the primary source first. Use the fallback when the primary cannot be read, is stale or is clearly wrong, and say so in the report. If there is no fallback or it also fails, write 没查到; the last dated value may be shown, labelled with its date.
- For an indicator that is not in the table, find a source and report it.
- Get official releases (Fed, BoC, StatCan, BLS, SEC and so on) from the official websites.
- An intraday price is labelled intraday (盘中) with its time. It is never reported as a close.
- Use the same instrument at both ends of any calculation (day move, weekly window, decision price and scoring).
- English-language sources only. The one exception is Jin10 items collected in this repo (see Source language).

## Google Sheet

The sheet is "Daily Market Tracker For Claude" (Sheet1; columns: name, ticker, price, tradetime, changepct). Its link is deliberately not stored in this public repo. Read it from the `MARKET_SHEET_URL` environment variable, or from a `MARKET_SHEET_URL=` line in the untracked `.env` file at the repo root. Never write the link into any file that gets committed.

- Read only. No task edits it.
- Check tradetime for every figure. Use the fallback, and say so, if tradetime is not the trading day you are quoting, the cell shows #N/A, or the task cannot read the sheet (for example, no Google Sheets connector).
- USD/CAD has no tradetime: write the time you read it.
- The sheet holds only the latest value, no history. During the session it shows delayed intraday prices. Take past closes from the fallback.
- INDEXCBOE:TNX is divided by 10 to get the yield in %.

## Market data

"Sheet" means the Google Sheet above. FRED links need a start date (`&cosd=YYYY-MM-DD`, about two weeks back); without it a web tool may only read old data.

| Indicator | Primary | Fallback | Normal lag | Status |
| --- | --- | --- | --- | --- |
| S&P 500 / Nasdaq close | Sheet: INDEXSP:.INX / INDEXNASDAQ:.IXIC | [FRED SP500](https://fred.stlouisfed.org/graph/fredgraph.csv?id=SP500); Jin10 closing flash (preliminary) | Same day (up to 20 minutes) | Trial |
| S&P/TSX close | Sheet: INDEXTSI:OSPTX | [TMX Money](https://money.tmx.com/en/quote/%5ETSX) (read through search results) | Same day | Trial |
| US 10Y yield | Sheet: INDEXCBOE:TNX (÷ 10) | [FRED DGS10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10); intraday: Jin10 flash | Same day | Trial |
| US 10Y real yield (TIPS) | [FRED DFII10](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DFII10) | [US Treasury real yield curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_real_yield_curve) (values not yet checked) | 1–2 days | Trial |
| US 2Y yield | [FRED DGS2](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS2) | None | 1–2 days | Trial |
| WTI / Brent oil | FRED [DCOILWTICO](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILWTICO) / [DCOILBRENTEU](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DCOILBRENTEU) | Jin10 flash (same day) | Several days | Trial |
| Gold implied vol (GVZ) | [FRED GVZCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=GVZCLS) | None | 1–2 days | Trial |
| Gold ETF holdings and flows | [World Gold Council](https://www.gold.org/goldhub/data/gold-etfs-holdings-and-flows) (page loads; values not yet checked) | [SPDR Gold Shares](https://www.spdrgoldshares.com/) | Varies | Trial |
| Futures positioning (gold, equity index) | [CFTC Commitments of Traders](https://www.cftc.gov/MarketReports/CommitmentsofTraders/index.htm) | None | Weekly, about 3 days | Trial |
| Market breadth | No source yet; English reports | — | — | Missing source |
| Investor sentiment surveys | No source yet (AAII refuses automated reads); English reports | — | — | Missing source |
| US release calendar | [FOMC calendar](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm), [BEA schedule](https://www.bea.gov/news/schedule); BLS and ISM dates by search | English week-ahead articles | — | Trial |
| Canada release calendar | [StatCan schedule](https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm); BoC dates by search | English week-ahead articles | — | Trial |
| Earnings calendar | No source yet; company investor relations pages | English reports | — | Missing source |
| Canada 10Y yield | [BoC Valet](https://www.bankofcanada.ca/valet/observations/BD.CDN.10YR.DQ.YLD/json?recent=3) | None | About 2 days | Trial |
| Canada 2Y / 5Y yield | BoC Valet (BD.CDN.2YR.DQ.YLD / BD.CDN.5YR.DQ.YLD) | None | About 2 days | Trial |
| US high-yield spread (OAS) | [FRED BAMLH0A0HYM2](https://fred.stlouisfed.org/graph/fredgraph.csv?id=BAMLH0A0HYM2) | None | About 2 days | Trial |
| VIX close | Sheet: INDEXCBOE:VIX | [FRED VIXCLS](https://fred.stlouisfed.org/graph/fredgraph.csv?id=VIXCLS) | Same day | Trial |
| USD/CAD | Sheet: CURRENCY:USDCAD | [BoC Valet](https://www.bankofcanada.ca/valet/observations/FXUSDCAD/json?recent=3) (daily average) | At read time | Trial |
| DXY | Sheet: NYICDX | Search "DXY close" plus the date, accepting only pages that state the close; Jin10 flash | Same evening | Trial |
| SPLV close | Sheet: NYSEARCA:SPLV | English quote page | Same day | Trial |
| TSX:PREF price | Sheet: TSE:PREF | TMX Money | Same day | Trial |
| ORCL / NVDA close | Sheet: NYSE:ORCL / NASDAQ:NVDA | English quote page | Same day | Trial |
| Gold (GLD ETF, USD per share) | Sheet: NYSEARCA:GLD | English quote page; for spot $/oz, a dated Kitco PM report or Jin10 | Same evening | Trial |
| GLD close on a past day | journalarta.com daily GLD close article | [Yahoo Finance GLD](https://finance.yahoo.com/quote/GLD/) history | Next day | Trial |
| US jobs / CPI | [BLS](https://www.bls.gov/feed/bls_latest.rss) official release | Jin10 flash (has consensus and prior) | Release day | Trial |
| ISM PMI | [ISM](https://www.ismworld.org/supply-management-news-and-reports/reports/ism-pmi-reports/): Manufacturing 1st business day, Services 3rd, 10:00 ET | Trading Economics | Release day | Trial |
| Canada jobs / CPI / GDP | [StatCan Daily](https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom) | Jin10 flash | Release day | Trial |
| S&P forward P/E | [FactSet Earnings Insight](https://insight.factset.com/topic/earnings), published Fridays (open the newest issue) | None | One week | Trial |
| BoC rate-move probability | bankofcanadaodds.com | English reports citing LSEG data | Irregular | Trial |
| Fed rate pricing | No stable source | English reports; Jin10 | — | Missing source |
| TSX forward P/E | No reliable source (currently reposting sites) | — | — | Missing source |
| Oracle 5Y CDS | No stable daily source; English reports quoting Markit | Jin10 flash | Irregular | Missing source |
| PREF split corp NAV | Fund company websites (see notes) | Announcements: [StreetInsider by ticker](https://www.streetinsider.com/freefeed.php?ticker=FFN) | Varies | Missing source |

## Notes and known mistakes

- **Gold**: GLD is an ETF share price, not spot $/oz. Always label which one you use. The 2026-12-04 Position Decision was priced on spot and is scored on spot.
- **PREF NAV** (tested 2026-12-05): Brompton product pages (DGS, LBS, SBC, GDV) and the Middlefield NAV page give daily NAV. Quadravest fund pages give month-end NAV only. The Mulvihill PIC page could not be read.
- **DXY**: opening a quote page directly can return an old cached value (on 12/4 Yahoo showed the 10/9 level and the Investing.com history stopped at 10/26).
- **Not yet independently checked**: SPLV (its timestamp reads 20:00; GLD with the same stamp matched the 16:00 close), TSX:PREF, ORCL and NVDA.
- **Canada yields**: check the observation date. A 12/2 value of the 10Y was reported as 12/4, and a 2Y figure in the 12/3 report did not match BoC Valet.
- **Release coverage**: the 12/4 reports missed ISM Services (US) and Q3 GDP (Canada). Check the release calendar.
- **Oracle CDS**: keep the quote's own date. An 11/24 level was reported as 12/3.
- **TSX P/E**: say whether a figure is forward or trailing.
- **BoC probability**: write the page's update time; it can be older than that day's data.

## News sources (three layers)

1. **Official** (check the official sites directly): [Fed](https://www.federalreserve.gov/feeds/press_all.xml), [SEC](https://www.sec.gov/news/pressreleases.rss), [Bank of Canada](https://www.bankofcanada.ca/content_type/press-releases/feed/), [Finance Canada](https://api.io.canada.ca/io-server/gc/news/en/v2?dept=departmentfinance&sort=publishedDate&orderBy=desc&publishedDate%3E=2021-07-23&pick=50&format=atom&atomtitle=Department%20of%20Finance%20Canada), StatCan Daily.
2. **Media**: Jin10 (Chinese), collected into `code/data/jin10/YYYY-MM-DD.md` in this repo, newest on top, with flashes and articles. File dates and item header times are America/Toronto. Dates written inside the Jin10 text are Beijing time, so go by the header time. English: [CNBC top news](https://www.cnbc.com/id/100003114/device/rss/rss.html), [CNBC economy](https://www.cnbc.com/id/20910258/device/rss/rss.html), [BNN Bloomberg](https://www.bnnbloomberg.ca/arc/outboundfeeds/rss/?outputType=xml) (Canada). MarketWatch is no longer collected.
3. **Backstop**: Claude search, to find the reason for large moves and to catch what the first two layers missed.

## Source language

- Jin10 items from this repo are the only Chinese-language source allowed (approved by Will 2026-12-04). No other Chinese-language source may be used.
- Mark such items "来自金十".
- If a figure is supported only by Jin10 and it would change a conclusion, verify it with an English or official source.

## Status and maintenance

Statuses are Trial, Reliable and Missing source. A source moves from Trial to Reliable after the Source check log shows 3 independent matches. If the log shows the source itself wrong twice, replace it. An agent misreading a source does not count against the source.

Roles follow the pipeline in `Plan/agentDesign.md`:

- **Step 0 (data snapshot)**: reads the Google Sheet only. Do not edit this file.
- **Step 1 (news summaries)**: read, do not edit. List new sources used, and sources that failed or looked wrong. The blind run reads only General rules and Source language.
- **Step 2 (draft)**: report any inconsistency or major gap in the sources.
- **Step 3 (audit)**: record each source check in the audit's 来源核对 table, with a specific URL.
- **Step 4 (final report)**: validate each source item in the audit and write it to the source notes. Do not edit this file.
- **Daily Brief**: the only daily step that edits this file. It adds verified results to the Source check log, adds rows and updates statuses.
- **Weekly report**: may also update this file, and lists the week's source changes.
- **Position Decision**: read only.

Before changing a primary or fallback source, get a dated value from the new source and match it against another independent source. Record the reason in the Source change log. A new primary starts at Trial.

Will's approval is needed to change General rules, Google Sheet, Source language or this section, to change tickers or formulas in the sheet, or to add a paid or login-only source.

## Source check log

| Date | Indicator | Source | Result (match / source wrong / agent misread) | Evidence |
| --- | --- | --- | --- | --- |

## Source change log

| Date | Indicator | Old → new primary | Reason | By |
| --- | --- | --- | --- | --- |
| 2026-12-04 | S&P, Nasdaq, TSX, US 10Y, VIX, USD/CAD, SPLV, PREF, ORCL, NVDA | Various web pages → Google Sheet | Can be read directly; index closes matched English sources (stocks and ETFs still to be checked) | Will |
| 2026-12-04 | DXY | Search for an English closing page → Sheet NYICDX | Formula supplied by Will; 104.95 against 104.94 on an English closing page | Will |
| 2026-12-04 | Gold | Kitco spot → Sheet GLD | Will chose GLD | Will |
