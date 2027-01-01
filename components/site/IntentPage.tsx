import Inline from "@/components/blog/Inline";
import { SERVICE_GUIDES } from "@/lib/service-guides";

export type FlowDiagramKey = "brain" | "agents" | "news" | "digital";

export interface IntentFaqItem {
  question: string;
  answer: string;
}

export interface IntentStep {
  lead: string;
  text: string;
}

export interface IntentHighlight {
  label: string;
  value: string;
}

export interface IntentPageProps {
  slug: string;
  h1: string;
  plainAnswer: string;
  ctaProduct: string;
  flowKey: FlowDiagramKey;
  flowTitle: string;
  flowHook: string;
  flowDesc: string;
  flowSteps: IntentStep[];
  flowOutcome: string;
  secondaryFlow?: {
    flowKey: FlowDiagramKey;
    title: string;
    hook: string;
    desc: string;
    steps: IntentStep[];
    outcome: string;
  };
  highlights: IntentHighlight[];
  faqs: IntentFaqItem[];
  serviceType: string;
  serviceName: string;
}

const ALL_INTENT_LINKS = [
  { href: "/company-brain", label: "Company Brain", sub: "Private RAG knowledge base" },
  { href: "/ai-workflow-automation", label: "AI Workflow Automation", sub: "Multi-agent pipelines" },
  { href: "/newsroom-automation", label: "Newsroom Automation", sub: "Broadcast, OTT & digital" },
  { href: "/social-media-automation", label: "Social Media Automation", sub: "Digital desk & sentiment" },
  { href: "/voice-ai-agents", label: "Voice AI Agents", sub: "Inbound & callback calls" },
  { href: "/private-ai", label: "Private AI", sub: "On-premise & VPC LLMs" },
  { href: "/case-studies/regional-news-network", label: "Newsroom Case Study", sub: "Regional news network, in production" },
];

