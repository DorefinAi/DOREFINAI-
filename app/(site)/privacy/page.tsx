import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getContent } from "@/lib/store";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Dorefin AI" },
  description:
    "How Dorefin AI collects, uses and protects information submitted through dorefinai.com and its contact forms.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: "Dorefin AI",
    locale: "en_IN",
    title: "Privacy Policy | Dorefin AI",
    url: "https://dorefinai.com/privacy",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default async function PrivacyPage() {
  return <LegalPage {...(await getContent()).legal.privacy} />;
}
