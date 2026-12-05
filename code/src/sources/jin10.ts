import { setTimeout as sleep } from "node:timers/promises";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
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

export async function connectJin10(url: string, token: string, requestGapMs: number) {
  const client = new Client({ name: "news-collector", version: "1.0.0" });
  const transport = new StreamableHTTPClientTransport(new URL(url), {
    requestInit: { headers: { Authorization: `Bearer ${token}` } },
  });
  await client.connect(transport);

  const fetchPage: FetchPage = async (tool, cursor) => {
    const result = await client.callTool({ name: tool, arguments: cursor ? { cursor } : {} });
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
