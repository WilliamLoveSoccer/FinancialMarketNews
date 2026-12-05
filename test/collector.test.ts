import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { test } from "node:test";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { DayStore } from "../src/store.ts";
import { collectNew, throttle, toItem, type FetchPage } from "../src/sources/jin10.ts";
import { parseFeed } from "../src/sources/marketwatch.ts";

const flash = (time: string, content: string) => ({
  time,
  content,
  url: `https://flash.jin10.com/detail/${time.replace(/\D/g, "")}`,
});
const A = flash("2026-12-05T13:30:00+08:00", "【测试标题】金十数据12月5日讯，正文。");
const B = flash("2026-12-05T13:00:00+08:00", "第一行<br/>第二行 <!-- /item --> x < y");
const C = flash("2026-12-05T12:59:00+08:00", "前一天（多伦多时间）");
const cutoff = new Date("2026-01-01T00:00:00Z");
const tmp = () => mkdtemp(path.join(tmpdir(), "news-"));

test("splits by Toronto day, sorts newest first, de-duplicates across runs", async () => {
  const dir = await tmp();
  const items = [C, B, A].map((r) => toItem("list_flash", r)!);
  assert.equal(await new DayStore(dir, "x").add(items), 3);
  assert.deepEqual((await readdir(dir)).sort(), ["2026-12-04.md", "2026-12-05.md"]);
  const before = await readFile(path.join(dir, "2026-12-05.md"), "utf8");
  assert.ok(before.indexOf("测试标题") < before.indexOf("第二行"));
  assert.equal(before.match(/<!-- \/item -->/g)!.length, 2);
  assert.equal(await new DayStore(dir, "x").add(items), 0);
  assert.equal(await readFile(path.join(dir, "2026-12-05.md"), "utf8"), before);
});

test("pagination stops at saved items, never saves a half batch, reports the cap", async () => {
  const dir = await tmp();
  await new DayStore(dir, "x").add([toItem("list_flash", C)!]);
  const pages: FetchPage = async (_t, cursor) =>
    cursor ? { items: [C], has_more: true, next_cursor: "3" } : { items: [A, B], has_more: true, next_cursor: "2" };
  const r = await collectNew(pages, "list_flash", new DayStore(dir, "x"), { maxPages: 10, cutoff });
  assert.deepEqual([r.items.length, r.pages, r.truncated], [2, 2, false]);

  const capped = await collectNew(pages, "list_flash", new DayStore(dir, "x"), { maxPages: 1, cutoff });
  assert.equal(capped.truncated, true);

  const failing: FetchPage = async (t, cursor) => {
    if (cursor) throw new Error("quota");
    return pages(t, cursor);
  };
  await assert.rejects(collectNew(failing, "list_flash", new DayStore(dir, "x"), { maxPages: 10, cutoff }), /quota/);
});

test("spaces out consecutive requests, including after a failure", async () => {
  const starts: number[] = [];
  const slow = throttle(async () => {
    starts.push(Date.now());
    if (starts.length === 2) throw new Error("limit");
    return { items: [] };
  }, 100);
  await slow("list_flash");
  await assert.rejects(slow("list_flash"), /limit/);
  await slow("list_news");
  assert.ok(starts[1] - starts[0] >= 95 && starts[2] - starts[1] >= 95);
});

const XML = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:media="http://search.yahoo.com/mrss/"><channel><title>MarketWatch.com - Top Stories</title>
<item><guid isPermaLink="false">WP-MKTW-0000000001</guid><title>Stocks &amp; bonds: what&#x2019;s next &#8212; a test</title>
<description><![CDATA[Summary text]]></description><link>https://www.marketwatch.com/story/test?mod=mw_rss_topstories</link>
<pubDate>Fri, 04 Dec 2026 18:35:00 GMT</pubDate><dc:creator>Jane Doe</dc:creator><media:content url="https://example.com/a.jpg" medium="image"/></item>
</channel></rss>`;

test("parses the MarketWatch RSS shape", () => {
  const [item] = parseFeed(XML);
  assert.equal(item.title, "Stocks & bonds: what’s next — a test");
  assert.equal(item.key, "WP-MKTW-0000000001");
  assert.equal(item.url, "https://www.marketwatch.com/story/test");
  assert.equal(item.author, "Jane Doe");
  assert.throws(() => parseFeed("<html>blocked</html>"), /not an RSS/);
});

test("end to end: real script against a local mock MCP server", async () => {
  const seenAuth: string[] = [];
  const http = createServer(async (req, res) => {
    seenAuth.push(req.headers.authorization ?? "");
    if (req.method !== "POST") return void res.writeHead(405).end();
    const mcp = new McpServer({ name: "mock", version: "1" });
    const reply = (items: unknown[]) => ({
      content: [{ type: "text" as const, text: JSON.stringify({ status: 200, message: "", data: { items, has_more: false } }) }],
    });
    mcp.registerTool("list_flash", { inputSchema: { cursor: z.string().optional() } }, async () => reply([A, B]));
    mcp.registerTool("list_news", { inputSchema: { cursor: z.string().optional() } }, async () =>
      reply([{ id: "1", title: "文章标题", introduction: "导语", time: A.time, url: "https://xnews.jin10.com/details/1" }]),
    );
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    await mcp.connect(transport);
    await transport.handleRequest(req, res);
  });
  await new Promise<void>((ok) => http.listen(0, "127.0.0.1", ok));
  const dir = await tmp();
  // RSS is replaced by a stub so the test needs no internet.
  const stub = `data:text/javascript,const f=globalThis.fetch;globalThis.fetch=(u,o)=>String(u).includes("dowjones")?Promise.resolve(new Response(${encodeURIComponent(JSON.stringify(XML))})):f(u,o)`;
  try {
    const { stdout } = await promisify(execFile)(process.execPath, ["--import", "tsx", "--import", stub, "src/index.ts"], {
      env: {
        ...process.env,
        NEWS_OUTPUT_DIR: dir,
        JIN10_MCP_TOKEN: "test-token",
        JIN10_REQUEST_DELAY_MS: "50",
        JIN10_MCP_URL: `http://127.0.0.1:${(http.address() as { port: number }).port}/mcp`,
      },
    });
    assert.match(stdout, /list_flash: \+2/);
    assert.match(stdout, /list_news: \+1/);
    assert.match(stdout, /marketWatch: \+1/);
    assert.ok(seenAuth.every((a) => a === "Bearer test-token"));
    console.log(await readFile(path.join(dir, "data", "jin10", "2026-12-05.md"), "utf8"));
    console.log(await readFile(path.join(dir, "data", "marketWatch", "2026-12-04.md"), "utf8"));
  } finally {
    http.closeAllConnections();
    http.close();
  }
});
