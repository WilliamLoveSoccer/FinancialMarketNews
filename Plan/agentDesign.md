# Market Analysis System Design
The goal of the system is to generate reliable daily market reports and daily position decision report, and is to have ability to improve itself reliably and consistantly.

## Daily Market Report
The Daily Market Report System architeture is divided based on markets. The agent should focus on US market, Canada Market and Gold market. For each market, the workflow is designed as follows:

- Step 1 [Run at 11pm]: The agent runs at late evening and should be responsible for summarizing today's finanical market news.
    - The agent should run twice independtly and generate two reports.
        - The first time the agent should follow the data source instruction
            - The agent should follow the data source doc to retrieve numbers from reliable sources.
            - The agent should follow the data source doc to browse corresponding market news, screen, group and validate news.
        - The second time the agent should do a blind news discovery。
    - The agent should generate two daily finanical data and market news reports.
    

- Step 2 [Run at 1 am]: The agent is responsible for taking the news reports, do the analysis and generate a draft report.
    - The agent should read and validate contents in two news reports in case of inconsistency or errors.
    - The agent should focus on anaylysis and doesn't need to search the news or retrieve numbers again unless inconsistency or major gaps are found in two news summary reports.

- Step 3 [Run at 3am]: The agent is responsible for auditing the draft report from step 2. 
    - The agent should generate an auditing report.
    - The report should mention whats good, whats bad, and how to improve. 
    - The report should be specific. 
        - Bad suggestion: The data is not the latest data, and the agent should find another source.
        - Good suggestion: The data is not the latest, and the agent should find the latest data from URL ABC.

- Step 4 [Run at 4 am]: The agent is responsible for writting the final version of market analysis report.
    - The agent should carefully read the draft report and the auditing report.
    - For the items mentioned in the auditing report, the agent should validate them instead of trusting them unconditionally.
    - The agent should update data sources instruction if the data source related item in auditing report is true.

## Daily Position Decision Report [Run at 10am]
After the daily market reports are generated for each market, the agent should take those reports to generate a daily position decision report.

## Weekly Review Report
The agent should do a system review weekly. The weekly reports should have two parts: retrospective and prospective.
- It should read daily feedback reports, daily market reports, 
- The retrospective should contain three parts: whats good, whats bad, how to improve
    - For improvement suggestions, they need approval from user before being implemented.
- The prospective should address the market prospective for next week.

## Folder Structure Design
- Position Decision
    - Position Decision - [Date].md
- Market Reports
    - US
        - US Market Report - [Date].md
    - Canada
        - Canada Market Report - [Date].md
    - Gold
        - Gold Market Report - [Date].md
- Weekly Reports
- Drafts
    - US
        - [Date]
            - US Market Data and News Summary - [Date] - 1.md
            - US Market Data and News Summary - [Date] - 2.md
            - US Market Report - [Date] - Draft.md
            - US Market Report Audit - [Date].md
    - Canada
        - [Date]
            - Canada Market Data and News Summary - [Date] - 1.md
            - Canada Market Data and News Summary - [Date] - 2.md
            - Canada Market Report - [Date] - Draft.md
            - Canada Market Report Audit - [Date].md
    - Gold
        - [Date]
            - Gold Market Data and News Summary - [Date] - 1.md
            - Gold Market Data and News Summary - [Date] - 2.md
            - Gold Market Report - [Date] - Draft.md
            - Gold Market Report Audit - [Date].md
- Instructions
    - Position Decision Instruction
    - Market Reports Instruction
    - Weekly Reports Instruction
    - Data Sources and News Sources Instrction
