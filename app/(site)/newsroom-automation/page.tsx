import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Newsroom Automation for TV, OTT & Digital | Dorefin AI" },
  description:
    "Custom newsroom automation running in production at a regional news network. Consolidates WhatsApp, email, FTP, and portal inputs to TV, OTT, and digital.",
  alternates: { canonical: "/newsroom-automation" },
  openGraph: {
    title: "Newsroom Automation | Dorefin AI",
    description:
      "Unify reporter inputs from WhatsApp, email, FTP, and portals into a single editorial pipeline for TV, OTT, and digital.",
    url: "https://dorefinai.com/newsroom-automation",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function NewsroomAutomationPage() {
  return (
    <IntentPage
      slug="/newsroom-automation"
      eyebrow="{NEWSROOM AUTOMATION · BROADCAST, OTT & DIGITAL}"
      h1="Newsroom Automation"
      plainAnswer="Dorefin AI builds end-to-end newsroom automation for broadcast channels, OTT desks, and digital publishers. Running live at a regional news network, our pipeline unifies reporter submissions from WhatsApp, email, FTP, and web portals, transcribes and matches footage, applies desk-level style editing, and waits for human editor approval before publishing."
      ctaProduct="Newsroom Automation"
      serviceName="Newsroom Automation"
      serviceType="Broadcast and digital newsroom automation"
      flowKey="news"
      flowTitle="Multi-Channel Newsroom Pipeline"
      flowHook="From a reporter's WhatsApp to air, edited at every desk."
      flowDesc="Built and running at a regional news network. Reporter inputs from four channels land in one queue, get transcribed and matched with footage, are edited by the department brain at each stage, and reach TV, OTT and digital once the desk approves."
      flowSteps={[
        { lead: "Collect", text: "WhatsApp, email, FTP and portal inputs in one queue." },
        { lead: "Ingest:", text: "transcribe, tag and match the right footage." },
        { lead: "Department brain", text: "edits for house style, facts and headlines." },
        { lead: "Desk approves,", text: "and the story goes to TV, OTT and digital." },
      ]}
      flowOutcome="editors spend their time on judgement, not copy-paste."
      highlights={[
        { label: "In production at", value: "A regional news network" },
        { label: "Input ingestion", value: "4 → 1 (WhatsApp, Email, FTP, Portal)" },
        { label: "Output targets", value: "TV bulletins, OTT & Digital Web" },
        { label: "Editorial safety", value: "Mandatory desk editor sign-off" },
        { label: "Languages", value: "Multilingual transcription & copy" },
        { label: "Timeline", value: "First desk workflow live in 2–3 weeks" },
      ]}
      faqs={[
        {
          question: "How does reporter input ingestion work without changing field habits?",
          answer:
            "Reporters continue sending voice notes, video clips, and text via WhatsApp, email, FTP servers, or the reporter portal. Our ingest layer captures every format into one structured editorial queue.",
        },
        {
          question: "Does the AI publish stories automatically without an editor?",
          answer:
            "No. The department brain prepares transcriptions, footage matches, headlines, and house-style drafts, while a human desk editor holds final one-click approval before broadcast or digital release.",
        },
        {
          question: "Can newsroom automation connect with our social media desk?",
          answer:
            "Yes. Approved stories flow straight into Digital Desk Automation to draft native formats for X, Instagram, YouTube, and Facebook.",
        },
      ]}
    />
  );
}
