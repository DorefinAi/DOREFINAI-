import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";

// Rendered per request, so a post appears in the sitemap the moment its publishAt time passes (no rebuild needed).
export const dynamic = "force-dynamic";

const BASE = "https://dorefinai.com";
type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

// lastModified is per page: bump a date only when that page's content really changes.
const pages: { path: string; priority: number; freq: Freq; modified: string }[] = [
  { path: "/", priority: 1, freq: "weekly", modified: "2026-12-22" },
  { path: "/company-brain", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/ai-workflow-automation", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/newsroom-automation", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/social-media-automation", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/voice-ai-agents", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/private-ai", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/case-studies/regional-news-network", priority: 0.9, freq: "monthly", modified: "2026-12-22" },
  { path: "/blog", priority: 0.8, freq: "daily", modified: "2026-12-22" },
  { path: "/products", priority: 0.8, freq: "monthly", modified: "2026-12-22" },
  { path: "/how-it-works", priority: 0.8, freq: "monthly", modified: "2026-12-17" },
  { path: "/about", priority: 0.7, freq: "monthly", modified: "2026-12-17" },
  { path: "/contact", priority: 0.7, freq: "yearly", modified: "2026-12-17" },
  { path: "/privacy", priority: 0.3, freq: "yearly", modified: "2026-12-17" },
  { path: "/terms", priority: 0.3, freq: "yearly", modified: "2026-12-17" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  const postEntries: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? p.publishAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const pageEntries: MetadataRoute.Sitemap = pages.map((p) => ({
    url: p.path === "/" ? `${BASE}/` : `${BASE}${p.path}`,
    // the blog index changes whenever a post goes live
    lastModified: p.path === "/blog" && posts[0] ? new Date(Math.max(...posts.map((x) => Date.parse(x.updatedAt ?? x.publishAt)))) : new Date(`${p.modified}T00:00:00.000Z`),
    changeFrequency: p.freq,
    priority: p.priority,
  }));
  return [...pageEntries, ...postEntries];
}
