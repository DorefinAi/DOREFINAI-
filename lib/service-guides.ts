// Longer reading text for the service pages, shown by components/site/IntentPage.tsx.
// Text may use **bold** and [links](/path). FAQ answers are plain text: they are also sent to search engines as structured data.
// Only facts that are already true of the service. Examples are written as examples. No client names, no invented numbers.

export interface GuideSection {
  title: string;
  /** A string is a paragraph, a list is a bullet list. */
  body: (string | string[])[];
}

export interface ServiceGuide {
  heading: string;
  accent: string;
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
}

export const SERVICE_GUIDES: Partial<Record<string, ServiceGuide>> = {
  "/company-brain": {
    heading: "STOP ASKING",
    accent: "THE SAME PERSON.",
    sections: [
      {
        title: "When a company needs one",
        body: [
          "Most companies already have the answers. They sit in an old email, a Drive folder nobody opens, or the head of the one person who has been there the longest. A company brain is worth building when finding an answer takes longer than using it.",
          [
            "New joiners ask the same questions every month.",
            "Two teams work from two versions of the same policy.",
            "Customer history is split between a CRM, WhatsApp and personal inboxes.",
            "Work stops when one experienced person is on leave.",
          ],
        ],
      },
      {
        title: "How an answer is put together",
        body: [
          "The method is called retrieval-augmented generation, or RAG. The AI model does not answer from memory. When someone asks a question, the system first searches your own documents, keeps only the passages that person is allowed to read, and passes those to the model. The model writes a short answer from them and shows which documents it used.",
          "That order matters. Permissions are applied **before** the model sees anything, so it cannot repeat a salary sheet or a contract to someone who has no access to it. And because every answer names its source, your team can open the document and check.",
        ],
      },
      {
        title: "RAG or fine-tuning?",
        body: [
          "Fine-tuning trains a model on examples, which is useful for teaching it a style or a fixed format. It is a poor way to store facts, because a fact that changes means training again, and the model cannot tell you where it learned something.",
          "For company knowledge, retrieval is usually the better start. When a policy changes, you update the document, and answers use the new version once it is re-indexed. If your data cannot leave your servers, the same design runs on [private AI infrastructure](/private-ai).",
        ],
      },
      {
        title: "What we need from you",
        body: [
          "We start with one team and one set of documents, not the whole company.",
          [
            "**Sources:** which folders, channels and databases count as the truth.",
            "**Access rules:** who may read what, taken from the roles you already use.",
            "**Real questions:** things your team asked this month, with the correct answers. We use them to test the system before anyone relies on it.",
            "**An owner:** one person who decides which document wins when two disagree.",
          ],
          "Out-of-date documents are a common cause of wrong answers, so the first step often includes a clean-up. Our guide to [AI assistants that answer only from approved sources](/blog/grounded-ai-assistants-for-public-services) explains the same idea for public services.",
        ],
      },
      {
        title: "Where it goes next",
        body: [
          "Once the answers are reliable, other systems can use them too. A [workflow agent](/ai-workflow-automation) can look up the right policy before it drafts a reply, and a [voice agent](/voice-ai-agents) can check a customer's history before it books a visit.",
        ],
      },
    ],
    faqs: [
      {
        question: "What happens when the Company Brain does not know the answer?",
        answer:
          "It should say so. We set it up to answer only from the documents it found, and to say that it has no source when nothing relevant comes back. Those unanswered questions are useful: they show which documents are missing.",
      },
      {
        question: "What is the difference between RAG and fine-tuning?",
        answer:
          "RAG looks up your documents at the moment of the question and answers from them, with sources. Fine-tuning trains a model on examples to change how it writes or behaves. For company facts that change, RAG is usually the better choice.",
      },
      {
        question: "Do we have to move our documents somewhere new?",
        answer:
          "No. Your documents stay in the tools you use today. We connect to them and build a search index next to them, in your cloud or on your own servers.",
      },
    ],
  },

  "/ai-workflow-automation": {
    heading: "PICK ONE PROCESS.",
    accent: "MAKE IT RUN.",
    sections: [
      {
        title: "Work that is a good fit",
        body: [
          "The best first workflow is boring, frequent and easy to check. Someone reads something, looks something up, types it somewhere else and tells another person. Some examples of what that looks like:",
          [
            "**Enquiries:** read an incoming email or form, find the customer's history, draft a reply and wait for a person to send it.",
            "**Invoices and orders:** pull out the line items, check that the totals add up, and send differences to the finance team.",
            "**Reports:** collect figures from several systems and prepare the same summary every week.",
            "**Intake:** sort requests from WhatsApp, email and forms into one queue with the right labels.",
          ],
        ],
      },
      {
        title: "Work we would not automate first",
        body: [
          "Some jobs should wait. If a task happens twice a year, automating it costs more than doing it. If nobody can say what a correct result looks like, the software cannot check itself either. And if the process changes every week, it is better to settle the process first.",
          "We would rather tell you this during the first three days than after the build.",
        ],
      },
      {
        title: "AI reads, code decides, people approve",
        body: [
          "Language models are good at reading messy text and writing a clear draft. They are not reliable at arithmetic, dates or rules. So we split the work:",
          [
            "**The model** reads, sorts and drafts.",
            "**Ordinary code** checks formats, totals, limits and duplicates, and sends failures back to be fixed.",
            "**A person** approves anything that reaches a customer, moves money or changes an important record.",
          ],
          "Every step is written to a log, so you can see what came in, what the AI suggested, who approved it and what was sent.",
        ],
      },
      {
        title: "The first three weeks",
        body: [
          [
            "**Days 1 to 3:** we follow the process as it really happens, including the workarounds, and write down the scope.",
            "**Week 1:** a test version runs on your real data, away from your live systems.",
            "**Weeks 2 and 3:** the first workflow goes live with approvals switched on, and we watch it closely.",
          ],
          "After that, new workflows reuse the same connections and the same approval queue.",
        ],
      },
      {
        title: "Workflows by industry",
        body: [
          "The pattern stays the same while the details change. Read how it applies to [manufacturers with several units](/blog/one-automation-and-data-layer-for-multi-unit-manufacturers), to [NGOs that collect field data](/blog/field-forms-to-live-dashboards-ngo-programme-data) and to [ad campaigns where a person approves the spend](/blog/ai-ad-creative-and-campaign-automation). For a system already in daily use, see the [newsroom case study](/case-studies/regional-news-network).",
        ],
      },
    ],
    faqs: [
      {
        question: "How much does AI workflow automation cost?",
        answer:
          "It depends on how many systems have to be connected, how much checking the work needs and where it runs. We write down the scope in the first three days, so you know what will be built before the build starts.",
      },
      {
        question: "Do we need to replace our CRM or ERP?",
        answer:
          "No. We build around the tools you already run and connect to them through their APIs, databases, exports or email. Replacing a system is only worth discussing if it cannot share its data at all.",
      },
      {
        question: "What happens when the AI is not sure?",
        answer:
          "The item goes to a person. Anything that fails a check or falls below the agreed confidence level waits in an exception queue with the reason shown, so nothing uncertain is sent on quietly.",
      },
    ],
  },

  "/newsroom-automation": {
    heading: "ONE QUEUE",
    accent: "FOR THE WHOLE DESK.",
    sections: [
      {
        title: "What slows a newsroom down",
        body: [
          "A reporter sends the clip on WhatsApp, the script by email and the full footage to an FTP server. Somebody at the desk has to notice all three, work out that they belong to the same story, and then write it again for television, the website and social media.",
          "None of that is journalism. It is searching, matching and retyping, and it takes the most time exactly when the news is moving fastest.",
        ],
      },
      {
        title: "What the system does with a story",
        body: [
          [
            "**Brings it in.** Messages, attachments, scripts and footage from every channel land in one list, with the sender and the time.",
            "**Puts the pieces together.** Voice notes and video are transcribed, and the footage is matched to the script it belongs to.",
            "**Prepares the copy.** The department brain suggests a headline and a version in your house style, and marks facts that need checking.",
            "**Waits.** The story stays in the queue until an editor approves it, changes it or rejects it.",
          ],
          "After approval, the same story can go to the TV rundown, the OTT desk and the website without being typed again.",
        ],
      },
      {
        title: "What stays with the editors",
        body: [
          "News is a poor place for software that acts on its own. A wrong name or a wrong place cannot be taken back once it has been on air. So the system never decides what is news, never publishes by itself and never hides the original. The reporter's own message and files stay next to the suggested copy, and the editor can always compare the two.",
        ],
      },
      {
        title: "Starting without stopping the desk",
        body: [
          "A newsroom cannot pause for a software project. We start with one desk and one or two channels, next to the way you work now. Reporters change nothing: they keep sending to the same WhatsApp number, email address or server.",
          [
            "First, every message arrives in the queue and the desk checks that nothing is missing.",
            "Then transcription and footage matching are switched on.",
            "House-style drafts come last, once editors have shown the system what a good one looks like.",
          ],
        ],
      },
      {
        title: "See it in practice",
        body: [
          "This runs in production at a regional news network. Read the [case study](/case-studies/regional-news-network), or the shorter story of [how four reporter channels became one queue](/blog/how-a-regional-news-network-automated-reporter-intake). Our own newsroom tools, Vartamaan AI for the assignment desk and Socia AI for social posts, are on the [products page](/products).",
          "When stories are approved, [social media automation](/social-media-automation) turns them into drafts for each platform.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will it work with the newsroom software we already have?",
        answer:
          "Usually, yes. Most newsroom systems can take in stories through a feed, a shared folder or an API. We check yours during the first three days and build the connection around it, so the desk does not have to change its main system.",
      },
      {
        question: "What happens if the AI matches the wrong footage?",
        answer:
          "The editor sees the suggested footage next to the script and can remove or replace it before approving. Nothing goes to air on the strength of a match alone.",
      },
      {
        question: "Is this only for large TV networks?",
        answer:
          "No. The same queue helps a small digital desk that gets stories from a handful of stringers. We start with the channels you use and add others when you need them.",
      },
    ],
  },

  "/social-media-automation": {
    heading: "ONE STORY.",
    accent: "FOUR PROPER POSTS.",
    sections: [
      {
        title: "Why copying and pasting does not work",
        body: [
          "Each network reads differently. X needs the news in the first line and has a strict length limit. Instagram starts with the picture. YouTube depends on the title and the first seconds of a Short. Facebook gives you room to explain. The same text on all four looks lazy on at least three of them.",
          "Writing four good versions by hand takes time a busy desk does not have, so the later posts get rushed or never go out. That is the part we automate.",
        ],
      },
      {
        title: "From approved story to published post",
        body: [
          [
            "**Start from something approved.** The system works from a story your team has already signed off, not from whatever it finds online.",
            "**Draft for each platform.** Every draft follows that network's length and format, and your own rules for tone, tags and handles.",
            "**Review in one place.** An editor approves, edits, reschedules or rejects each draft from a single queue.",
            "**Publish at a sensible time.** Approved posts go out in the slot chosen for that channel. Urgent ones can go straight away.",
          ],
        ],
      },
      {
        title: "Rules that protect your name",
        body: [
          "A wrong tag or a careless word travels quickly. Some things should not be left to an AI model, so we check them with ordinary code: post length, required hashtags, approved handles, banned words and links that really open. A draft that breaks a rule is stopped and shown to the editor with the reason.",
          "The facts in the post must also be in the story. If the story does not say it, the draft should not say it either.",
        ],
      },
      {
        title: "Learning from what people read",
        body: [
          "After publishing, the system collects reach, engagement and the mood of the comments for each post. The useful question is not which post won, but what the good ones have in common: the opening line, the time, the length, or the picture.",
          "Those patterns feed into the next drafts, and your editors can see them too. They decide which ones to follow, because a post that gets attention is not always a post you want to repeat.",
        ],
      },
      {
        title: "Not only for news",
        body: [
          "The same flow works for any team that publishes often: a school group with daily notices, a retailer with new offers, or a public campaign in several districts. If you also run paid campaigns, read about [AI ad creative with a person approving the spend](/blog/ai-ad-creative-and-campaign-automation).",
          "For news teams, it connects directly to [newsroom automation](/newsroom-automation), so a story moves from the reporter to the post without being typed again. Socia AI, our own product for X posts, is on the [products page](/products).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can it write posts in Hindi and English?",
        answer:
          "Yes. Socia AI, our own product, prepares X posts in Hindi or English from the same story. For other languages we test the drafts with your editors before using them.",
      },
      {
        question: "Will our accounts be at risk if posting is automated?",
        answer:
          "A person approves every post before it goes out. We agree with you how posts are published and who has access to your accounts. We do not use fake engagement or automatic following.",
      },
      {
        question: "Can we start with only one platform?",
        answer:
          "Yes, and we often suggest it. Starting with your most important channel lets the editors settle the tone and the rules before the other platforms are added.",
      },
    ],
  },

  "/voice-ai-agents": {
    heading: "ANSWER THE CALL.",
    accent: "KNOW WHEN TO HAND OVER.",
    sections: [
      {
        title: "Calls a voice agent handles well",
        body: [
          "A voice agent is useful when many people call about the same few things, and when a missed call means lost business. Some examples:",
          [
            "Booking, moving or cancelling an appointment.",
            "Asking a new lead a few questions and passing the good ones to sales.",
            "Calling back people who rang after closing time or filled in a web form.",
            "Answering simple questions about timings, location or the status of a request.",
          ],
          "It is the wrong choice for complaints, bad news or anything that needs judgement. Those callers should reach a person quickly, and the agent's job is to make that happen.",
        ],
      },
      {
        title: "What happens during a call",
        body: [
          "The agent listens, turns speech into text, works out what the caller wants and replies in a natural voice. Behind it, ordinary code does the parts that must be right. It looks up the free slots, checks your booking rules and saves the appointment. The voice model is never allowed to guess a time or promise a price.",
          "When the call ends, the recording, the transcript and a short summary go to your CRM, so the next person who speaks to that customer knows what was said.",
        ],
      },
      {
        title: "Handing over to a person",
        body: [
          "We agree the hand-over rules with you before launch. Usually the agent transfers the call when:",
          [
            "the caller asks for a person,",
            "it has misunderstood more than once,",
            "the subject is on your sensitive list, such as payments or complaints,",
            "or the caller is a priority customer.",
          ],
          "Your colleague receives the context with the call, so the customer does not have to start again. If nobody is free, the agent takes a message and books a callback.",
        ],
      },
      {
        title: "Testing with real speech",
        body: [
          "A demo in a quiet room proves very little. Real callers talk over the agent, switch between Hindi and English in one sentence, and ring from a noisy road. We test with the kinds of calls you really get and listen to where it fails, before any customer hears it.",
          "We also begin small, for example with after-hours calls only. You can read the transcripts each morning and decide when it is ready for more.",
        ],
      },
      {
        title: "Consent and recordings",
        body: [
          "Callers should know that they are speaking to an automated assistant and that the call is recorded. We recommend a short message at the start, and agree with you how long recordings are kept and who may hear them. If you handle personal data in India, our guide to [getting ready for the DPDP Act](/blog/dpdp-readiness-for-indian-ngos) covers the questions to ask. It was written for NGOs, but the steps apply more widely.",
          "To let the agent answer from your own policies and customer records, connect it to a [company brain](/company-brain). To act on what was said after the call, add a [workflow](/ai-workflow-automation).",
        ],
      },
    ],
    faqs: [
      {
        question: "Can a voice AI agent speak Hindi?",
        answer:
          "Hindi voice agents are possible, and quality depends on the speech service and on how your callers talk. We test Hindi, English and mixed speech with examples of your own calls, and show you the results before launch.",
      },
      {
        question: "Can we keep our current phone number?",
        answer:
          "In most cases, yes. Your number can forward calls to the agent all the time, only after hours, or only when nobody picks up. The exact set-up depends on your phone provider.",
      },
      {
        question: "Will callers know they are talking to an AI?",
        answer:
          "We recommend telling them at the start of the call. It is honest, and it also helps people speak more clearly. They can ask for a person at any time.",
      },
    ],
  },

  "/private-ai": {
    heading: "YOUR DATA.",
    accent: "YOUR SERVERS.",
    sections: [
      {
        title: "Who needs private AI",
        body: [
          "Many teams can use a cloud AI service safely with the right contract and settings. Private AI makes sense when that is not enough:",
          [
            "a law, a regulator or a client contract says the data must stay in your control,",
            "the documents are sensitive, such as health, legal, financial or student records,",
            "you process so much text that paying per request costs more than running your own hardware,",
            "or the system has to work where the internet is poor or not allowed.",
          ],
          "If none of these apply, we will say so. A cloud service is simpler to run, and a private system should earn its extra work.",
        ],
      },
      {
        title: "Three ways to set it up",
        body: [
          [
            "**On your own hardware.** The models and documents stay in your building. This gives the most control, and you look after the machines.",
            "**In your private cloud.** The same open models run inside your own account on AWS, Google Cloud or Azure, closed off from the public internet.",
            "**Hybrid.** Sensitive work stays on your models. Work that you have approved as safe can use a larger cloud model with your own key.",
          ],
          "Hybrid is often the practical choice. The rule that decides what may leave is written in code, not left to the AI, and every decision is logged.",
        ],
      },
      {
        title: "What to expect from open models",
        body: [
          "Open models such as Llama, DeepSeek and Qwen are good at reading, sorting, summarising and answering from documents you give them. For the hardest reasoning tasks, the largest cloud models can still do better. Model size also decides the hardware: a bigger model needs more graphics memory and answers more slowly on the same machine.",
          "So we do not start with the biggest model. We take a sample of your real work, compare a few models on it, and choose the smallest one that does the job well.",
        ],
      },
      {
        title: "Security is more than location",
        body: [
          "Keeping a model on your own server does not make it safe by itself. An assistant that can read everything can also repeat everything. A private system still needs:",
          [
            "access rules that are applied before the model sees a document,",
            "logs of who asked what, and which documents were used,",
            "a plan for updates, backups and keys,",
            "and a person who approves actions that matter.",
          ],
          "The same access rules power our [company brain](/company-brain), and the same approval step is used in every [AI workflow](/ai-workflow-automation) we build.",
        ],
      },
      {
        title: "Private AI and the DPDP Act",
        body: [
          "India's Digital Personal Data Protection Act asks organisations to know what personal data they hold, why they hold it and who can see it. Running AI on your own servers helps with control, but it does not replace consent, clear notices or deletion. Our guide to [DPDP readiness](/blog/dpdp-readiness-for-indian-ngos) goes through the steps from data audit to working controls. Please take legal advice for your own case.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is private AI automatically compliant with the DPDP Act?",
        answer:
          "No. Keeping data on your own servers helps with control, but compliance also depends on consent, notices, access, retention and deletion. Private AI is one part of the answer, not all of it.",
      },
      {
        question: "What hardware do we need to run an LLM on our own servers?",
        answer:
          "It depends on the size of the model and on how many people use it at the same time. We test a few models on your real tasks first, then recommend hardware for the smallest one that works well, so you do not buy more than you need.",
      },
      {
        question: "Can we change to a different model later?",
        answer:
          "Yes. We keep the model separate from your documents, rules and workflows, so a newer model can be tested next to the old one and switched when it does better on your own tasks.",
      },
    ],
  },
};
