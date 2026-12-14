import { useState } from "react";

import {
  Sparkles,
  Send,
  Paperclip,
  BookOpen,
  FileText,
  Lightbulb,
  ArrowUpRight,
  Loader2,
} from "lucide-react";

import { askQuestion } from "../services/chatService";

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
    prompt: "Summarize the important concepts in this document.",
  },
  {
    icon: Lightbulb,
    title: "Generate questions",
    description: "Create practice questions to test my understanding.",
    prompt: "Generate practice questions from this document.",
  },
];

export default function AIChat({ document }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    if (!document?.document_id) {
      setError("Please select a PDF document before asking a question.");
      return;
    }

    setError("");
    setQuestion("");

    setMessages((previous) => [
      ...previous,
      { role: "user", content: userQuestion },
    ]);

    setLoading(true);

    try {
      const response = await askQuestion(
        document.document_id,
        userQuestion
      );

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: response.answer,
          sources: response.sources || [],
        },
      ]);
    } catch (err) {
      console.error("AI Chat Error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to get a response. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col">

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
          Ask questions, understand difficult concepts and explore your study materials with AI.
        </p>

        {document?.filename && (
          <p className="mt-4 text-xs font-semibold text-muted">
            Selected document: {document.filename}
          </p>
        )}

        {!document?.document_id && (
          <p className="mt-4 text-xs text-amber-700">
            Select a PDF document to start asking questions.
          </p>
        )}

        {messages.length === 0 && (
          <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">

            {suggestions.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.title}
                  type="button"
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
        )}

        {messages.length > 0 && (
          <div className="mt-10 space-y-5 text-left">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`rounded-2xl p-5 ${
                  message.role === "user"
                    ? "ml-8 bg-[#E7F5D8]"
                    : "mr-8 border border-border bg-white"
                }`}
              >
                <p className="mb-2 text-xs font-bold text-muted">
                  {message.role === "user" ? "YOU" : "STUDYMATE AI"}
                </p>

                <p className="whitespace-pre-wrap text-sm leading-7">
                  {message.content}
                </p>

                {message.sources?.length > 0 && (
                  <div className="mt-4 border-t border-border pt-3">
                    <p className="mb-2 text-xs font-bold text-muted">
                      SOURCES
                    </p>

                    {message.sources.map((source, sourceIndex) => (
                      <p key={sourceIndex} className="text-xs text-muted">
                        Page {source.page}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {loading && (
          <div className="mt-5 flex items-center justify-center gap-2 text-sm text-muted">
            <Loader2 size={16} className="animate-spin" />
            StudyMate AI is thinking...
          </div>
        )}

        {error && (
          <p className="mt-4 text-sm text-red-500">{error}</p>
        )}

      </section>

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
                disabled
                title="PDF selection will be connected through My Library."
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
              disabled={!question.trim() || loading}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-dark text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Send size={17} />
              )}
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