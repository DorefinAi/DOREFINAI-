import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Voice AI Agents for Business Calls | Dorefin AI" },
  description:
    "Low-latency Voice AI Agents that qualify inbound calls, schedule appointments, sync transcripts to your CRM, and hand off seamlessly to humans.",
  alternates: { canonical: "/voice-ai-agents" },
  openGraph: {
    title: "Voice AI Agents | Dorefin AI",
    description:
      "Never miss a lead or support call. Low-latency voice agents integrated into Twilio, Retell AI, CRM, and booking systems.",
    url: "https://dorefinai.com/voice-ai-agents",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function VoiceAiAgentsPage() {
  return (
    <IntentPage
      slug="/voice-ai-agents"
      eyebrow="{VOICE AI AGENTS · INBOUND, CALLBACK & CRM SYNC}"
      h1="Voice AI Agents"
      plainAnswer="Dorefin AI builds low-latency Voice AI Agents using Twilio, Retell AI, and custom backend logic so sales and service teams never lose leads to missed or after-hours calls. Our agents answer calls naturally, verify calendar availability, book appointments, log recordings and transcripts directly to your CRM, and transfer smoothly to humans anytime."
      ctaProduct="Voice AI Agents"
      serviceName="Voice AI Agents"
      serviceType="AI voice agent and IVR"
      flowKey="agents"
      flowTitle="Voice Call Qualification & CRM Execution"
      flowHook="No missed call becomes a missed deal."
      flowDesc="When an inbound call arrives or an after-hours inquiry triggers a callback, our voice pipeline checks CRM context in real time, runs deterministic scheduling validation, and logs full transcripts or routes to a live representative."
      flowSteps={[
        { lead: "Trigger", text: "from an inbound phone call, missed ring, or web lead form." },
        { lead: "Research agent", text: "pulls caller history and calendar slots from your CRM." },
        { lead: "Conversation & rules", text: "qualifies the caller and enforces booking constraints in code." },
        { lead: "Human hand-off", text: "transfers urgent callers live or queues flagged bookings." },
        { lead: "Execute", text: "logs call audio, structured summary, and booking to CRM." },
      ]}
      flowOutcome="after-hours calls booked cleanly with full CRM audit history."
      highlights={[
        { label: "Telephony stack", value: "Twilio, Retell AI, WhatsApp Cloud API" },
        { label: "CRM sync", value: "Recording, transcript & lead score" },
        { label: "Escalation", value: "Warm transfer to live team anytime" },
        { label: "Scheduling", value: "Real-time deterministic calendar checks" },
        { label: "First agent live", value: "2–3 weeks in production" },
        { label: "Code ownership", value: "100% client source & prompt control" },
      ]}
      faqs={[
        {
          question: "Can a Voice AI Agent transfer calls to our team?",
          answer:
            "Yes. Whenever a caller asks for a person, hits a sensitive edge case, or meets your high-priority criteria, the agent initiates a warm transfer with context to your human representative.",
        },
        {
          question: "How does it prevent double-booking or invalid slots?",
          answer:
            "Calendar queries and slot reservations execute through deterministic backend APIs rather than letting the voice model guess times.",
        },
        {
          question: "Where are call recordings and transcripts stored?",
          answer:
            "Recordings, structured transcripts, and outcome tags sync straight into your existing CRM or database inside your infrastructure.",
        },
      ]}
    />
  );
}
