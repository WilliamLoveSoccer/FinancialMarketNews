# Jin10 website flash API (flash-api.jin10.com)
Same provider as the MCP, on a different host. Tested by hand on 2026-12-09. Not built into the collector.

This is not an independent backup. It is the data behind the Jin10 website, served by `flash-api.jin10.com`, not by `mcp.jin10.com`. It helps only when the MCP host is the unstable part. If Jin10 itself is down, this goes down too.

## Endpoint
`GET https://flash-api.jin10.com/get_flash_list?max_time=<Beijing time>`

| Parameter | Meaning |
|---|---|
| max_time | Paging cursor, `YYYY-MM-DD HH:MM:SS` in **Beijing time** (UTC+8, no zone in the string). Returns the newest items up to and including this time. Leave it out for the newest page. To go back, pass the `time` of the last item of the previous page. |
| channel, vip | The website sends `channel=-8200&vip=1`. In the tests, every combination (both set, `vip=0`, either left out) returned the same items, so they had no visible effect. Meaning of `channel=-8200` was not worked out. |

A page holds 21 items. There was no page-size parameter in the request, and none was tried.

Paging was walked four pages from the newest. The time boundary is **inclusive**: the first item of each next page is the last item of the previous one, so exactly one item repeats and must be de-duplicated by `id`. Four pages covered about 75 minutes during Beijing trading hours. If more than 21 items ever share one second, stepping by `max_time` could stall; this did not happen in the test and was not tried.

## Response
JSON `{status, message, data: [...]}`, `status` 200 on success, newest first.

Fields per item:
- `id`: string like `20261209112618216800`, unique, use it to de-duplicate.
- `time`: publish time, Beijing time string.
- `important`: 1 for flagged important items. Jin10's own importance mark, which the other backup sources do not have.
- `data.content`: the text. `data.title`, `data.tag` (such as 市场要闻), `data.link`, `data.pic`: set on article-style items.
- `tags`, `remark`, `kinds`, `channel`, `type`, `extras`: classification and display fields.
- One item in the first page carried `vip_level`. Not looked into.

This is the same flash text as the MCP's flashes, so the existing parser logic for headlines in 【】 is likely to carry over. That was not checked item by item.

## Access
- **Two public headers are required, together:** `x-app-id: bVBF4FyRTn5NJF5n` and `x-version: 1.0.0`. Both are constants from the website's own front end. With either one missing, or both, the server returns **HTTP 502 with an empty body**, not a 403, which looks like a failure rather than a block. Only both together returned 200.
- Not needed: cookies, `Referer`, `accept`, and the user-agent (an honest `news-collector/1.0` worked).
- **Do not use the logged-in session.** The browser request carries a cookie with the user's `x-token`. It is not needed and must never be stored or sent. All tests were made without it.
- Without a login the feed returned the same content in every test. Items marked for members (`vip=1`, `vip_level`) may be limited without one. This was not examined, and the collector should not try to get past it.

## Risks
- Unofficial: the API behind their own site, with no promise of stability. The two headers are the kind of check that can change without notice.
- It is the provider's own service used outside the MCP the project has a token for. Check Jin10's terms before relying on it.
- A 502 can mean the headers are missing or the server is down. A collector cannot tell them apart from the status code.
- Tested only from one home network with a few dozen requests. GitHub Actions has not been tried.

## If built
Send the two headers, ask for the newest page, then page back with `max_time` set to the last item's `time`, with a pause between pages as the Jin10 collector does. Drop the repeated boundary item, de-duplicate by `id`, convert `time` from Beijing time to UTC, and save through the existing Jin10 day store, since the items are the same Jin10 items.