export default function IntentPage(props: IntentPageProps) {
  const {
    slug,
    h1,
    plainAnswer,
    ctaProduct,
    flowKey,
    flowTitle,
    flowHook,
    flowDesc,
    flowSteps,
    flowOutcome,
    secondaryFlow,
    highlights,
    serviceType,
    serviceName,
  } = props;

  const guide = SERVICE_GUIDES[slug];
  const faqs = guide ? [...props.faqs, ...guide.faqs] : props.faqs;

  const pageUrl = `https://dorefinai.com${slug}`;
  const siblingLinks = ALL_INTENT_LINKS.filter((item) => item.href !== slug);

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: serviceName,
        serviceType,
        url: pageUrl,
        description: plainAnswer,
        provider: { "@id": "https://dorefinai.com/#org" },
        areaServed: ["IN", "Worldwide"],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      {/* 1. Dark Hero with single explicit H1 + 40-60 word plain answer */}
      <section className="page-hero ox-section--dark" aria-labelledby="intent-h1">
        <div className="wrap">
          <h1 className="ox-heading" id="intent-h1" style={{ marginTop: 14, maxWidth: "16ch" }}>
            {h1}
          </h1>
          <p
            style={{
              marginTop: 24,
              maxWidth: "68ch",
              fontSize: "clamp(17px, 1.8vw, 21px)",
              lineHeight: 1.58,
              color: "rgba(255, 255, 255, 0.86)",
            }}
          >
            {plainAnswer}
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a className="ox-pill ox-pill--white" href={`/contact?product=${encodeURIComponent(ctaProduct)}`}>
              Start with us <i className="ph ph-arrow-up-right" aria-hidden="true" />
            </a>
            <a className="ox-pill ox-pill--ghost-dark" href="#workflow-diagram">
              See the workflow
            </a>
          </div>
        </div>
      </section>

      {/* 2. Key Facts Strip (Light) */}
      <section className="ox-section--light ox-pad" style={{ paddingBlock: "48px" }} aria-label="Service overview facts">
        <div className="wrap">
          <dl className="ox-facts" style={{ marginTop: 0 }}>
            {highlights.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. Interactive Flow Diagram(s) (Dark) */}
      <section className="ox-section--dark ox-pad" id="workflow-diagram" aria-labelledby="flow-section-h">
        <div className="wrap">
          <div className="ox-head ox-head--split">
            <div>
              <h2 className="ox-heading" id="flow-section-h" style={{ marginTop: 14 }}>
                WATCH THE WORK <span>MOVE.</span>
              </h2>
            </div>
            <p className="ox-head-note">
              Click any numbered step below to inspect that stage, or press play to trace data and human approvals end to end.
            </p>
          </div>

          <div style={{ display: "grid", gap: 28 }}>
            <article className="ox-flow-panel is-active">
              <div>
                <h3>{flowTitle}</h3>
                <p className="ox-flow-hook">{flowHook}</p>
                <p className="ox-flow-desc">{flowDesc}</p>
                <ol className="ox-flow-steps" data-for={flowKey}>
                  {flowSteps.map((s) => (
                    <li key={s.lead}>
                      <span>
                        <b>{s.lead}</b> {s.text}
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="ox-flow-outcome">
                  <b>Result:</b> {flowOutcome}
                </p>
              </div>
              <div className="ox-diagram" data-flow={flowKey} />
            </article>

            {secondaryFlow && (
              <article className="ox-flow-panel is-active">
                <div>
                  <h3>{secondaryFlow.title}</h3>
                  <p className="ox-flow-hook">{secondaryFlow.hook}</p>
                  <p className="ox-flow-desc">{secondaryFlow.desc}</p>
                  <ol className="ox-flow-steps" data-for={secondaryFlow.flowKey}>
                    {secondaryFlow.steps.map((s) => (
                      <li key={s.lead}>
                        <span>
                          <b>{s.lead}</b> {s.text}
                        </span>
                      </li>
                    ))}
                  </ol>
                  <p className="ox-flow-outcome">
                    <b>Result:</b> {secondaryFlow.outcome}
                  </p>
                </div>
                <div className="ox-diagram" data-flow={secondaryFlow.flowKey} />
              </article>
            )}
          </div>
        </div>
      </section>

      {/* 4. Longer reading text (Light), only on pages that have a guide */}
      {guide && (
        <section className="ox-section--light ox-pad" aria-labelledby="guide-h">
          <div className="wrap">
            <div className="ox-head">
              <h2 className="ox-heading" id="guide-h">
                {guide.heading} <span>{guide.accent}</span>
              </h2>
            </div>
            <div className="ox-guide">
              {guide.sections.map((section) => (
                <div className="ox-guide-row" key={section.title}>
                  <h3>{section.title}</h3>
                  <div className="ox-guide-body">
                    {section.body.map((block, i) =>
                      typeof block === "string" ? (
                        <p key={i}>
                          <Inline text={block} />
                        </p>
                      ) : (
                        <ul key={i}>
                          {block.map((item) => (
                            <li key={item}>
                              <Inline text={item} />
                            </li>
                          ))}
                        </ul>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQ Accordion (Dark subtle separator or matching homepage #faq) */}
      <section className="ox-section--dark ox-pad" style={guide ? undefined : { paddingTop: 0 }} id="faq" aria-labelledby="intent-faq-h">
        <div className="wrap">
          <div className="ox-head">
            <h2 className="ox-heading" id="intent-faq-h">
              STRAIGHT <span>ANSWERS.</span>
            </h2>
          </div>

          <div className="ox-faq">
            {faqs.map((faq, idx) => (
              <details key={faq.question} open={idx === 0}>
                <summary>
                  {faq.question} <i className="ph ph-plus" aria-hidden="true" />
                </summary>
                <p className="ox-faq-a">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Cross-Links to Other Services (Light) */}
      <section className="ox-section--light ox-pad" aria-labelledby="other-services-h">
        <div className="wrap">
          <div className="ox-head ox-head--split">
            <div>
              <h2 className="ox-heading" id="other-services-h" style={{ marginTop: 14 }}>
                OTHER WORKFLOWS <span>WE BUILD.</span>
              </h2>
            </div>
            <a className="ox-pill ox-pill--black" href="/contact">
              Discuss your workflow <i className="ph ph-arrow-up-right" aria-hidden="true" />
            </a>
          </div>

          <div className="ox-intent-links">
            {siblingLinks.map((link) => (
              <a className="ox-intent-link" key={link.href} href={link.href}>
                <div>
                  <div>{link.label}</div>
                  <div style={{ fontSize: 12, fontWeight: 400, color: "rgba(10,10,10,0.62)", marginTop: 2 }}>
                    {link.sub}
                  </div>
                </div>
                <i className="ph ph-arrow-up-right" aria-hidden="true" style={{ color: "var(--accent)" }} />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
