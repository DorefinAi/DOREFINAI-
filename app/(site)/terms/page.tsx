import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  title: { absolute: "Terms of Use | Dorefin AI" },
  description:
    "The terms that apply when you use the Dorefin AI website and request information about our services.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    siteName: "Dorefin AI",
    locale: "en_IN",
    title: "Terms of Use | Dorefin AI",
    url: "https://dorefinai.com/terms",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function TermsPage() {
  return <LegalPage {...(await getContent()).legal.terms} />;
}
