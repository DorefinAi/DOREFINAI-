import Script from "next/script";
import { SiteFooter, SiteNav } from "@/components/site/Chrome";

// Styles, nav, footer and script of the public site design (public/site), for Next.js pages.
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <link rel="stylesheet" href="/site/operator.css?v=20270102" precedence="default" />
      <link rel="icon" href="/site/favicon.svg" type="image/svg+xml" />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteNav />
      <main id="main">{children}</main>
      <SiteFooter />
      <Script src="/site/operator.js" strategy="afterInteractive" />
    </>
  );
}
