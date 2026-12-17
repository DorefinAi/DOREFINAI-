import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Company Brain: Private RAG Knowledge Base | Dorefin AI" },
  description:
    "Dorefin AI builds private, permission-aware company brains (RAG knowledge bases) over Slack, Google Drive, Notion, emails, and databases with source citations.",
  alternates: { canonical: "/company-brain" },
  openGraph: {
    title: "Company Brain | Dorefin AI",
    description:
      "Connect SOPs, chats, documents, and databases into one private AI knowledge layer that answers with citations.",
    url: "https://dorefinai.com/company-brain",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function CompanyBrainPage() {
  return (
    <IntentPage
      slug="/company-brain"
      eyebrow="{COMPANY BRAIN · PRIVATE RAG KNOWLEDGE BASE}"
      h1="Company Brain"
      plainAnswer="A Company Brain built by Dorefin AI connects your internal Slack threads, Google Drive files, Notion pages, SOPs, and databases into one private AI knowledge layer. Your team and automated workflows ask questions in plain language and receive grounded answers with source citations, respecting role permissions, with full source code owned by you."
      ctaProduct="Company Brain"
      serviceName="Company Brain"
      serviceType="AI knowledge base (RAG) implementation"
      flowKey="brain"
      flowTitle="Permission-Aware Company Brain"
      flowHook="Ask it anything your company already knows."
      flowDesc="Your SOPs, past decisions and customer history are spread across Slack, Drive, Notion and databases. We connect them into one private AI knowledge layer that answers in plain language, cites its sources and respects who can see what."
      flowSteps={[
        { lead: "Connect", text: "Slack, Drive, Notion, databases and inboxes." },
        { lead: "Index", text: "every document with access rules attached." },
        { lead: "Ask", text: "in plain language, from Slack, web or an AI agent." },
        { lead: "Answer", text: "with citations, only from what that person may see." },
      ]}
      flowOutcome="new hires onboard faster, and nobody asks the same question twice."
      highlights={[
        { label: "Timeline", value: "First workflow live in 2–3 weeks" },
        { label: "Access model", value: "Role-based permission filtering" },
        { label: "Ownership", value: "Full source code & IP" },
        { label: "Deployment", value: "Cloud, private VPC, or on-premise" },
        { label: "Models", value: "Claude, GPT, Gemini, Llama, Qwen" },
        { label: "Vector & Data", value: "PostgreSQL + Qdrant + Redis" },
      ]}
      faqs={[
        {
          question: "What is a Company Brain?",
          answer:
            "A company brain is a private AI knowledge layer that connects your documents, SOPs, chats and databases so your team and AI agents can ask questions in plain language and get answers with source citations, limited to what each person is allowed to see.",
        },
        {
          question: "How do permissions work in the knowledge base?",
          answer:
            "Every indexed document and chunk carries the access rules from your identity provider or internal roles. Users and agents can only retrieve and see answers grounded in records they are authorized to read.",
        },
        {
          question: "Does our data ever train public AI models?",
          answer:
            "No. Dorefin AI connects through private APIs, bring-your-own-key setups, or open-source models deployed inside your own servers or VPC so proprietary files stay under your control.",
        },
        {
          question: "Can other AI workflows query the Company Brain?",
          answer:
            "Yes. Our multi-agent workflows query the Company Brain during research and drafting stages before rules validate outputs and a person approves final execution.",
        },
      ]}
    />
  );
}
