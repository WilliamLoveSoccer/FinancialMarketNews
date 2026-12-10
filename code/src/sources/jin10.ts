import { setTimeout as sleep } from "node:timers/promises";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import {
  StreamableHTTPClientTransport,
  StreamableHTTPError,
} from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import type { DayStore, NewsItem } from "../store.ts";

interface RawItem {
  id?: string;
  title?: string;
  content?: string;
  introduction?: string;
  time: string;
  url?: string;
}

export interface Page {
  items: RawItem[];
  has_more?: boolean;
  next_cursor?: string;
}

export type ListTool = "list_flash" | "list_news";
export type FetchPage = (tool: ListTool, cursor?: string) => Promise<Page>;

/** Keeps at least `gapMs` between the end of one request and the start of the next. */
export function throttle(fetchPage: FetchPage, gapMs: number): FetchPage {
  let readyAt = 0;
  return async (tool, cursor) => {
    const wait = readyAt - Date.now();
    if (wait > 0) await sleep(wait);
    try {
      return await fetchPage(tool, cursor);
    } finally {
      readyAt = Date.now() + gapMs;
    }
  };
}

const TRANSIENT_CODES = new Set([
  "ETIMEDOUT",
  "ECONNRESET",
  "ECONNREFUSED",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "EAI_AGAIN",
  "EPIPE",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT",
  "UND_ERR_SOCKET",
]);

/** True for failures worth another try: network errors, timeouts, HTTP 429 and 5xx. Never for a bad token or a bad response. */
export function isTransient(err: unknown, seen = new Set<unknown>()): boolean {
  if (!(err instanceof Error) || seen.has(err)) return false;
  seen.add(err);
  if (err instanceof StreamableHTTPError) {
    return typeof err.code === "number" && (err.code === 429 || err.code >= 500);
  }
  const e = err as Error & { code?: unknown; errors?: unknown[] };
  if (typeof e.code === "string" && TRANSIENT_CODES.has(e.code)) return true;
  if (err instanceof TypeError && err.message === "fetch failed") return true;
  return isTransient(e.cause, seen) || (e.errors ?? []).some((sub) => isTransient(sub, seen));
}

/**
 * Retries `run` when it fails with a transient error, waiting baseMs, then 3x, then 9x... between tries.
 * Only for read-only calls: a retried call may have reached the server the first time.
 */
export async function withRetry<T>(
  run: () => Promise<T>,
  label: string,
  options: { attempts?: number; baseMs?: number } = {},
): Promise<T> {
  const { attempts = 4, baseMs = 5_000 } = options;
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (err) {
      if (attempt >= attempts || !isTransient(err)) throw err;
      const delay = baseMs * 3 ** (attempt - 1);
      const reason = err instanceof Error ? err.message : String(err);
      console.warn(`${label}: attempt ${attempt}/${attempts} failed (${reason}); retrying in ${delay / 1000}s`);
      await sleep(delay);
    }
  }
}

export async function connectJin10(url: string, token: string, requestGapMs: number) {
  // A failed handshake leaves the client unusable, so each try builds a fresh one.
  const client = await withRetry(async () => {
    const c = new Client({ name: "news-collector", version: "1.0.0" });
    const transport = new StreamableHTTPClientTransport(new URL(url), {
      requestInit: { headers: { Authorization: `Bearer ${token}` } },
    });
    await c.connect(transport);
    return c;
  }, "jin10 connect");

  const fetchPage: FetchPage = async (tool, cursor) => {
    const result = await withRetry(
      () => client.callTool({ name: tool, arguments: cursor ? { cursor } : {} }),
      `jin10 ${tool}`,
    );
    const text = (result.content as { type: string; text?: string }[] | undefined)?.find(
      (c) => c.type === "text",
    )?.text;
    if (result.isError) throw new Error(`${tool} failed: ${text ?? "unknown error"}`);
    const payload = (result.structuredContent ?? JSON.parse(text ?? "null")) as {
      status?: number;
      message?: string;
      data?: Page;
    } | null;
    if (!Array.isArray(payload?.data?.items)) {
      throw new Error(`${tool}: unexpected response (status ${payload?.status}: ${payload?.message})`);
    }
    return payload.data;
  };

  return { fetchPage: throttle(fetchPage, requestGapMs), close: () => client.close() };
}

export function toItem(tool: ListTool, raw: RawItem): NewsItem | null {
  const time = new Date(raw.time);
  const key = raw.url || raw.id;
  if (!key || Number.isNaN(time.getTime())) return null;

  if (tool === "list_news") {
    return { key, time, tag: "文章", title: raw.title ?? "", body: raw.introduction, url: raw.url };
  }
  // Flash items usually have no title field; the headline, if any, is inside 【】 at the start.
  let title = raw.title ?? "";
  let body = (raw.content ?? "").trim();
  const headline = body.match(/^【([^】]+)】/);
  if (headline) {
    title ||= headline[1];
    body = body.slice(headline[0].length).trim();
  }
  return { key, time, tag: "快讯", title, body, url: raw.url };
}

/**
 * Walks pages from newest to oldest until it reaches something already saved,
 * passes the look-back window, or hits the page cap.
 * Any page error throws, so a half-fetched batch is never saved (that would leave a permanent gap).
 */
export async function collectNew(
  fetchPage: FetchPage,
  tool: ListTool,
  store: DayStore,
  options: { maxPages: number; cutoff: Date },
): Promise<{ items: NewsItem[]; pages: number; truncated: boolean }> {
  const items: NewsItem[] = [];
  let cursor: string | undefined;

  for (let page = 1; page <= options.maxPages; page++) {
    const data = await fetchPage(tool, cursor);
    const batch = data.items.map((r) => toItem(tool, r)).filter((i): i is NewsItem => i !== null);
    if (data.items.length > 0 && batch.length === 0) {
      throw new Error(`${tool}: no item could be parsed; the response format may have changed`);
    }
    let reachedSaved = false;
    for (const item of batch) {
      if (await store.has(item)) reachedSaved = true;
      else items.push(item);
    }
    const oldest = batch.at(-1)?.time;
    if (reachedSaved || !oldest || oldest < options.cutoff || !data.has_more || !data.next_cursor) {
      return { items, pages: page, truncated: false };
    }
    cursor = data.next_cursor;
  }
  return { items, pages: options.maxPages, truncated: true };
}
