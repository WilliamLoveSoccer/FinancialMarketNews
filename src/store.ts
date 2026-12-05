import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface NewsItem {
  /** Unique id used for de-duplication (URL or guid). */
  key: string;
  time: Date;
  title: string;
  body?: string;
  url?: string;
  tag?: string;
  author?: string;
}

export const TIME_ZONE = process.env.NEWS_TIME_ZONE || "America/Toronto";

const formatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

export function localParts(date: Date): { day: string; clock: string } {
  const p = Object.fromEntries(formatter.formatToParts(date).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, clock: `${p.hour}:${p.minute}:${p.second}` };
}

/** Strip HTML from source text so it can never break the Markdown or the item markers. */
export function clean(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .replace(/</g, "&lt;")
    .replace(/\r/g, "")
    .trim();
}

interface Block {
  time: number;
  text: string;
}

const BLOCK = /<!-- item t=(\d+) k=(\S+) -->\n[\s\S]*?<!-- \/item -->/g;

function render(item: NewsItem): string {
  const tag = item.tag ? `[${item.tag}] ` : "";
  const title = clean(item.title).replace(/\s+/g, " ");
  const lines = [`### ${localParts(item.time).clock} ${tag}${title}`.trimEnd()];
  if (item.body) lines.push("", clean(item.body).replace(/\n+/g, "\n\n"));
  const meta: string[] = [];
  if (item.author) meta.push(clean(item.author));
  if (item.url) meta.push(`[原文链接](<${item.url.replace(/[<>\s]/g, encodeURIComponent)}>)`);
  if (meta.length) lines.push("", meta.join(" · "));
  return `<!-- item t=${item.time.getTime()} k=${encodeURIComponent(item.key)} -->\n${lines.join("\n")}\n<!-- /item -->`;
}

/** One Markdown file per source per local day. The files themselves are the de-dup database. */
export class DayStore {
  private cache = new Map<string, Map<string, Block>>();

  constructor(
    private readonly dir: string,
    private readonly label: string,
  ) {}

  private file(day: string): string {
    return path.join(this.dir, `${day}.md`);
  }

  private async load(day: string): Promise<Map<string, Block>> {
    let blocks = this.cache.get(day);
    if (blocks) return blocks;
    let content = "";
    try {
      content = await readFile(this.file(day), "utf8");
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    }
    blocks = new Map();
    for (const m of content.matchAll(BLOCK)) {
      blocks.set(decodeURIComponent(m[2]), { time: Number(m[1]), text: m[0] });
    }
    this.cache.set(day, blocks);
    return blocks;
  }

  async has(item: NewsItem): Promise<boolean> {
    return (await this.load(localParts(item.time).day)).has(item.key);
  }

  /** Adds unseen items and rewrites only the files that changed. Returns the number added. */
  async add(items: NewsItem[]): Promise<number> {
    const changed = new Set<string>();
    let added = 0;
    for (const item of items) {
      const { day } = localParts(item.time);
      const blocks = await this.load(day);
      if (blocks.has(item.key)) continue;
      blocks.set(item.key, { time: item.time.getTime(), text: render(item) });
      changed.add(day);
      added++;
    }
    await mkdir(this.dir, { recursive: true });
    for (const day of changed) {
      const sorted = [...(await this.load(day)).values()].sort((a, b) => b.time - a.time);
      const header = `# ${this.label} — ${day}\n\n共 ${sorted.length} 条 · 时区 ${TIME_ZONE} · 最新在上`;
      await writeFile(this.file(day), `${header}\n\n${sorted.map((b) => b.text).join("\n\n")}\n`, "utf8");
    }
    return added;
  }
}
