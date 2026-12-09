import path from "node:path";
import { DayStore } from "./store.ts";
import { collectNew, connectJin10, type ListTool } from "./sources/jin10.ts";

const root = process.env.NEWS_OUTPUT_DIR || process.cwd();
const num = (name: string, fallback: number) => Number(process.env[name]) || fallback;

/** Short description of one error: name, message, and any useful system/HTTP fields (code, errno, syscall, ...). */
function describe(err: unknown): string {
  if (!(err instanceof Error)) return String(err);
  const e = err as Error & Record<string, unknown>;
  const fields = ["code", "errno", "syscall", "hostname", "address", "port", "status"]
    .filter((k) => e[k] !== undefined)
    .map((k) => `${k}=${String(e[k])}`);
  return `${e.name}: ${e.message}${fields.length ? ` [${fields.join(" ")}]` : ""}`;
}

/**
 * Node's fetch throws a bare "fetch failed" and hides the real reason (DNS, TLS, timeout, reset...)
 * in `cause`, so walk the whole cause chain.
 */
function formatError(err: unknown): string {
  const lines: string[] = [];
  const seen = new Set<unknown>();
  for (let cur = err, depth = 0; cur !== undefined && !seen.has(cur); depth++) {
    seen.add(cur);
    lines.push(`${depth === 0 ? "" : "  caused by: "}${describe(cur)}`);
    cur = cur instanceof Error ? cur.cause : undefined;
    if (cur instanceof AggregateError) {
      for (const sub of cur.errors) lines.push(`    - ${describe(sub)}`);
    }
  }
  return lines.join("\n");
}

/** One failing step must not stop the others, but the run should still show as failed. */
async function task(name: string, run: () => Promise<void>) {
  try {
    await run();
  } catch (err) {
    process.exitCode = 1;
    // Multi-line workflow command: newlines must be %0A-encoded to stay inside the annotation.
    console.error(`::error::${name}: ${formatError(err).replaceAll("\n", "%0A")}`);
    // Plain, readable copy plus stack trace in the log body.
    console.error(`${name} failed:\n${formatError(err)}`);
    if (err instanceof Error && err.stack) console.error(err.stack);
  }
}

async function jin10() {
  const token = process.env.JIN10_MCP_TOKEN;
  if (!token) throw new Error("JIN10_MCP_TOKEN is not set");
  const url = process.env.JIN10_MCP_URL || "https://mcp.jin10.com/mcp";
  const store = new DayStore(path.join(root, "data", "jin10"), "金十数据");
  const cutoff = new Date(Date.now() - num("LOOKBACK_HOURS", 12) * 3_600_000);
  console.log(`jin10: connecting to ${url}`);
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

await task("jin10", jin10);
