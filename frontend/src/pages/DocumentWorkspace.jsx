import { useState } from "react";

import { Document, Page, pdfjs } from "react-pdf";

import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import { getDocumentFileUrl } from "../services/documentService";
import { askQuestion } from "../services/chatService";
import { summarizeDocument } from "../services/summaryService";

import {
  ArrowLeft,
  FileText,
  Send,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  BookOpen,
  Lightbulb,
  MessageSquare,
} from "lucide-react";

// PDF Worker Configuration
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

// Suggested questions
const suggestions = [
  "Summarize this document",
  "Explain the important concepts",
  "Generate exam questions",
];

export default function DocumentWorkspace({ document, onBack }) {

  const [summary, setSummary] = useState("");
const [summaryLoading, setSummaryLoading] = useState(false);
const [summaryError, setSummaryError] = useState("");

  // Chat States
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");

  // PDF States
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);


  const handleSummarize = async () => {
  if (!document?.document_id || summaryLoading) return;

  setSummaryLoading(true);
  setSummaryError("");

  try {
    const response = await summarizeDocument(
      document.document_id
    );

    setSummary(response.summary);
  } catch (error) {
    console.error("Summary error:", error);

    setSummaryError(
      error.response?.data?.detail ||
      "Unable to generate summary."
    );
  } finally {
    setSummaryLoading(false);
  }
};

  // Document Information
  const documentName =
    document?.filename || document?.name || "Study Document";

  const pdfUrl = document?.document_id
    ? getDocumentFileUrl(document.document_id)
    : null;

  // PDF Loading Success
  const handleLoadSuccess = ({ numPages }) => {
    setTotalPages(numPages);
    setCurrentPage(1);
    setLoading(false);
    setError("");
  };

  // PDF Loading Error
  const handleLoadError = (error) => {
    console.error("PDF loading error:", error);

    setLoading(false);
    setError("Unable to load PDF. Please check the file.");
  };

  // Submit Question to Backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || chatLoading) return;

    if (!document?.document_id) {
      setChatError("Please select a document first.");
      return;
    }

    // Clear input and previous error
    setQuestion("");
    setChatError("");

    // Display user message
    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setChatLoading(true);

    try {
      // Call FastAPI
      const response = await askQuestion(
        document.document_id,
        userQuestion
      );

      // Display AI response
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          content: response.answer,
          sources: response.sources || [],
        },
      ]);

    } catch (error) {
      console.error("Chat error:", error);

      setChatError(
        error.response?.data?.detail ||
        "Unable to generate an answer. Please try again."
      );

    } finally {
      setChatLoading(false);
    }
  };

  // Previous PDF Page
  const previousPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  // Next PDF Page
  const nextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  return (
    <div className="flex h-[calc(100vh-9rem)] flex-col">

      {/* Header */}

      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">

        <div className="flex items-center gap-3">

          <button
            onClick={onBack}
            className="rounded-full border border-border bg-white p-2.5 hover:bg-background"
          >
            <ArrowLeft size={19} />
          </button>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F5D8]">
            <FileText size={22} />
          </div>

          <div>
            <h1 className="font-extrabold">
              {documentName}
            </h1>

            <p className="text-xs text-muted">
              PDF Document · {totalPages || "Loading..."} pages
            </p>
          </div>

        </div>

        {/* Download PDF */}

        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-sm font-semibold"
          >
            <Download size={16} />
            Download
          </a>
        )}

      </div>

      {/* Main Workspace */}

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">

        {/* PDF Viewer */}

        <section className="flex min-h-[450px] flex-col overflow-hidden rounded-2xl border border-border bg-white">

          {/* Toolbar */}

          <div className="flex items-center justify-between border-b border-border px-4 py-3">

            <div className="flex items-center gap-2">
              <BookOpen size={18} />

              <span className="text-sm font-bold">
                Document Preview
              </span>
            </div>

            {/* Zoom Controls */}

            <div className="flex items-center gap-3">

              <button
                onClick={() => setZoom((z) => Math.max(50, z - 10))}
                disabled={!pdfUrl}
                className="text-muted hover:text-dark disabled:opacity-30"
              >
                <ZoomOut size={18} />
              </button>

              <span className="text-xs font-semibold">
                {zoom}%
              </span>

              <button
                onClick={() => setZoom((z) => Math.min(150, z + 10))}
                disabled={!pdfUrl}
                className="text-muted hover:text-dark disabled:opacity-30"
              >
                <ZoomIn size={18} />
              </button>

            </div>

          </div>

          {/* PDF Content */}

          <div className="flex flex-1 justify-center overflow-auto bg-[#F1F0E9] p-5">

            {!pdfUrl ? (

              <div className="flex flex-col items-center justify-center text-center">

                <FileText size={45} className="text-muted" />

                <h3 className="mt-4 font-extrabold">
                  No PDF selected
                </h3>

                <p className="mt-2 text-sm text-muted">
                  Upload or select a PDF to view its contents.
                </p>

              </div>

            ) : error ? (

              <div className="m-auto text-center">

                <FileText size={40} className="mx-auto text-red-400" />

                <p className="mt-4 text-sm font-semibold">
                  {error}
                </p>

              </div>

            ) : (

              <Document
                key={document.document_id}
                file={pdfUrl}
                onLoadSuccess={handleLoadSuccess}
                onLoadError={handleLoadError}
                loading={
                  <p className="m-auto text-sm text-muted">
                    Loading PDF...
                  </p>
                }
              >

                {loading ? (

                  <p className="text-sm text-muted">
                    Preparing document...
                  </p>

                ) : (

                  <Page
                    pageNumber={currentPage}
                    scale={zoom / 100}
                    renderTextLayer={true}
                    renderAnnotationLayer={true}
                    className="shadow-lg"
                  />

                )}

              </Document>

            )}

          </div>

          {/* Pagination */}

          <div className="flex items-center justify-center gap-5 border-t border-border px-4 py-3">

            <button
              onClick={previousPage}
              disabled={!pdfUrl || currentPage <= 1}
              className="rounded-lg p-2 hover:bg-background disabled:opacity-30"
            >
              <ChevronLeft size={19} />
            </button>

            <span className="text-sm font-semibold">
              Page {currentPage} / {totalPages || "--"}
            </span>

            <button
              onClick={nextPage}
              disabled={!pdfUrl || currentPage >= totalPages}
              className="rounded-lg p-2 hover:bg-background disabled:opacity-30"
            >
              <ChevronRight size={19} />
            </button>

          </div>

        </section>

        {/* AI Assistant */}

        <section className="flex min-h-[450px] flex-col overflow-hidden rounded-2xl border border-border bg-white">

          {/* AI Header */}

          <div className="flex items-center gap-3 border-b border-border p-5">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F5D8]">
              <Sparkles size={22} />
            </div>

            <div>
              <h2 className="font-extrabold">
                AI Assistant
              </h2>

              <p className="text-xs text-muted">
                Ask anything about this document
              </p>
            </div>

          </div>

          {/* Chat Messages */}

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">

            {/* Welcome Message */}

            {messages.length === 0 && (

              <div className="m-auto w-full text-center">

                <div className="mb-4 flex justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7F5D8]">
                    <MessageSquare size={25} />
                  </div>
                </div>

                <h3 className="text-lg font-black">
                  Let's explore your document.
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Ask questions and get answers based on your uploaded study material.
                </p>

                {/* Suggested Questions */}

                <div className="mt-8 w-full space-y-3">

                  {suggestions.map((item, index) => (

                    <button
                      key={item}
                      onClick={() => setQuestion(item)}
                      className="flex w-full items-center gap-3 rounded-xl border border-border p-3 text-left text-xs font-semibold transition hover:border-[#B8E986] hover:bg-background"
                    >

                      {index === 0 && <BookOpen size={17} />}

                      {index === 1 && <Lightbulb size={17} />}

                      {index === 2 && <MessageSquare size={17} />}

                      {item}

                    </button>

                  ))}

                </div>

              </div>

            )}

            {/* Conversation History */}

            {messages.map((message, index) => (

              <div
                key={index}
                className={`max-w-[90%] rounded-2xl p-4 text-sm ${
                  message.role === "user"
                    ? "ml-auto bg-[#E7F5D8]"
                    : "mr-auto border border-border bg-white"
                }`}
              >

                <p className="whitespace-pre-wrap">
                  {message.content}
                </p>

                {/* Source References */}

                {message.sources?.length > 0 && (

                  <div className="mt-3 border-t border-border pt-2">

                    <p className="mb-2 text-xs font-bold text-muted">
                      Sources
                    </p>

                    {message.sources.map((source, sourceIndex) => (

                      <p
                        key={sourceIndex}
                        className="text-xs text-muted"
                      >
                        Page {source.page}
                      </p>

                    ))}

                  </div>

                )}

              </div>

            ))}

            {/* Loading */}

            {chatLoading && (

              <div className="mr-auto rounded-xl bg-background p-3 text-sm text-muted">
                <span className="animate-pulse">
                  AI is thinking...
                </span>
              </div>

            )}

            {/* Error */}

            {chatError && (

              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-500">
                {chatError}
              </p>

            )}

          </div>

          {/* Chat Input */}

          <form
            onSubmit={handleSubmit}
            className="border-t border-border p-4"
          >

            <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-2">

              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about this document..."
                className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-muted"
              />

              <button
                type="submit"
                disabled={!question.trim() || chatLoading}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-dark text-white hover:bg-black disabled:opacity-40"
              >
                <Send size={17} />
              </button>

            </div>

            <p className="mt-3 text-center text-[10px] text-muted">
              AI-generated answers should be verified against the source.
            </p>

          </form>

        </section>

      </div>

    </div>
  );
}
