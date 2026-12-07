# Data Snapshot - 2026-12-07

Sheet read: 2026-12-06 22:08 ET (Google Sheet "Daily Market Tracker For Claude", Sheet1)

Run on Sunday 2026-12-06: NYSE, Nasdaq, TSX and the gold ETF market were closed all day, so no anchor row is expected to be dated the run date. Rows dated 2026-12-04 (Friday) are the latest closes, the same ones as the 2026-12-05 snapshot, and carry no 旧数据 mark because no session happened since. This is a rerun: it replaces the 18:20 ET reading with a newer one from the same day (only USD/CAD and dxy changed).

| name | ticker | price | tradetime | changepct | note |
| --- | --- | --- | --- | --- | --- |
| S&P 500 | INDEXSP:.INX | 7297.07 | 2026-12-04 16:45 | -1.47 | |
| Nasdaq | INDEXNASDAQ:.IXIC | 24186.78 | 2026-12-04 17:15 | -2.37 | |
| S&P/TSX | INDEXTSI:OSPTX | 35458.83 | 2026-12-04 16:20 | -0.04 | |
| VIX | INDEXCBOE:VIX | 21.67 | 2026-12-04 15:15 | 17.39 | |
| US 10Y (TNX) | INDEXCBOE:TNX | 50.22 | 2026-12-04 13:59 | -1.06 | Raw value 50.22; yield 5.022% (value ÷ 10) |
| USD/CAD | CURRENCY:USDCAD | 1.423455 |  | #N/A | No tradetime; read at 2026-12-06 22:08 ET. changepct #N/A (没查到) |
| SPLV | NYSEARCA:SPLV | 78.12 | 2026-12-04 20:00 | 0.45 | |
| PREF | TSE:PREF | 10.38 | 2026-12-04 16:00 | -0.43 | |
| ORCL | NYSE:ORCL | 97.52 | 2026-12-04 16:03 | -9.42 | |
| NVDA | NASDAQ:NVDA | 138.81 | 2026-12-04 16:00 | -7.81 | |
| dxy | NYICDX | 105.04 | 2026-12-06 21:51 | -0.03 | tradetime is dated the run date (Sunday evening), so this looks like a live quote, not the Friday close; the 2026-12-05 snapshot had 104.95 at 2026-12-04 16:59 |
| Gold (GLD ETF, USD/share) | NYSEARCA:GLD | 346.91 | 2026-12-04 20:00 | 1.19 | |

Status: complete
