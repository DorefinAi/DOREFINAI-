import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { getPosts } from "@/lib/blog";

// Daily job. Posts go live on their own at publishAt (lib/blog.ts filters by time), so this does not
// publish anything. It finds posts that became public in the last 25 hours and tells IndexNow
// search engines (Bing, Yandex and others) about the new URLs. Google reads the sitemap instead.
// Call it with: POST /api/cron/publish   Authorization: Bearer $CRON_SECRET
export const dynamic = "force-dynamic";

const HOST = "dorefinai.com";
const WINDOW_MS = 25 * 60 * 60 * 1000;

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET ?? "";
  if (secret.length < 16) return false;
  const given = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(secret);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  if (!process.env.CRON_SECRET || process.env.CRON_SECRET.length < 16) {
    return NextResponse.json({ error: "CRON_SECRET is not set (16+ characters)." }, { status: 503 });
  }
  if (!authorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = Date.now();
  const all = await getPosts(new Date(now));
  const fresh = all.filter((p) => now - Date.parse(p.publishAt) <= WINDOW_MS);
  const urls = fresh.map((p) => `https://${HOST}/blog/${p.slug}`);

  let indexnow: { status: string; code?: number } = { status: "skipped: INDEXNOW_KEY not set" };
  const key = process.env.INDEXNOW_KEY;
  if (key && urls.length > 0) {
    try {
      const res = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/indexnow.txt`, urlList: [...urls, `https://${HOST}/blog`] }),
      });
      indexnow = { status: res.ok ? "submitted" : "rejected", code: res.status };
    } catch (error) {
      console.error("[cron] IndexNow request failed:", error);
      indexnow = { status: "failed" };
    }
  } else if (key) {
    indexnow = { status: "nothing new today" };
  }

  console.log(`[cron] published today: ${fresh.length}, live total: ${all.length}, indexnow: ${indexnow.status}`);
  return NextResponse.json({ ok: true, livePosts: all.length, newToday: fresh.map((p) => p.slug), indexnow });
}
