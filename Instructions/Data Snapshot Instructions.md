# Data Snapshot — Instructions

Step 0 of `Plan/agentDesign.md`. An agent runs this at 10pm ET on trading day D: read the Google Sheet and save what it shows. No news and no analysis.

Output: `Drafts/Data/Data Snapshot - [D].md`

## Steps

1. Read the Google Sheet section of `Instructions/Data Sources and News Sources Instructions.md` and follow it, including how to find the sheet's link.
2. Read every row of Sheet1 through the Google Sheets connector. Never edit the sheet.
3. If no row has a tradetime on D and the cells read normally, the markets were closed: write nothing and stop.
4. Write one table with a row for every sheet row: name, ticker, price, tradetime, changepct, note.

## Rules

- Copy values exactly as the sheet shows them. Do not round, calculate or fill in.
- The sheet is the only source. Do not look up a missing or doubtful value elsewhere.
- In the note column, mark: a tradetime that is not D (旧数据), #N/A or an empty cell (没查到), and an intraday value if you run before the close (盘中).
- INDEXCBOE:TNX: copy the raw value and give the yield (value ÷ 10) in the note.
- USD/CAD has no tradetime: note the time you read it.
- Above the table, write the time you read the sheet (ET). Never write the sheet's link into the file.
- If the file already exists, replace it only with a newer reading for the same D.
- Last line: `Status: complete`, or `Status: incomplete - <reason>` if the sheet or any row could not be read.
