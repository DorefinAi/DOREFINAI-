import type { Metadata } from "next";
import { getContent } from "@/lib/store";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const { about } = await getContent();

  return (
    <>
      <section className="section page-hero" aria-labelledby="about-title">
        <div className="wrap ox-page-split">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow caption-3">{"{ABOUT DOREFIN AI}"}</p>
            <h1 className="heading-2 m-heading-4" id="about-title">{about.header.heading}</h1>
            <p className="body-3 muted">{about.header.intro}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}>
              <a className="ox-pill ox-pill--white" href="/contact">Work with our engineers</a>
              <a className="ox-pill ox-pill--ghost-dark" href="/products">Explore solutions</a>
            </div>
          </div>

          <aside className="ox-coords-card" aria-label="Jaipur engineering studio telemetry">
            <div className="ox-coords-media">
              <img src="/site/images/hero-studio.jpg" alt="Dorefin AI studio architectural prism" />
            </div>
            <div className="ox-coords-body">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                <span className="ox-eyebrow" style={{ color: "var(--accent)" }}>JAIPUR STUDIO / HQ</span>
                <span className="ox-live-dot" style={{ fontFamily: "var(--font-mono)", fontSize: 11 }}>PILOT SLOTS OPEN</span>
              </div>
              <div className="ox-coords-row">
                <span>LOCAL STUDIO TIME</span>
                <strong data-jaipur-clock>IST (UTC+05:30)</strong>
              </div>
              <div className="ox-coords-row">
                <span>COORDINATES</span>
                <strong>26.9124° N, 75.7873° E</strong>
              </div>
              <div className="ox-coords-row">
                <span>LEGAL ENTITY</span>
                <strong>CIN U62011RJ2026PTC118545</strong>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="team-title">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 className="heading-3 m-heading-4" id="team-title">A small, focused team in Jaipur.</h2>
            <p className="body-3 muted">We ship products when they are ready, tested with the teams who will use them every day.</p>
          </div>
          <div className="proof">
            <article className="card founder reveal" aria-labelledby="founder-name">
              <div className="founder-id">
                <span className="avatar heading-6" aria-hidden="true">AR</span>
                <div>
                  <h3 className="title-1" id="founder-name">Aditya Rathore</h3>
                  <p className="caption-2 muted">Founder, Dorefin AI</p>
                </div>
              </div>
              <p className="body-3 muted">Built SaaS platforms across supply chain, fintech and DeFi, most of them around system integrations.</p>
              <ul className="facts">
                <li><i className="ph ph-seal-check" aria-hidden="true"></i><span className="body-6">Registered as Dorefin AI Technologies Pvt Ltd, CIN U62011RJ2026PTC118545.</span></li>
                <li><i className="ph ph-map-pin" aria-hidden="true"></i><span className="body-6">LIC Towers, Sector 2, Vidhyadhar Nagar, Jaipur 302019.</span></li>
              </ul>
              <a className="text-link button-sm" href="https://www.linkedin.com/in/aditya-rathore-2a0902171" target="_blank" rel="noopener">
                Aditya on LinkedIn <i className="ph ph-arrow-up-right" aria-hidden="true"></i>
              </a>
            </article>

            {/* When a client team gives a real quote, it can go here. Do not invent one. */}
            <article className="card card--dark band pilot reveal" aria-labelledby="pilot-title">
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
          <div className="section-head reveal">
            <h2 className="heading-3 m-heading-4" id="mission-title">{about.mission.heading}</h2>
          </div>
          <div className="proof">
            <article className="card card--dark band reveal">
              <p className="card-label caption-3">Mission</p>
              <p className="heading-6">{about.mission.mission}</p>
            </article>
            <article className="card reveal">
              <p className="card-label caption-3">Vision</p>
              <p className="heading-6">{about.mission.vision}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="story-title">
        <div className="wrap about-story">
          <div className="section-head reveal">
            <h2 className="heading-3 m-heading-4" id="story-title">{about.story.heading}</h2>
          </div>
          <div className="prose reveal">
            {about.story.paragraphs.map((paragraph, index) => (
              <p key={index} className="body-3 muted">{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="wrap">
          <div className="section-head reveal">
            <h2 className="heading-3 m-heading-4" id="values-title">{about.values.heading}</h2>
          </div>
          <ul className="values">
            {about.values.items.map((item, index) => (
              <li key={index} className="reveal">
                <h3 className="title-2">{item.title}</h3>
                <p className="body-6 muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="join-title">
        <div className="wrap">
          <div className="section-head section-head--center reveal">
            <h2 className="heading-3 m-heading-4" id="join-title">{about.join.heading}</h2>
            <p className="body-3 muted">{about.join.body}</p>
            <p style={{ marginTop: "var(--s-300)" }}>
              <a className="btn btn--primary button-md" href="/contact">Book a demo call</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
