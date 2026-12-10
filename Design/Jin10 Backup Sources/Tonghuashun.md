# Tonghuashun (同花顺) flash news
Candidate backup for Jin10 flashes. Tested by hand on 2026-12-09. Not built into the collector.

## Endpoint
`GET https://news.10jqka.com.cn/app/flash/flashnews/v1/list?seq=<cursor>&tagId=<tag>`

| Parameter | Meaning |
|---|---|
| seq | Paging cursor. Returns the 20 newest items with `seq` strictly below this value. **`seq=0` returns the newest page.** To go back in time, pass the `seq` of the last item of the previous page. A value above the newest existing `seq` returns an empty list, so do not start from a big number. |
| tagId | Category. Required, and a request without `seq` or `tagId` gets HTTP 400. `21101` is the full feed. `21103` (A股) returned items, `21102` and `21111` (异动) returned none at the time of testing, and `1`, `5`, `21109` returned none. Use `21101`. |

The page size is fixed at 20. `pageSize`, `count`, `limit` and `size` were tried and changed nothing. There is no time-window parameter: to fill a gap, page back from `seq=0` until `createTime` passes the start of the gap.

Paging was walked four pages from `seq=0`. Items came newest first, with no gap or overlap between pages. At 03:27 UTC (midday in Beijing) four pages covered about 3.7 hours.

## Response
JSON `{status_code, status_msg, data: {list}}`. `status_code` 0 means success.

Fields that matter per item:
- `id` and `seq`: both unique, `seq` is also the cursor. Use `seq` to de-duplicate.
- `createTime`: publish time, Unix seconds. `updateTime`: last edit.
- `title`: the headline. `summary`: the body text, often similar to the title. There is no separate full-text field in this list.
- `tags`: for example 异动, A股. `fields`: related sectors. `stocks`: related tickers.
- `url`, `appUrl`, `shareUrl`: article links. `readAmount`, `shareAmount`: counts.

Compared with Jin10: items are shorter, with a title and a one-line summary, and there is no important-news flag. It reads as a news ticker, not as the full Jin10 flash text.

## Access
- **Guarded by a user-agent blocklist.** The default `curl` and `python-requests` user-agents get HTTP 403 with "Nginx forbidden." An empty user-agent, `node` and a custom name like `news-collector/1.0` all returned 200. The collector should send an honest name, not a browser string.
- The `sw8` header the browser sends is a tracing id. The request works without it. `Referer`, cookies and `accept` are not needed.
- Responses come through a cache (`X-Cache: MISS`, `Age: 0` on the tests), so repeated identical requests may be served from cache for a short time.

## Risks
- Only the user-agent filter was found, and they can tighten it. A 403 on a normal user-agent is the sign.
- Tested only from one home network with a few dozen requests. A block by IP would be silent until it happens. GitHub Actions has not been tried, so test there first.
- Unofficial: this is the API behind their web page, with no promise of stability.
- Check their terms of use for automated reading.

## If built
Send `seq=0`, then page back using the last `seq`, with a pause between pages as the Jin10 collector does. Stop at the first saved item or when `createTime` is older than the look-back. De-duplicate by `seq`, save through the same day store as `code/data/tonghuashun/`, and map `title` and `summary` to the title and body.
