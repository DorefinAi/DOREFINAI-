import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://dorefinai.com"),
  title: {
    default: "Dorefin AI | Custom Software, AI Automation & Systems Engineering",
    template: "%s | Dorefin AI",
  },
  description:
    "Dorefin AI is an engineering-first IT and AI solutions partner building custom software, system integrations, and human-controlled AI automation.",
  applicationName: "Dorefin AI",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Dorefin AI",
    title: "Dorefin AI | Custom Software, AI Automation & Systems Engineering",
    description: "Custom software, system integrations, and human-controlled AI automation for complex business problems.",
    url: "https://dorefinai.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Dorefin AI | Custom AI Workflows, Live in Weeks" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dorefin AI | Custom AI Workflows, Live in Weeks",
    description: "Company brains, AI agents, newsroom and digital automation, built on your tools.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <script async src="/ga.js" />
      </body>
    </html>
  );
}
