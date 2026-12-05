import { XMLParser } from "fast-xml-parser";
import type { NewsItem } from "../store.ts";

/** Add more feed URLs here; duplicates across feeds are removed automatically. */
export const FEEDS = ["https://feeds.content.dowjones.io/public/rss/mw_topstories"];

const parser = new XMLParser({
  ignoreAttributes: false,
  parseTagValue: false,
  htmlEntities: true,
  isArray: (name) => name === "item",
});

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");

export function parseFeed(xml: string): NewsItem[] {
  const doc = parser.parse(xml);
  if (!doc?.rss?.channel) throw new Error("response is not an RSS feed");
  const raw: Record<string, unknown>[] = doc.rss.channel.item ?? [];
  const items: NewsItem[] = [];
  for (const r of raw) {
    const guid = r.guid as string | { "#text"?: string } | undefined;
    // Drop the ?mod=... tracking suffix.
    const url = str(r.link).split("?")[0];
    const key = str(typeof guid === "object" ? guid["#text"] : guid) || url;
    const time = new Date(str(r.pubDate));
    if (!key || Number.isNaN(time.getTime())) continue;
    items.push({
      key,
      time,
      title: str(r.title),
      body: str(r.description),
      url: url || undefined,
      author: str(r["dc:creator"]),
    });
  }
  if (raw.length > 0 && items.length === 0) throw new Error("no RSS item could be parsed");
  return items;
}

export async function fetchFeed(url: string): Promise<NewsItem[]> {
  const res = await fetch(url, {
    headers: { "User-Agent": "news-collector/1.0 (personal RSS reader)", Accept: "application/rss+xml, application/xml" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} from ${url}`);
  return parseFeed(await res.text());
}
