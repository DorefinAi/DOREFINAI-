import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogMotion from "@/components/blog/BlogMotion";
import Cover from "@/components/blog/Cover";
import PostBody, { headings } from "@/components/blog/PostBody";
import { formatDate, getPost, getPosts, KIND_LABEL, readingMinutes, related } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Post not found", robots: { index: false } };
  const url = `https://dorefinai.com/blog/${post.slug}`;
  return {
    title: post.metaTitle ?? post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: [post.keyword, ...post.tags],
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      siteName: "Dorefin AI",
      locale: "en_IN",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.publishAt,
      modifiedTime: post.updatedAt ?? post.publishAt,
      authors: [post.author],
      images: [{ url: post.image ?? "/og-image.png", width: 1200, height: 630, alt: post.imageAlt ?? post.title }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [post.image ?? "/og-image.png"] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const all = await getPosts();
  const more = related(post, all);
  const toc = headings(post.body);
  const url = `https://dorefinai.com/blog/${post.slug}`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        datePublished: post.publishAt,
        dateModified: post.updatedAt ?? post.publishAt,
        author: post.author.startsWith("Dorefin")
          ? { "@type": "Organization", name: post.author, url: "https://dorefinai.com/about" }
          : { "@type": "Person", name: post.author },
        publisher: { "@id": "https://dorefinai.com/#org" },
        image: `https://dorefinai.com${post.image ?? "/og-image.png"}`,
        keywords: post.tags.join(", "),
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://dorefinai.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://dorefinai.com/blog" },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      ...(post.faqs?.length
        ? [{
            "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
          }]
        : []),
    ],
  };

  return (
    <div className="blog-page">
      <BlogMotion />
      <link rel="stylesheet" href="/site/blog.css" precedence="default" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
      <div className="blog-top">
      <div className="blog-wrap">
        <nav className="blog-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span aria-hidden="true">›</span>
          <a href="/blog">Blog</a>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{KIND_LABEL[post.kind]}</span>
        </nav>
        <header className="blog-post-head">
          <p className="blog-meta"><span className="blog-tag">{KIND_LABEL[post.kind]}</span></p>
          <h1 id="post-h1">{post.title}</h1>
          <p className="blog-lede">{post.description}</p>
          <p className="blog-byline">{post.author} · <time dateTime={post.publishAt}>{formatDate(post.publishAt)}</time> · {readingMinutes(post)} min read</p>
        </header>
      </div>
      </div>

      <section className="blog-body">
        <div className="blog-wrap">
          <div className="blog-article">
            {toc.length > 1 && (
              <nav className="blog-toc" aria-label="On this page">
                <b>On this page</b>
                {toc.map((t) => <a key={t.id} href={`#${t.id}`}>{t.text}</a>)}
              </nav>
            )}
            <article>
              {post.image && (
                <Cover className="blog-cover" image={post.image} motion={post.motion} alt={post.imageAlt} sizes="(max-width: 800px) 92vw, 740px" priority />
              )}
              {post.illustrative && (
                <p className="blog-note" style={{ marginBottom: 28 }}>
                  This is an illustrative blueprint, not a description of a specific client engagement.
                </p>
              )}
              <PostBody body={post.body} />

              {post.faqs && post.faqs.length > 0 && (
                <section className="blog-faq" aria-labelledby="faq-h" style={{ marginTop: 56 }}>
                  <h2 id="faq-h" style={{ fontSize: "1.8rem", fontWeight: 600, letterSpacing: "-.02em" }}>Frequently asked questions</h2>
                  {post.faqs.map((f) => (
                    <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>
                  ))}
                </section>
              )}

              <aside className="blog-cta">
                <h2>Want this running in your business?</h2>
                <p>Dorefin AI builds this kind of workflow on your own tools and data, with a human approving every important step. First workflow live in 2–3 weeks.</p>
                <a className="blog-btn" href={`/contact?product=${encodeURIComponent(post.service.label)}`}>
                  Start with us <i className="ph ph-arrow-up-right" aria-hidden="true" />
                </a>
                {" "}
                <a className="blog-btn blog-btn--ghost" href={post.service.href}>{post.service.label}</a>
              </aside>
            </article>
          </div>

          {more.length > 0 && (
            <div style={{ marginTop: 72 }}>
              <h2 className="blog-more-h">Keep reading</h2>
              <div className="blog-grid">
                {more.map((p) => (
                  <a key={p.slug} href={`/blog/${p.slug}`} className="blog-card">
                    {p.image && <Cover className="blog-card__img" image={p.image} motion={p.motion} alt={p.imageAlt} sizes="(max-width: 760px) 92vw, 380px" />}
                    <div className="blog-meta"><span className="blog-tag">{KIND_LABEL[p.kind]}</span><span>{formatDate(p.publishAt)}</span></div>
                    <h3>{p.metaTitle ?? p.title}</h3>
                    <p>{p.description}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
