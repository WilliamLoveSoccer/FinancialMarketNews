# Setup Test (v2, round 3)

Date/time (America/Toronto): 2026-12-05 14:46:46 EST

## Repository

- Repo access: already cloned in this session; add_repo was not needed.
- Local HEAD before pull: 3fe239c, committed 2026-12-05 14:45:36 EST (19:45:36 UTC). The clone was in detached HEAD state; the local main branch ref was older, at e480684.
- Action: git checkout main, then git pull --rebase origin main (fast-forward of local main, e480684 to 3fe239c).
- Local HEAD after pull: 3fe239c, committed 2026-12-05 14:45:36 EST. Same commit as before the pull, so no newer commit had arrived on origin/main.

## Environment

- Environment variable MARKET_SHEET_URL set: no (not set)
- Untracked .env created at the repo root with the MARKET_SHEET_URL line; git check-ignore confirms it is ignored (.gitignore line 1).

## Google Sheet read (Sheet1, read only)

Result: success (Google Sheets connector, spreadsheet ID taken from .env). 1 header row, 12 data rows.

| # | name | tradetime |
|---|------|-----------|
| 1 | S&P 500 | 2026-12-04 16:45 |
| 2 | Nasdaq | 2026-12-04 17:15 |
| 3 | S&P/TSX | 2026-12-04 16:20 |
| 4 | VIX | 2026-12-04 15:15 |
| 5 | US 10Y (TNX) | 2026-12-04 13:59 |
| 6 | USD/CAD | (empty) |
| 7 | SPLV | 2026-12-04 20:00 |
| 8 | PREF | 2026-12-04 16:00 |
| 9 | ORCL | 2026-12-04 16:03 |
| 10 | NVDA | 2026-12-04 16:00 |
| 11 | dxy | 2026-12-04 16:59 |
| 12 | Gold (GLD ETF, USD/share) | 2026-12-04 20:00 |

Data notes:

- USD/CAD has a price but an empty tradetime, and its changepct is #N/A. Its freshness cannot be verified from the sheet.
- The sheet does not state a time zone for tradetime.

Status: complete
