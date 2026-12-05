import path from "node:path";
import { DayStore } from "./store.ts";
import { collectNew, connectJin10, type ListTool } from "./sources/jin10.ts";
import { FEEDS, fetchFeed } from "./sources/marketwatch.ts";

const root = process.env.NEWS_OUTPUT_DIR || process.cwd();
const num = (name: string, fallback: number) => Number(process.env[name]) || fallback;

/** One failing source must not stop the others, but the run should still show as failed. */
async function task(name: string, run: () => Promise<void>) {
  try {
    await run();
  } catch (err) {
    process.exitCode = 1;
    console.error(`::error::${name}: ${err instanceof Error ? err.message : err}`);
  }
}

async function jin10() {
  const token = process.env.JIN10_MCP_TOKEN;
  if (!token) throw new Error("JIN10_MCP_TOKEN is not set");
  const url = process.env.JIN10_MCP_URL || "https://mcp.jin10.com/mcp";
  const store = new DayStore(path.join(root, "data", "jin10"), "金十数据");
  const cutoff = new Date(Date.now() - num("LOOKBACK_HOURS", 12) * 3_600_000);
  const connection = await connectJin10(url, token, num("JIN10_REQUEST_DELAY_MS", 3000));
  try {
    const streams: [ListTool, number][] = [
      ["list_flash", num("JIN10_FLASH_MAX_PAGES", 20)],
      ["list_news", num("JIN10_NEWS_MAX_PAGES", 3)],
    ];
    for (const [tool, maxPages] of streams) {
      await task(`jin10 ${tool}`, async () => {
        const result = await collectNew(connection.fetchPage, tool, store, { maxPages, cutoff });
        const added = await store.add(result.items);
        console.log(`jin10 ${tool}: +${added} (${result.pages} page(s))`);
        if (result.truncated) {
          console.log(`::warning::jin10 ${tool} hit the ${maxPages}-page cap; older items may be missing`);
        }
      });
    }
  } finally {
    await connection.close();
  }
}

async function marketWatch() {
  const store = new DayStore(path.join(root, "data", "marketWatch"), "MarketWatch");
  for (const url of FEEDS) {
    await task(`marketWatch ${url}`, async () => {
      const added = await store.add(await fetchFeed(url));
      console.log(`marketWatch: +${added} from ${url}`);
    });
  }
}

await task("jin10", jin10);
await task("marketWatch", marketWatch);
