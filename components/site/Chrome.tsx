// Navigation and footer of the public site, matching public/site/index.html.
// Plain <a> tags keep /site/operator.js drawer and scroll behavior consistent across static and Next.js routes.

const Mark = () => (
  <svg className="ox-brand-mark" viewBox="0 0 155 110" fill="none" aria-hidden="true">
    <circle cx="75" cy="55" r="47" stroke="currentColor" strokeWidth="15" />
    <rect x="4" y="47" width="56" height="16" fill="currentColor" />
    <rect x="91" y="47" width="60" height="16" fill="currentColor" />
  </svg>
);

const LINKS = [
  { href: "/", label: "Home", index: "01" },
  { href: "/products", label: "Solutions", index: "02" },
  { href: "/how-it-works", label: "Process", index: "03" },
  { href: "/blog", label: "Blog", index: "04" },
  { href: "/about", label: "About", index: "05" },
];

export function SiteNav() {
  return (
    <>
      <nav className="ox-nav" aria-label="Main">
        <a className="ox-brand" href="/" aria-label="Dorefin AI home">
          <Mark />
          <span>
            DOREFIN<span className="ox-brand-dot">.</span>AI
          </span>
        </a>
        <div className="ox-nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label} <sup>{l.index}</sup>
            </a>
          ))}
        </div>
        <div className="ox-nav-actions">
          <a className="ox-pill ox-pill--white ox-nav-cta" href="/contact">
            Contact us
          </a>
          <button
            className="ox-menu-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="menu"
            aria-label="Open menu"
          >
            <span className="bar" aria-hidden="true"></span>
            <span className="bar" aria-hidden="true"></span>
          </button>
        </div>
      </nav>
      <div className="ox-drawer" id="menu" data-open="false" inert>
        <ul className="ox-drawer-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                {l.label} <span>{l.index}</span>
              </a>
            </li>
          ))}
          <li>
            <a href="/contact">
              Contact <span>06</span>
            </a>
          </li>
        </ul>
        <a className="ox-pill ox-pill--white" href="/contact">
          Book an engineering call
        </a>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="ox-footer">
      <div className="wrap">
        <div className="ox-footer-grid">
          <div>
            <a className="ox-brand" href="/" aria-label="Dorefin AI home">
              <Mark />
              <span>
                DOREFIN<span className="ox-brand-dot">.</span>AI
              </span>
            </a>
            <p className="ox-footer-mission">
              Custom software, AI automation systems, and focused digital products engineered in Jaipur, India.
            </p>
          </div>
          <nav className="ox-footer-col" aria-label="Footer navigation">
            <h2>Navigation</h2>
            <a href="/">Home</a>
            <a href="/products">Solutions</a>
            <a href="/how-it-works">Process</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
          <nav className="ox-footer-col" aria-label="Services">
            <h2>Services</h2>
            <a href="/company-brain">Company Brain</a>
            <a href="/ai-workflow-automation">AI Workflow Automation</a>
            <a href="/newsroom-automation">Newsroom Automation</a>
            <a href="/social-media-automation">Social Media Automation</a>
            <a href="/voice-ai-agents">Voice AI Agents</a>
            <a href="/private-ai">Private AI</a>
            <a href="/case-studies/regional-news-network">Newsroom Case Study</a>
          </nav>
          <div className="ox-footer-col">
            <h2>Connect</h2>
            <p>Dorefin AI Technologies Private Limited · Jaipur, Rajasthan, India</p>
            <a href="mailto:arathore@dorefinai.com">arathore@dorefinai.com</a>
            <a href="tel:+919019193141">+91 9019193141</a>
            <a href="https://www.linkedin.com/company/dorefin-ai/" target="_blank" rel="noopener">
              LinkedIn
            </a>
          </div>
        </div>
        <div className="ox-footer-legal">
          <p>© 2026 Dorefin AI Technologies Private Limited · Jaipur, Rajasthan, India</p>
          <div>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
          </div>
        </div>
      </div>
      <div className="ox-mega-wordmark" aria-hidden="true">
        DOREFIN<span>.</span>AI
      </div>
    </footer>
  );
}
