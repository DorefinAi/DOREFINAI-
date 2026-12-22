import type { Metadata } from "next";
import { formatDate, getPosts, KIND_LABEL, readingMinutes, searchPosts, TOPIC_LABEL, topicOf, type PostKind } from "@/lib/blog";
import BlogMotion from "@/components/blog/BlogMotion";
import Cover from "@/components/blog/Cover";

const PAGE_SIZE = 12;
type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const KINDS: { key: PostKind | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "case-study", label: "Case studies" },
  { key: "guide", label: "Guides" },
  { key: "comparison", label: "Comparisons" },
  { key: "india", label: "India" },
];

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = Boolean(one(sp.q) || one(sp.topic));
  return {
    title: { absolute: "AI Automation Blog | Dorefin AI" },
    description:
      "Practical guides from the Dorefin AI team in Jaipur on grounded AI assistants, data pipelines, DPDP readiness and automation with human approval.",
    alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
    robots: filtered ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: "Dorefin AI",
      locale: "en_IN",
      title: "Dorefin AI Blog",
      url: "https://dorefinai.com/blog",
      images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    },
  };
}

export default async function BlogIndex({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 80);
  const kind = KINDS.find((k) => k.key === one(sp.kind))?.key ?? "all";
  const all = await getPosts();
  const kinds = KINDS.filter((k) => k.key === "all" || k.key === kind || all.some((p) => p.kind === k.key)); // no empty tabs
  const topics = Object.keys(TOPIC_LABEL).filter((t) => all.some((p) => topicOf(p) === t));
  const topic = topics.includes(one(sp.topic)) ? one(sp.topic) : "";

  let posts = all;
  if (kind !== "all") posts = posts.filter((p) => p.kind === kind);
  if (topic) posts = posts.filter((p) => topicOf(p) === topic);
  if (q) posts = searchPosts(posts, q);

  const pages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const page = Math.min(pages, Math.max(1, parseInt(one(sp.page), 10) || 1));
  const shown = posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const lead = page === 1 && !q && !topic && kind === "all"; // the newest post leads the unfiltered list

  const href = (over: Record<string, string>) => {
    const u = new URLSearchParams();
    const cur: Record<string, string> = { kind: kind === "all" ? "" : kind, topic, q, page: "" };
    for (const [k, v] of Object.entries({ ...cur, ...over })) if (v) u.set(k, v);
    const qs = u.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": "https://dorefinai.com/blog#webpage", url: "https://dorefinai.com/blog", name: "Dorefin AI Blog", isPartOf: { "@id": "https://dorefinai.com/#website" }, about: { "@id": "https://dorefinai.com/#org" } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://dorefinai.com/" },
        { "@type": "ListItem", position: 2, name: "Blog", item: "https://dorefinai.com/blog" },
      ] },
    ],
  };

  return (
    <div className="blog-page">
      <BlogMotion />
      <link rel="stylesheet" href="/site/blog.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="blog-top">
      <div className="blog-wrap">
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Blog</span>
        </nav>

        <header className="blog-intro">
          <h1>Blog</h1>
          <p>How we would build grounded assistants, data pipelines and approval workflows, step by step.</p>
          <form className="blog-search" role="search" action="/blog" method="get">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m20 20-3.6-3.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            <label htmlFor="blog-q" className="blog-sr">Search the blog</label>
            <input id="blog-q" name="q" type="search" placeholder="Search here..." defaultValue={q} maxLength={80} autoComplete="off" />
            <button type="submit">Search</button>
          </form>
        </header>

        <div className="blog-bar">
          <nav className="blog-tabs" aria-label="Post type">
            {kinds.map((k) => (
              <a key={k.key} href={href({ kind: k.key === "all" ? "" : k.key, page: "" })} aria-current={kind === k.key ? "page" : undefined}>{k.label}</a>
            ))}
          </nav>
          {topics.length > 1 && (
            <details className="blog-filter">
              <summary>
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                {topic ? TOPIC_LABEL[topic] : "Filter"}
              </summary>
              <nav aria-label="Topic">
                <a href={href({ topic: "", page: "" })} aria-current={topic === "" ? "page" : undefined}>All topics</a>
                {topics.map((t) => (
                  <a key={t} href={href({ topic: t, page: "" })} aria-current={topic === t ? "page" : undefined}>
                    {TOPIC_LABEL[t]} <span>{all.filter((p) => topicOf(p) === t && (kind === "all" || p.kind === kind)).length}</span>
                  </a>
                ))}
              </nav>
            </details>
          )}
        </div>
      </div>
      </div>
      <div className="blog-wrap blog-list">
        <p className="blog-count" aria-live="polite">
          {q ? `${posts.length} result${posts.length === 1 ? "" : "s"} for "${q}"` : `${posts.length} post${posts.length === 1 ? "" : "s"}`}
          {(q || topic || kind !== "all") && <a href="/blog"> · Clear filters</a>}
        </p>

        {shown.length === 0 ? (
          <div className="blog-empty">
            <p>No posts match that yet. New articles go live every day.</p>
            <a href="/blog">Show all posts</a>
          </div>
        ) : (
          <div className="blog-grid">
            {shown.map((p, i) => (
              <a key={p.slug} href={`/blog/${p.slug}`} className={`blog-card${lead && i === 0 ? " blog-card--lead" : ""}`}>
                {p.image && (
                  <Cover className="blog-card__img" image={p.image} motion={p.motion} alt={p.imageAlt} sizes={lead && i === 0 ? "(max-width: 900px) 92vw, 680px" : "(max-width: 760px) 92vw, 380px"} priority={i === 0 && page === 1} />
                )}
                <div className="blog-meta">
                  <span className="blog-tag">{KIND_LABEL[p.kind]}</span>
                  <span>{formatDate(p.publishAt)}</span>
                  <span>{readingMinutes(p)} min read</span>
                </div>
                <h2>{p.metaTitle ?? p.title}</h2>
                <p>{p.description}</p>
              </a>
            ))}
          </div>
        )}

        {pages > 1 && (
          <nav className="blog-pager" aria-label="Pages">
            {page > 1 && <a href={href({ page: String(page - 1) })} rel="prev">← Newer</a>}
            <span>Page {page} of {pages}</span>
            {page < pages && <a href={href({ page: String(page + 1) })} rel="next">Older →</a>}
          </nav>
        )}
      </div>
    </div>
  );
}
