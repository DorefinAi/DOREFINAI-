import type { Metadata } from "next";
import IntentPage from "@/components/site/IntentPage";

export const metadata: Metadata = {
  title: { absolute: "AI Workflow Automation, Human-Approved | Dorefin AI" },
  description:
    "AI workflow automation studio in Jaipur, India building custom multi-agent backends with deterministic code validation, retries, and human approval gates.",
  alternates: { canonical: "/ai-workflow-automation" },
  openGraph: {
    title: "AI Workflow Automation | Dorefin AI",
    description:
      "Multi-agent pipelines that research, draft, validate in code, and pause for human approval before executing.",
    url: "https://dorefinai.com/ai-workflow-automation",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
};

export default function AiWorkflowAutomationPage() {
  return (
    <IntentPage
      slug="/ai-workflow-automation"
      eyebrow="{AI WORKFLOW AUTOMATION AGENCY · INDIA & GLOBAL}"
      h1="AI Workflow Automation"
      plainAnswer="Dorefin AI designs and deploys custom multi-agent AI workflows built around your real CRM, ERP, email, and database stack. Language models handle reading and drafting, deterministic code enforces validation and retries, and a person approves high-stakes actions with one click. First production workflow ships in two to three weeks."
      ctaProduct="AI Workflow Agents"
      serviceName="AI Workflow Automation"
      serviceType="Multi-agent workflow automation"
      flowKey="agents"
      flowTitle="Human-Approved Workflow Agents"
      flowHook="Agents that plan, draft and check, then wait for your nod."
      flowDesc="Not a chatbot. A team of specialised agents that pass work along a pipeline. Rules written in code check every output, failures loop back for a fix, and a person approves before anything touches your CRM, ERP or customer inbox."
      flowSteps={[
        { lead: "Trigger", text: "from an email, form, WhatsApp message or schedule." },
        { lead: "Research agent", text: "gathers context from your brain and systems." },
        { lead: "Writer agent", text: "drafts; rules check it and send failures back." },
        { lead: "A person approves,", text: "edits or rejects in one click." },
        { lead: "Execute", text: "into CRM, ERP or email, with a full audit trail." },
      ]}
      flowOutcome="your team reviews the work instead of doing it."
      highlights={[
        { label: "First workflow", value: "Live in 2–3 weeks" },
        { label: "Guardrails", value: "Deterministic schema & retry code" },
        { label: "Control", value: "1-click human approval queue" },
        { label: "Integrations", value: "CRM, ERP, WhatsApp, Email, SQL" },
        { label: "Orchestration", value: "LangGraph, FastAPI, Python, Node" },
        { label: "Code ownership", value: "100% client IP & source access" },
      ]}
      faqs={[
        {
          question: "How is Dorefin AI different from Zapier or Make?",
          answer:
            "No-code tools work well for simple two-step triggers. We engineer custom backends with stateful agents, deterministic validation, retry loops, and human approval queues for complex processes that hit rate limits or integrate legacy ERPs and SQL databases.",
        },
        {
          question: "How do you prevent automated errors in production?",
          answer:
            "AI never writes directly to production databases or sends external messages unsupervised. Validation rules, confidence checks, and exception queues catch anomalies first, and humans approve high-stakes writes.",
        },
        {
          question: "How fast does an automation go live?",
          answer:
            "Days 1–3 cover audit and written scope, week 1 produces a sandbox prototype on real data, and weeks 2–3 take your first workflow into monitored production.",
        },
        {
          question: "Who owns the backend code we build together?",
          answer:
            "You do. Clients receive full source code, documentation, deployment scripts, and IP ownership of what Dorefin AI builds.",
        },
      ]}
    />
  );
}
