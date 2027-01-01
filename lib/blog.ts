import "server-only";
import { promises as fs } from "fs";
import path from "path";

// Posts are JSON files in content/blog/. A post is public only once its publishAt time has passed,
// so a batch can be written ahead of time and goes out one per day without a deploy.

/** Graphics inside a post, drawn by components/blog/Visual.tsx. Every fact in them must also be in the post. */
export type VisualBlock = { type: "visual"; caption: string } & (
  | { style: "nodes"; center: string; top: string[]; bottom: string[] }
  | { style: "windows"; items: { title: string; text: string; button?: string; dark?: boolean }[] }
  | { style: "chat"; title: string; sub?: string; items: { q: string; a: string }[] }
  | { style: "glossary"; kicker: string; term: string; text: string; cards: { label: string; text: string; hot?: boolean }[]; notes: { label: string; text: string }[] }
  | { style: "layers"; title: string; items: { label: string; text: string }[] }
);

export type Block =
  | VisualBlock
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; title: string; text: string }
  | { type: "stats"; items: { label: string; value: string }[] }
  | { type: "quote"; text: string; cite?: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type PostKind = "case-study" | "guide" | "comparison" | "india";

export type Post = {
  slug: string;
  title: string;
  /** Shorter <title> text (aim for 45 characters or less); falls back to title */
  metaTitle?: string;
  description: string;
  /** <title> text, when it should differ from metaTitle (which blog cards also show) */
  searchTitle?: string;
  /** Search result description, when it should differ from the one shown on the page; falls back to description */
  metaDescription?: string;
  /** Cover image path under /public, e.g. /blog/<slug>.png (1200x630). Made by tools/make-blog-covers.py */
  image?: string;
  imageAlt?: string;
  /** true when /blog/<slug>.webm (a 3-second loop of the cover) exists */
  motion?: boolean;
  kind: PostKind;
  publishAt: string; // ISO date or date-time; hidden until then
  updatedAt?: string;
  author: string;
  keyword: string;
  tags: string[];
  /** true when the post describes an example, not a real client engagement */
  illustrative?: boolean;
  service: { href: string; label: string };
  body: Block[];
  faqs?: { question: string; answer: string }[];
};

export const KIND_LABEL: Record<PostKind, string> = {
  "case-study": "Case study",
  guide: "Guide",
  comparison: "Comparison",
  india: "India",
};

const DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "blog");
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function valid(p: unknown): p is Post {
  const x = p as Post;
  return (
    !!x &&
    typeof x.slug === "string" && SLUG.test(x.slug) &&
    typeof x.title === "string" && typeof x.description === "string" &&
    typeof x.publishAt === "string" && !Number.isNaN(Date.parse(x.publishAt)) &&
    Array.isArray(x.body) && x.body.length > 0 &&
    !!x.service && typeof x.service.href === "string"
  );
}

async function readAll(): Promise<Post[]> {
  let files: string[] = [];
  try {
    files = (await fs.readdir(DIR)).filter((f) => f.endsWith(".json"));
  } catch {
    return [];
  }
  const posts: Post[] = [];
  for (const f of files) {
    try {
      const data = JSON.parse(await fs.readFile(path.join(DIR, f), "utf8"));
      if (valid(data) && data.slug === f.replace(/\.json$/, "")) posts.push(data);
      else console.error(`[blog] skipped invalid post file: ${f}`);
    } catch (error) {
      console.error(`[blog] could not read ${f}:`, error);
    }
  }
  return posts;
}

/** Published posts, newest first. */
// For previewing scheduled posts locally: BLOG_NOW=2026-12-30 npm run dev. Ignored in production builds.
const previewNow = () => (process.env.NODE_ENV !== "production" && process.env.BLOG_NOW ? new Date(process.env.BLOG_NOW) : new Date());

export async function getPosts(now = previewNow()): Promise<Post[]> {
  return (await readAll())
    .filter((p) => Date.parse(p.publishAt) <= now.getTime())
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt));
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!SLUG.test(slug)) return null;
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export function readingMinutes(post: Post): number {
  const text = post.body
    .map((b) =>
      b.type === "visual" ? ""
      : "text" in b ? b.text
      : "items" in b ? b.items.map((i) => (typeof i === "string" ? i : i.value)).join(" ")
      : "rows" in b ? [...b.headers, ...b.rows.flat()].join(" ")
      : "",
    )
    .join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function related(post: Post, all: Post[], n = 3): Post[] {
  const score = (p: Post) =>
    (p.service.href === post.service.href ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length;
  return all
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a) || Date.parse(b.publishAt) - Date.parse(a.publishAt))
    .slice(0, n);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

/** Topic tabs on the blog index: one per service page. The slug is the service path without the slash. */
export const TOPIC_LABEL: Record<string, string> = {
  "company-brain": "Company brain",
  "ai-workflow-automation": "AI workflows",
  "newsroom-automation": "Newsroom",
  "social-media-automation": "Social",
  "voice-ai-agents": "Voice agents",
  "private-ai": "Private AI",
};

export const topicOf = (p: Post) => p.service.href.replace(/^\//, "");

/** Case-insensitive match on title, description, keyword and tags. Every word must match. */
export function searchPosts(posts: Post[], q: string): Post[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8);
  if (words.length === 0) return posts;
  return posts.filter((p) => {
    const hay = [p.title, p.metaTitle ?? "", p.description, p.keyword, ...p.tags].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
