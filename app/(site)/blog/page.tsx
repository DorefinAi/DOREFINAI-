import type { Metadata } from "next";
import { formatDate, getPosts, KIND_LABEL, readingMinutes, type PostKind } from "@/lib/blog";

export const metadata: Metadata = {
  title: { absolute: "AI Automation Blog | Dorefin AI" },
  description:
    "Guides and case studies on AI workflow automation, private RAG, newsroom automation and voice agents from the Dorefin AI team in Jaipur.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: {
    type: "website",
    siteName: "Dorefin AI",
    locale: "en_IN",
    title: "Dorefin AI Blog",
    url: "https://dorefinai.com/blog",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

const FILTERS: { key: PostKind | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "case-study", label: "Case studies" },
  { key: "guide", label: "Guides" },
  { key: "comparison", label: "Comparisons" },
  { key: "india", label: "India" },
];

export default async function BlogIndex({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind } = await searchParams;
  const active = FILTERS.find((f) => f.key === kind)?.key ?? "all";
  const all = await getPosts();
  const posts = active === "all" ? all : all.filter((p) => p.kind === active);

  return (
    <>
      <link rel="stylesheet" href="/site/blog.css" precedence="default" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://dorefinai.com/blog#webpage",
          url: "https://dorefinai.com/blog",
          name: "Dorefin AI Blog",
          description: "Guides and case studies on AI workflow automation, private RAG and newsroom automation.",
          isPartOf: { "@id": "https://dorefinai.com/#website" },
          about: { "@id": "https://dorefinai.com/#org" },
        }) }}
      />
      <section className="page-hero ox-section--dark blog-hero" aria-labelledby="blog-h1">
        <div className="wrap">
          <span className="ox-eyebrow">{"{THE DOREFIN AI BLOG}"}</span>
          <h1 className="ox-heading" id="blog-h1" style={{ marginTop: 14, maxWidth: "18ch" }}>
            AI AUTOMATION, <span>EXPLAINED.</span>
          </h1>
          <p style={{ marginTop: 22, maxWidth: "62ch", fontSize: "clamp(17px,1.8vw,20px)", lineHeight: 1.58, color: "rgba(255,255,255,.82)" }}>
            Practical guides and case studies from the team that builds company brains, newsroom automation and human-approved AI workflows.
          </p>
          <nav className="blog-filters" aria-label="Filter posts">
            {FILTERS.map((f) => (
              <a key={f.key} className="blog-chip" href={f.key === "all" ? "/blog" : `/blog?kind=${f.key}`} aria-current={active === f.key}>
                {f.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="ox-section--light ox-pad" aria-label="Posts">
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="blog-empty">No posts here yet. New articles are published daily, so check back soon or <a href="/contact">talk to us</a> about your workflow.</p>
          ) : (
            <div className="blog-grid">
              {posts.map((p, i) => (
                <a key={p.slug} href={`/blog/${p.slug}`} className={`blog-card${i === 0 && active === "all" ? " blog-card--lead" : ""}`}>
                  {p.image && (
                    <img className="blog-card__img" src={p.image} alt={p.imageAlt ?? ""} width={1200} height={630} loading={i < 2 ? "eager" : "lazy"} />
                  )}
                  <div className="blog-meta">
                    <span className="blog-tag">{KIND_LABEL[p.kind]}</span>
                    <span>{formatDate(p.publishAt)}</span>
                    <span>{readingMinutes(p)} min read</span>
                  </div>
                  {i === 0 && active === "all" ? <h2>{p.title}</h2> : <h3>{p.title}</h3>}
                  <p>{p.description}</p>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
