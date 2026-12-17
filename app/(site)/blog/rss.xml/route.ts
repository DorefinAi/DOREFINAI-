import { getPosts } from "@/lib/blog";

export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);

export async function GET() {
  const posts = (await getPosts()).slice(0, 50);
  const items = posts
    .map(
      (p) => `<item><title>${esc(p.title)}</title><link>https://dorefinai.com/blog/${p.slug}</link><guid>https://dorefinai.com/blog/${p.slug}</guid><pubDate>${new Date(p.publishAt).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Dorefin AI Blog</title><link>https://dorefinai.com/blog</link><description>AI automation guides and case studies from Dorefin AI.</description><language>en-IN</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=900" } });
}
