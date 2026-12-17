import "server-only";
import { promises as fs } from "fs";
import path from "path";

// Posts are JSON files in content/blog/. A post is public only once its publishAt time has passed,
// so a batch can be written ahead of time and goes out one per day without a deploy.

export type Block =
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
  /** Cover image path under /public, e.g. /blog/<slug>.png (1200x630). Made by tools/make-blog-covers.py */
  image?: string;
  imageAlt?: string;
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
      "text" in b ? b.text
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
