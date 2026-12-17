import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Social Media Automation for News Desks | Dorefin AI" },
  description:
    "Platform-native social media drafting, scheduling, and sentiment analytics for X, Instagram, YouTube, and Facebook built by Dorefin AI.",
  alternates: { canonical: "/social-media-automation" },
  openGraph: {
    title: "Social Media Automation | Dorefin AI",
    description:
      "Turn published stories into X threads, Instagram reels, YouTube shorts, and Facebook posts with analytics feedback loops.",
    url: "https://dorefinai.com/social-media-automation",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function SocialMediaAutomationPage() {
  return (
    <IntentPage
      slug="/social-media-automation"
      eyebrow="{DIGITAL DESK AUTOMATION · SOCIAL PUBLISHING & ANALYTICS}"
      h1="Social Media Automation"
      plainAnswer="Dorefin AI automates multi-platform social publishing for media houses and fast-moving digital desks. From one approved CMS story, our system generates native drafts for X, Instagram, YouTube, and Facebook, queues optimal publishing windows after human review, measures engagement and audience sentiment, and feeds high-performing patterns into future drafts."
      ctaProduct="Digital Desk Automation"
      serviceName="Social Media Automation"
      serviceType="Social media automation and analytics"
      flowKey="digital"
      flowTitle="Digital Desk Distribution Engine"
      flowHook="Every story, every platform, on schedule and measured."
      flowDesc="One published story becomes a thread, a reel, a short and a post, each written for its platform, queued for its best slot, and tracked for reach, engagement and audience sentiment. What works feeds the next draft."
      flowSteps={[
        { lead: "Draft per platform:", text: "X, Instagram, YouTube, Facebook." },
        { lead: "Schedule", text: "each post for its channel's best time." },
        { lead: "Measure", text: "engagement and audience sentiment per post." },
        { lead: "Learn:", text: "top performers shape the next drafts." },
      ]}
      flowOutcome="consistent output across channels without a bigger team."
      highlights={[
        { label: "Platforms covered", value: "X, Instagram, YouTube, Facebook" },
        { label: "Analytics", value: "Engagement & sentiment dashboards" },
        { label: "Brand guardrails", value: "Editorial tone rules + review queue" },
        { label: "Feedback loop", value: "Top-performing formats tune prompts" },
        { label: "CMS ready", value: "Direct webhook or API trigger on publish" },
        { label: "First workflow", value: "Live in 2–3 weeks" },
      ]}
      faqs={[
        {
          question: "Does it post identical copy to every social network?",
          answer:
            "No. Each platform adapter tailors length, hooks, hashtags, and visual formatting separately for X threads, Instagram reels or carousels, YouTube shorts, and Facebook posts.",
        },
        {
          question: "Can editors approve posts before they go live?",
          answer:
            "Yes. Every drafted post lands in a review queue where social editors can approve, edit, or reschedule in one click before dispatch.",
        },
        {
          question: "What metrics does the Digital Desk track?",
          answer:
            "It tracks per-post reach, engagement trends, comment sentiment, and format performance across all four networks, feeding top performers back into future draft templates.",
        },
      ]}
    />
  );
}
