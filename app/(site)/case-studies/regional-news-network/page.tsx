import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Newsroom Automation Case Study | Dorefin AI" },
  description:
    "How Dorefin AI automated multi-channel newsroom intake and four-platform social publishing for a regional news network while keeping desk editors in control.",
  alternates: { canonical: "/case-studies/regional-news-network" },
  openGraph: {
    title: "Newsroom Automation Case Study | Dorefin AI",
    description:
      "Broadcast, OTT, and digital newsroom and digital desk automation running in production at a regional news network.",
    url: "https://dorefinai.com/case-studies/regional-news-network",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function RegionalNewsNetworkCaseStudyPage() {
  return (
    <IntentPage
      slug="/case-studies/regional-news-network"
      eyebrow="{CASE STUDY · REGIONAL NEWS NETWORK}"
      h1="A Regional News Network"
      plainAnswer="For a regional news network, Dorefin AI built an automated newsroom and digital publishing system covering broadcast, OTT, and web. Reporter submissions from WhatsApp, email, FTP, and web portals land in one structured queue, get transcribed and matched with footage, and await desk approval before multi-platform distribution."
      ctaProduct="Newsroom Automation"
      serviceName="Regional News Network Newsroom & Digital Desk Automation"
      serviceType="Broadcast and digital newsroom automation"
      flowKey="news"
      flowTitle="01 / Newsroom Ingestion & Editorial Workflow"
      flowHook="From a reporter's WhatsApp to air, edited at every desk."
      flowDesc="High daily reporter volume arriving over four disconnected channels consolidated into a single desk pipeline where department brains transcribe, tag, match video footage, and stage house-style copy for final human approval."
      flowSteps={[
        { lead: "Collect", text: "WhatsApp, email, FTP and portal inputs in one queue." },
        { lead: "Ingest:", text: "transcribe, tag and match the right footage." },
        { lead: "Department brain", text: "edits for house style, facts and headlines." },
        { lead: "Desk approves,", text: "and the story goes to TV, OTT and digital." },
      ]}
      flowOutcome="editors spend their time on judgement, not copy-paste."
      secondaryFlow={{
        flowKey: "digital",
        title: "02 / Digital Desk Multi-Platform Automation",
        hook: "Every story, every platform, on schedule and measured.",
        desc: "Approved stories feed straight into platform-specific adapters for X, Instagram, YouTube, and Facebook, queuing optimal time slots and reporting audience engagement and sentiment back into editorial insights.",
        steps: [
          { lead: "Draft per platform:", text: "X, Instagram, YouTube, Facebook." },
          { lead: "Schedule", text: "each post for its channel's best time." },
          { lead: "Measure", text: "engagement and audience sentiment per post." },
          { lead: "Learn:", text: "top performers shape the next drafts." },
        ],
        outcome: "consistent multi-channel digital publishing without expanding headcount.",
      }}
      highlights={[
        { label: "Client", value: "Regional news network (name withheld)" },
        { label: "Coverage", value: "Broadcast TV, OTT & Digital" },
        { label: "Input consolidation", value: "4 → 1 (WhatsApp, Email, FTP, Portal)" },
        { label: "Digital channels", value: "4 automated (X, IG, YT, FB)" },
        { label: "Human control", value: "Mandatory desk approval before publish" },
      ]}
      faqs={[
        {
          question: "What problem did the news network face before automation?",
          answer:
            "Field inputs arrived constantly across WhatsApp, email, FTP servers, and a reporter portal, forcing editors to hunt for matching assets manually and re-format the same story repeatedly for TV, OTT, web, and four social networks.",
        },
        {
          question: "How does editorial oversight stay intact?",
          answer:
            "Department brains handle transcription, footage matching, style formatting, and social drafting, while human desk editors keep final sign-off before anything hits broadcast or public feeds.",
        },
        {
          question: "Can Dorefin AI build a similar workflow for other organizations?",
          answer:
            "Yes. While newsroom and digital desk automation was proven in production at a regional news network, we apply the same multi-source intake, deterministic checking, and human-approval architecture across operations, EdTech, and enterprise workflows.",
        },
      ]}
    />
  );
}
