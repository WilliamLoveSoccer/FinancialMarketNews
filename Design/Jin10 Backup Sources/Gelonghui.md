# Gelonghui (格隆汇) live feed
Candidate backup for Jin10 flashes. Tested by hand on 2026-12-08. Not built into the collector.

## Endpoint
`GET https://www.gelonghui.com/api/live/search/v2`

| Parameter | Meaning |
|---|---|
| startTimestamp | Window start, Unix seconds |
| endTimestamp | Window end, Unix seconds. The browser uses the next boundary minus one second, so the end looks inclusive. |
| page | Page number, from 1 |
| count | Items per page. The site uses 15. `count=100` returned all 58 items of a one-hour window in one page; larger values were not tried. |

Example, 2026-12-08 00:00 to 00:59:59 UTC:
`https://www.gelonghui.com/api/live/search/v2?startTimestamp=1796688000&endTimestamp=1796691599&page=1&count=15`

## Response
JSON with `statusCode`, `message`, `totalCount` (items in the whole window, not the page) and `result` (the page, newest first).

Fields that matter per item:
- `id`: unique number, use it to de-duplicate.
- `createTime`: publish time, Unix seconds.
- `title`: headline inside 【】, may be empty. `content`: the text. `glhContentPre`: a source prefix like "格隆汇12月8日｜" that is not part of the text.
- `level`: importance flag (0 or 1 seen). `channels`: for example `AStock`, `chineseMainland`. `stocks`: related tickers with market and code.

Compared with Jin10: the headline is already split out in `title`, where Jin10 flashes keep it in the text.

## Access
- No login, cookie or custom header was needed. A bare GET with no headers returned the same body as the full browser request. The response set no cookie and had no sign of a CDN, bot filter or rate-limit headers (only `Server: nginx`).
- The browser's `cookie` and `central` values are a random trace id made by the front end. The server does not check them.

## Risks
- Unofficial: this is the API behind their own web page. It can add a signature or token, or change fields, with no notice. A 403 or an odd body is the likely sign.
- Only tested from one home network, with a handful of requests. Rate limiting by IP would show no header. Datacenter addresses such as GitHub Actions may be treated differently, so test there before relying on it.
- Check their terms of use for automated reading before using it long term.

## If built
Page through the window with a pause between pages as the Jin10 collector does, de-duplicate by `id`, and save through the same day store as `code/data/gelonghui/`, with `createTime` as the time.
