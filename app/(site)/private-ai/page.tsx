import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "Private AI & On-Premise LLMs | Dorefin AI" },
  description:
    "Deploy open-source models (Llama, DeepSeek, Qwen) on your servers or private VPC with bring-your-own-key controls and role-based access.",
  alternates: { canonical: "/private-ai" },
  openGraph: {
    title: "Private & Hybrid AI | Dorefin AI",
    description:
      "Run open-source LLMs and company knowledge bases on your own servers or private cloud with complete data residency.",
    url: "https://dorefinai.com/private-ai",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function PrivateAiPage() {
  return (
    <IntentPage
      slug="/private-ai"
      eyebrow="{PRIVATE & HYBRID AI · ON-PREMISE LLM DEPLOYMENT}"
      h1="Private & Hybrid AI"
      plainAnswer="Dorefin AI deploys self-hosted and hybrid AI infrastructure for teams whose documents, customer records, or financial data cannot leave their own servers. We run open-weight models like Llama, DeepSeek, and Qwen on your hardware or private VPC, pair them with permission-aware vector databases, and support bring-your-own-key routing to curb API costs."
      ctaProduct="Private & Hybrid AI"
      serviceName="Private and On-Premise AI"
      serviceType="Self-hosted LLM deployment"
      flowKey="brain"
      flowTitle="Self-Hosted Knowledge & Model Routing"
      flowHook="Your data stays on your servers."
      flowDesc="Connect internal chats, documents and databases inside your own VPC or on-premise GPUs, applying strict access control and routing cloud models only where your compliance policy explicitly permits."
      flowSteps={[
        { lead: "Connect", text: "on-prem files, ERP databases, and internal tools inside your network." },
        { lead: "Index", text: "into self-hosted Qdrant and PostgreSQL with role permissions." },
        { lead: "Route", text: "sensitive queries to local Llama, DeepSeek, or Qwen models." },
        { lead: "Answer", text: "with full citations and zero external training exposure." },
      ]}
      flowOutcome="complete data residency with predictable infrastructure cost."
      highlights={[
        { label: "Hosting options", value: "On-premise GPUs or private AWS/GCP/Azure" },
        { label: "Open models", value: "Llama, DeepSeek, Qwen" },
        { label: "Data privacy", value: "Never used to train public models" },
        { label: "Key control", value: "Bring-your-own-key (BYOK) hybrid mode" },
        { label: "Access rules", value: "Role-based retrieval & audit logs" },
        { label: "Deployment window", value: "First private workflow live in 2–3 weeks" },
      ]}
      faqs={[
        {
          question: "Can all inference run completely offline or inside our private cloud?",
          answer:
            "Yes. We deploy open-weight language and embedding models inside your servers or isolated VPC so prompts, documents, and outputs never cross public third-party model APIs.",
        },
        {
          question: "When does a hybrid AI setup make sense?",
          answer:
            "Hybrid setups handle bulk classification, retrieval, and drafting on self-hosted models to control recurring token spend while routing approved, non-sensitive reasoning tasks via your own cloud API keys.",
        },
        {
          question: "How are automated actions audited in private deployments?",
          answer:
            "Every retrieval query, model output, deterministic validation result, and human approval event is written to your internal audit log database.",
        },
      ]}
    />
  );
}
