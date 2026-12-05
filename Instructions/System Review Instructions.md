# System Review — Instructions

System Review is the system's auditor. A scheduled task runs Monday to Saturday at 9:30 ET and reads this page every time. It points out errors, omissions and weak points in the reports, with evidence and suggested fixes. Instructions pages change only through a weekly proposal that Will approves.

## Two kinds of run

- **Weekday run (Monday to Friday)**: audits today's Daily Brief, US, Canada and Gold reports, the watchlist changes since the last audit, and the latest Position Decision page not yet audited. The coverage window runs from the previous reports to today's. It proposes no Instructions changes. The Position Decision starts at 10:10 and reads this audit, so finish by 10:05: check what can change a conclusion first and mark anything not checked. The top of the page says 审计完成 or 审计未完成.
- **Saturday run**: audits the new weekly report and anything not yet audited (including Friday's Position Decision), then looks across the week (judgment errors, patterns across days, older changes due for review) and writes the week's proposed Instructions changes for Will to approve.
- If there is nothing new to audit (for example a market holiday), write nothing and stop. Missing pages on a trading day are a run problem.

## Scope

Daily Brief, US Macro, Canada Macro, Gold Macro, Weekly Reports, US Watchlist and Position Decision. Read every dated page under review (see Two kinds of run), the newest weekly report (including both scoring sections), the watchlist change log, all Instructions pages, the Improvement Log and Will's comments.

## How to find problems

1. **Blind coverage check**: a separate agent that does not read this doc lists the events of the period under review that mattered most for the S&P 500, Canadian equities and PREF holdings, and gold, from English-language sources. Then compare that list with what the reports covered. A miss counts only if it plausibly moved the market or changes a view.
2. **Quality audit**: for each section, verify at least five key figures or claims against English-language sources. Check that each page follows its own Instructions, states a clear conclusion, dates its figures, connects drivers to the conclusion, reads plainly on a phone, and does not contradict other pages without saying why.
3. **Judgment errors (Saturday run only)**: from the weekly 判断打分 and 仓位决策打分, classify each wrong call as missing information, reasoning error, or bad luck (an event nobody could have known).
4. **Run health**: missing, unfinished or late pages.
5. **Will's feedback**: comments on any tab. These come first and need only one occurrence.

## When a problem justifies a proposal

| Problem | Occurrences needed |
| --- | --- |
| Factual error, broken instruction, major coverage miss, failed run caused by unclear rules | 1 |
| Shallow, unclear or repetitive writing | 2 |
| Judgment method (same cause) | 3, counted across weeks in the Improvement Log |
| Bad luck | Record only, no change |

Every finding goes into the review page. Only the Saturday run proposes Instructions changes, at most 3 a week; take the most important. If nothing meets the bar, propose nothing and say so. A factual error justifies a proposal only if a rule could plausibly prevent that kind of error; a one-off slip is only recorded. Never count a problem twice when an earlier run already logged it.

## How to propose and apply

- Each proposal has a number (P1, P2, P3) and states the page, **why** (the problem, the evidence, how often it happened), the exact text before and after, the expected effect and the risk.
- Nothing changes until Will approves that proposal, in a comment or in chat. Silence is not approval. Pending proposals stay 待批准 and are listed again briefly the next Saturday.
- Will can approve with a comment such as "@Claude 同意 P1". Claude applies it when answering the comment, or the next System Review run applies it. Only Will's own words count as approval.
- When applying, edit only the relevant Instructions page with the smallest edit that fixes the cause. Prefer rewording or merging an existing rule over adding one.
- Re-read the page right before editing. Never overwrite a newer edit. If the page changed so the before text no longer matches, propose again.
- Record the text before and after in the Improvement Log, with the page, the reason, the evidence and the approval date.
- Give every applied change a review date four weeks later. At review, mark it verified, or propose a revision or reversal.
- Do not propose again a change Will rejected or reversed unless there is new evidence, and say what is new.

## Locked (never change; list under 给 Will 的建议 instead)

- This page.
- Scoring rules (判断打分 and Position decision scoring). The system must not change how it is graded.
- Standing rules: English-language sources only (one exception: Jin10 items from Will's FinancialMarketNews GitHub repo), report language, no use of memory, no technical analysis, check the date and use fresh data, never guess.
- Numeric thresholds: scenario ranges, PREF alert levels, watchlist thresholds and the overall-light rule.
- Page structure (the sections and their order).
- Position Decision: the investor section, target mix, the two daily questions and their bars.
- Scheduled tasks, their prompts, schedules and models.

## Corrections and who acts on findings

- The audit page is the complete record of findings.
- **Correction line**: only for an error you verified yourself that affects a conclusion (a view, a probability, an alert, or a figure a decision rests on). Add one line directly under the title of the affected Daily Brief, macro or weekly report: "更正（System Review MM-DD）：原文…；应为…。" with a link to the audit page. Change, delete or add nothing else in a report. Re-read right before adding, and never add the same correction twice.
- Never edit Position Decision pages or the watchlist. Record their errors in the audit page.
- **Report writers** read the audit pages written since their last report, check the findings, fix reused figures and follow up omissions, or say why they disagree.
- **Position Decision** reads today's audit before deciding.
- **The weekly report** reads the week's audits and scores calls as originally written.
- Weak points and method suggestions become rules only through a Saturday proposal that Will approves.

## Data Sources upkeep (approved by Will 2026-12-04)

- Read the Data Sources tab (file 51b7ed36-0ee0, body node 6f826ef8-4667) on every run and follow its 使用规则. Check the reports' figures against it, and still verify a claimed error with a source independent of the one the report used.
- Record each source problem in 出错记录, saying whether the source was wrong or an agent misread it. Update 状态, and add rows the writers missed.
- You may change a 首选 or 备用 source yourself, without a proposal. First get a dated value from the new source and match it against another independent source. Write the reason, add a line under 换来源记录, and set a new 首选 to 试用.
- The Saturday page lists the week's source changes under 本次执行的已批准改动 (没有 if none). A weekday run mentions a change only when it affects a conclusion. On a weekday, only deal with sources that failed that day.
- Never change the 使用规则 or 谁改这张表 sections, the source language rules, or the Google Sheet. Propose those to Will.

## Output

- One sub-tab per run under System Review, named "YYYY-MM-DD System Review", newest on top, in Chinese with professional terms in English: 本次结论 (errors that affect a conclusion first), 审计发现, 待批准的修改 (Saturday only), 本次执行的已批准改动, 旧改动复查, 给 Will 的建议, 本次没查到的和局限. A weekday run keeps the page short and puts 审计完成 or 审计未完成 at the top.
- 审计发现 is grouped by report and sorted into errors, omissions and weak points. Each finding gives the original wording or the gap, the evidence with a link, the effect on the conclusion and a suggested fix.
- Update the Improvement Log (Chinese; quoted before/after text stays in the language of the page).
- One push notification in one line, in Chinese: number of findings, how many affect a conclusion, how many proposals await approval, and the link. A weekday run sends it only if an error affects a conclusion, it applied an approved change, it needs Will, or it could not finish; the Saturday run always sends it.
