import type { Metadata } from "next";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  title: { absolute: "About Dorefin AI | Jaipur AI Automation Studio" },
  description:
    "Dorefin AI is a Jaipur-based engineering team building custom AI workflows, company brains and newsroom automation, with human approval built in.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    siteName: "Dorefin AI",
    locale: "en_IN",
    title: "About Dorefin AI | Jaipur AI Automation Studio",
    url: "https://dorefinai.com/about",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function AboutPage() {
  const { about } = await getContent();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "@id": "https://dorefinai.com/about#webpage",
          url: "https://dorefinai.com/about",
          name: "About Dorefin AI",
          description: "A Jaipur-based engineering team building custom AI workflows, company brains and newsroom automation.",
          isPartOf: { "@id": "https://dorefinai.com/#website" },
          about: { "@id": "https://dorefinai.com/#org" },
        }) }}
      />
      <section className="ox-about-hero" aria-labelledby="about-title">
        <div className="ox-about-hero-bg" aria-hidden="true">
          <img src="/site/images/impact-monolith.jpg" alt="" />
        </div>
        <div className="wrap">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow caption-3">{"{ABOUT DOREFIN AI}"}</p>
            <h1 className="heading-2 m-heading-4" id="about-title">{about.header.heading}</h1>
            <p className="body-3 muted" style={{ maxWidth: 620, marginTop: 22 }}>{about.header.intro}</p>
          </div>
        </div>
      </section>

      <section className="ox-manifesto" aria-label="Engineering manifesto">
        <div className="wrap">
          <span className="ox-eyebrow" style={{ color: "var(--ink-light-muted)", marginBottom: 20 }}>{"{WHAT WE EXIST TO DO}"}</span>
          <p className="ox-manifesto-text" data-word-reveal>
            WE SOLVE DIFFICULT TECHNICAL PROBLEMS THAT OFF-THE-SHELF SOFTWARE LEAVES BEHIND.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="heading-3 m-heading-4" id="team-title">A small, focused team in Jaipur.</h2>
            <p className="body-3 muted">We ship production systems tested directly with the teams who depend on them every day.</p>
          </div>
          <div className="proof">
            <article className="card founder" aria-labelledby="founder-name">
              <div className="founder-id">
                <span className="avatar heading-6" aria-hidden="true">AR</span>
                <div>
                  <h3 className="title-1" id="founder-name">Aditya Rathore</h3>
                  <p className="caption-2 muted">Founder, Dorefin AI</p>
                </div>
              </div>
              <p className="body-3 muted">Built SaaS platforms across supply chain, fintech and DeFi, most of them around complex system integrations.</p>
              <ul className="facts">
                <li><i className="ph ph-seal-check" aria-hidden="true"></i><span className="body-6">Registered as Dorefin AI Pvt Ltd, Jaipur, Rajasthan, India.</span></li>
              </ul>
              <a className="text-link button-sm" href="https://www.linkedin.com/in/aditya-rathore-2a0902171" target="_blank" rel="noopener">
                Aditya on LinkedIn <i className="ph ph-arrow-up-right" aria-hidden="true"></i>
              </a>
            </article>

            <article className="card card--dark band pilot" aria-labelledby="pilot-title">
              <p className="card-label caption-3">Custom Problem Solving</p>
              <h3 className="heading-5" id="pilot-title">Bring us a difficult technical requirement.</h3>
              <p className="body-3 muted">We partner with teams facing operational bottlenecks, messy integrations, or custom AI builds that off-the-shelf tools cannot handle.</p>
              <ul className="gain-list">
                <li><i className="ph ph-check-circle" aria-hidden="true"></i><span className="body-5">Work directly with the founder and engineers, no account managers</span></li>
                <li><i className="ph ph-check-circle" aria-hidden="true"></i><span className="body-5">Integrates cleanly with the ERPs, APIs, and databases you already run</span></li>
                <li><i className="ph ph-check-circle" aria-hidden="true"></i><span className="body-5">Full IP ownership and deterministic human-in-the-loop controls</span></li>
              </ul>
              <a className="btn btn--primary button-md pilot-cta" href="/contact">Discuss your problem</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="mission-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="heading-3 m-heading-4" id="mission-title">{about.mission.heading}</h2>
          </div>
          <div className="proof">
            <article className="card card--dark band">
              <p className="card-label caption-3">Mission</p>
              <p className="heading-6">{about.mission.mission}</p>
            </article>
            <article className="card">
              <p className="card-label caption-3">Vision</p>
              <p className="heading-6">{about.mission.vision}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="story-title">
        <div className="wrap about-story">
          <div className="section-head">
            <h2 className="heading-3 m-heading-4" id="story-title">{about.story.heading}</h2>
          </div>
          <div className="prose">
            {about.story.paragraphs.map((paragraph, index) => (
              <p key={index} className="body-3 muted">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head">
            <h2 className="heading-3 m-heading-4" id="values-title">{about.values.heading}</h2>
          </div>
          <ul className="values">
            {about.values.items.map((item, index) => (
              <li key={index}>
                <h3 className="title-2">{item.title}</h3>
                <p className="body-6 muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="join-title">
        <div className="wrap">
          <div className="section-head section-head--center">
            <h2 className="heading-3 m-heading-4" id="join-title">{about.join.heading}</h2>
            <p className="body-3 muted">{about.join.body}</p>
            <p style={{ marginTop: "var(--s-300)" }}>
              <a className="btn btn--primary button-md" href="/contact">Start a technical conversation</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
