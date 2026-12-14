import { useState } from "react";

import {
  Sparkles,
  Send,
  Paperclip,
  Plus,
  MessageSquare,
  BookOpen,
  FileText,
  Lightbulb,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";

const suggestions = [
  {
    icon: BookOpen,
    title: "Explain a concept",
    description: "Break down difficult topics into simple explanations.",
    prompt: "Explain a difficult concept in simple words.",
  },
  {
    icon: FileText,
    title: "Summarize my notes",
    description: "Turn lengthy study materials into concise notes.",
    prompt: "Help me summarize my study notes.",
  },
  {
    icon: Lightbulb,
    title: "Generate questions",
    description: "Create practice questions to test my understanding.",
    prompt: "Generate practice questions from my study material.",
  },
];

export default function AIChat() {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim()) return;

    console.log("User question:", question);

    // Backend integration will be implemented later.
    setQuestion("");
  };

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col">

      {/* Welcome Section */}
      <section className="mx-auto w-full max-w-3xl flex-1 pt-12 text-center">

        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-[#E7F5D8]">
          <Sparkles size={30} strokeWidth={2} />
        </div>

        <p className="mb-4 text-xs font-bold tracking-[0.2em] text-muted">
          YOUR AI STUDY COMPANION
        </p>

        <h1 className="text-4xl font-black tracking-tight md:text-5xl">
          What shall we
          <br />
          <span className="hand-circle">learn today?</span>
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted md:text-base">
          Ask questions, understand difficult concepts and
          explore your study materials with AI.
        </p>

        {/* Suggestions */}
        <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">

          {suggestions.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                onClick={() => setQuestion(item.prompt)}
                className="group rounded-2xl border border-border bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#B8E986]"
              >

                <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F5D8]">
                  <Icon size={20} />
                </div>

                <h3 className="text-sm font-extrabold">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-muted">
                  {item.description}
                </p>

                <ArrowUpRight
                  size={17}
                  className="mt-4 text-muted transition group-hover:text-dark"
                />

              </button>
            );
          })}

        </div>

      </section>

      {/* Chat Input */}
      <section className="mx-auto w-full max-w-3xl pb-8 pt-10">

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-border bg-white p-4 shadow-[0_8px_30px_rgba(23,35,27,0.05)]"
        >

          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about your study materials..."
            rows={3}
            className="w-full resize-none bg-transparent p-2 text-sm outline-none placeholder:text-muted"
          />

          <div className="flex items-center justify-between border-t border-border pt-3">

            <div className="flex items-center gap-2">

              <button
                type="button"
                className="flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold text-muted transition hover:bg-background"
              >
                <Paperclip size={16} />
                Attach PDF
              </button>

              <span className="hidden text-xs text-muted sm:inline">
                AI-powered learning
              </span>

            </div>

            <button
              type="submit"
              disabled={!question.trim()}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-dark text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send size={17} />
            </button>

          </div>

        </form>

        <p className="mt-4 text-center text-xs text-muted">
          AI can make mistakes. Verify important information with your study materials.
        </p>

      </section>

    </div>
  );
}