import { useState } from "react";
import {
  Search,
  BookOpen,
  FileText,
  MessageCircle,
  Mail,
  ChevronDown,
  ChevronUp,
  Upload,
  Sparkles,
  ShieldCheck,
  ExternalLink,
  CircleHelp,
} from "lucide-react";

const faqs = [
  {
    question: "How do I upload a PDF?",
    answer:
      "Open My Library, click the Upload PDF button, select your PDF file, and wait for the upload to complete.",
  },
  {
    question: "How does AI Chat work?",
    answer:
      "AI Chat allows you to ask questions about your study material. Upload your documents and use the chat interface to get document-based answers.",
  },
  {
    question: "Can I summarize my PDF?",
    answer:
      "Yes. Open an uploaded document and use the AI assistant to generate a summary of its content.",
  },
  {
    question: "Which file formats are supported?",
    answer:
      "StudyMate AI is designed to support PDF documents.",
  },
  {
    question: "Are my documents private?",
    answer:
      "Your documents should only be accessible through your authenticated application. Privacy and authentication features depend on the backend implementation.",
  },
];

const guides = [
  {
    icon: Upload,
    title: "Upload your documents",
    description: "Learn how to add PDF notes to your library.",
    color: "bg-[#B8E986]",
  },
  {
    icon: MessageCircle,
    title: "Ask AI questions",
    description: "Learn how to interact with your study material.",
    color: "bg-[#F9D96B]",
  },
  {
    icon: FileText,
    title: "Summarize documents",
    description: "Understand how to generate document summaries.",
    color: "bg-[#E9EAE2]",
  },
];

export default function HelpSupport() {
  const [search, setSearch] = useState("");
  const [openFAQ, setOpenFAQ] = useState(null);

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background px-5 py-8 md:px-10">

      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-muted">
          <CircleHelp size={17} />
          Help Center
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-dark md:text-4xl">
          How can we <span className="hand-circle">help?</span>
        </h1>

        <p className="mt-3 max-w-xl text-muted">
          Find answers, explore guides, and learn how to get the most out of
          StudyMate AI.
        </p>
      </div>

      {/* Search */}
      <div className="soft-shadow mb-10 flex max-w-2xl items-center gap-3 rounded-2xl border border-border bg-white px-5 py-4">
        <Search size={21} className="text-muted" />

        <input
          type="text"
          placeholder="Search for help..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </div>

      {/* Guides */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-bold text-dark">
          Getting started
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {guides.map((guide, index) => {
            const Icon = guide.icon;

            return (
              <div
                key={index}
                className="soft-shadow rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1"
              >
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl ${guide.color}`}
                >
                  <Icon size={23} className="text-dark" />
                </div>

                <h3 className="mb-2 font-bold text-dark">
                  {guide.title}
                </h3>

                <p className="text-sm leading-6 text-muted">
                  {guide.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQs */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-bold text-dark">
          Frequently asked questions
        </h2>

        <div className="max-w-3xl space-y-3">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isOpen = openFAQ === index;

              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-border bg-white"
                >
                  <button
                    onClick={() =>
                      setOpenFAQ(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-semibold text-dark">
                      {faq.question}
                    </span>

                    {isOpen ? (
                      <ChevronUp size={19} />
                    ) : (
                      <ChevronDown size={19} />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-border px-5 py-4 text-sm leading-7 text-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <p className="rounded-xl bg-white p-5 text-sm text-muted">
              No matching questions found.
            </p>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="soft-shadow max-w-3xl rounded-3xl bg-dark p-7 text-white md:p-9">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-dark">
          <Mail size={23} />
        </div>

        <h2 className="mb-2 text-2xl font-bold">
          Still need help?
        </h2>

        <p className="mb-6 max-w-lg text-sm leading-6 text-gray-300">
          Have a question or facing an issue? Get in touch with our support
          team.
        </p>

        <a
          href="mailto:support@studymateai.com"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-dark transition hover:bg-[#A6D875]"
        >
          Contact Support
          <ExternalLink size={16} />
        </a>
      </section>

      {/* Footer */}
      <div className="mt-10 flex items-center gap-2 text-sm text-muted">
        <Sparkles size={16} />
        Made for smarter learning with StudyMate AI.
      </div>
    </div>
  );
}