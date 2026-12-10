# Jin10 Backup Sources
Jin10 is the only news source the system reads ([News collector](../agentDesign.md)), and its MCP endpoint is not stable. This folder holds the candidate sources that can fill in when Jin10 fails. One file per source. These are notes and test results, not collectors; nothing here runs yet.

## What makes a good backup
- Chinese-language real-time flashes, close to Jin10 in style and speed, so the saved files look the same to the later steps.
- Free to read and needs no login or key, so the collector needs no new secret.
- Items carry an id and a publish time, so they can be de-duplicated and saved by day like the Jin10 items.
- Can be asked for a time window, so a gap in Jin10 can be filled after the fact.

## Sources
| Source | Status | File |
|---|---|---|
| Gelonghui (格隆汇) live feed | Tested by hand, works without login. Not tested from GitHub Actions. Not built. | [Gelonghui](Gelonghui.md) |
| Tonghuashun (同花顺) flash news | Tested by hand. Blocks the default curl and Python user-agents (403), works with an honest custom one. Not tested from GitHub Actions. Not built. | [Tonghuashun](Tonghuashun.md) |
| Jin10 website flash API | Same provider as the MCP, different host (`flash-api.jin10.com`). Works with two public headers and no login. Not tested from GitHub Actions. Not built. | [Jin10 Web API](Jin10-Web-API.md) |

## Rules for adding a source
- Record what was tested, on which date, and from where. A source that works on a home network may not work from GitHub Actions.
- Say plainly what is unofficial or unguaranteed. Most of these are web-app APIs that can change without notice.
- Do not store cookies, tokens or personal session values in this folder.
