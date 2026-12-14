import { useEffect, useState } from "react";

import {
  FileText,
  Files,
  Database,
  Plus,
  File,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Loader2,
  RefreshCw,
} from "lucide-react";

import { getDocuments } from "../services/documentService";

export default function Dashboard({ onNavigate, onUpload }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch documents from backend
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getDocuments();

      const documentList = Array.isArray(result)
        ? result
        : result.documents ?? [];

      setDocuments(documentList);
    } catch (err) {
      console.error("Dashboard API Error:", err);
      setError("Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Calculate statistics
  const totalDocuments = documents.length;

  const totalPages = documents.reduce(
    (total, doc) => total + (Number(doc.total_pages) || 0),
    0
  );

  const totalChunks = documents.reduce(
    (total, doc) => total + (Number(doc.total_chunks) || 0),
    0
  );

  // Dynamic statistics
  const stats = [
    {
      title: "Documents",
      value: totalDocuments,
      icon: FileText,
      color: "bg-[#E7F5D8]",
    },
    {
      title: "Total Pages",
      value: totalPages,
      icon: Files,
      color: "bg-[#FFF2C9]",
    },
    {
      title: "Total Chunks",
      value: totalChunks,
      icon: Database,
      color: "bg-[#E8E7FF]",
    },
  ];

  // Latest uploaded documents
  const recentDocuments = [...documents]
    .sort((a, b) => {
      return (
        new Date(b.uploaded_at || b.created_at || 0) -
        new Date(a.uploaded_at || a.created_at || 0)
      );
    })
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-10">

      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#E7F5D8] p-8 md:p-12">

        <div className="relative z-10 max-w-2xl">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-xs font-bold">
            <Sparkles size={15} />
            YOUR PERSONAL AI STUDY PARTNER
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-5xl">
            Make learning
            <br />
            <span className="hand-circle">
              effortless.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-dark/70">
            Upload your notes, ask questions and understand
            difficult concepts with your personal AI learning
            companion.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            {/* Start Learning */}
            <button
              onClick={() => onNavigate("AI Chat")}
              className="flex items-center gap-2 rounded-full bg-dark px-6 py-3.5 text-sm font-bold text-white transition hover:bg-black"
            >
              Start Learning
              <ArrowUpRight size={17} />
            </button>

            {/* Explore Library */}
            <button
              onClick={() => onNavigate("My Library")}
              className="flex items-center gap-2 rounded-full border border-dark/20 bg-white/60 px-6 py-3.5 text-sm font-bold transition hover:bg-white"
            >
              <BookOpen size={17} />
              Explore Library
            </button>

          </div>

        </div>

        {/* Decorative Illustration */}
        <div className="pointer-events-none absolute -bottom-12 -right-8 hidden h-72 w-72 items-center justify-center rounded-full bg-[#F9D96B] md:flex">

          <div className="flex h-40 w-40 rotate-[-8deg] items-center justify-center rounded-[35px] border-4 border-dark bg-white shadow-xl">

            <GraduationIllustration />

          </div>

          <div className="absolute right-12 top-10 rotate-12">
            <Sparkles size={35} />
          </div>

        </div>

      </section>

      {/* Statistics */}
      <section>

        <div className="mb-5 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-extrabold">
              Your Progress
            </h2>

            <p className="mt-1 text-sm text-muted">
              A quick look at your learning activity.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchDashboardData}
            disabled={loading}
            className="rounded-full border border-border bg-white p-3 text-muted transition hover:bg-background hover:text-dark disabled:opacity-50"
            title="Refresh dashboard"
          >
            <RefreshCw
              size={17}
              className={loading ? "animate-spin" : ""}
            />
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-white p-10 text-sm text-muted">
            <Loader2 size={18} className="animate-spin" />
            Loading statistics...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">

            <p className="text-sm text-red-600">
              {error}
            </p>

            <button
              onClick={fetchDashboardData}
              className="mt-3 text-sm font-bold text-dark underline"
            >
              Try Again
            </button>

          </div>
        )}

        {/* Statistics Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="soft-shadow rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1"
                >

                  <div className="flex items-center justify-between">

                    <p className="text-sm font-semibold text-muted">
                      {stat.title}
                    </p>

                    <div className={`rounded-xl p-3 ${stat.color}`}>
                      <Icon size={21} />
                    </div>

                  </div>

                  <h3 className="mt-5 text-3xl font-black">
                    {stat.value.toLocaleString("en-IN")}
                  </h3>

                </div>
              );
            })}

          </div>
        )}

      </section>

      {/* Documents */}
      <section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-xl font-extrabold">
              My Documents
            </h2>

            <p className="mt-1 text-sm text-muted">
              Your recently uploaded learning materials.
            </p>
          </div>

          {/* Upload PDF */}
          <button
            onClick={onUpload}
            className="flex items-center gap-2 rounded-full bg-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
          >
            <Plus size={18} />
            Upload PDF
          </button>

        </div>

        {/* Loading */}
        {loading && (
          <div className="py-10 text-center text-sm text-muted">
            Loading documents...
          </div>
        )}

        {/* Documents */}
        {!loading && !error && recentDocuments.length > 0 && (

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {recentDocuments.map((doc, index) => (

              <div
                key={doc.document_id}
                className="soft-shadow group rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1"
              >

                <div className="mb-6 flex items-center justify-between">

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      index % 2 === 0
                        ? "bg-[#E7F5D8]"
                        : "bg-[#FFF2C9]"
                    }`}
                  >
                    <File size={25} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-muted transition group-hover:text-dark"
                  />

                </div>

                <p className="text-xs font-bold tracking-wider text-muted">
                  PDF DOCUMENT
                </p>

                <h3 className="mt-2 break-words text-lg font-extrabold">
                  {doc.filename}
                </h3>

                <p className="mt-2 text-sm text-muted">
                  {doc.total_pages ?? 0} pages
                </p>

                <button
                  onClick={() => onNavigate("My Library")}
                  className="mt-6 w-full rounded-full border border-border py-3 text-sm font-bold transition hover:border-dark hover:bg-dark hover:text-white"
                >
                  Open Document
                </button>

              </div>

            ))}

          </div>

        )}

        {/* Empty State */}
        {!loading && !error && recentDocuments.length === 0 && (

          <div className="rounded-3xl border border-dashed border-border bg-white p-12 text-center">

            <FileText
              size={42}
              className="mx-auto text-muted"
            />

            <h3 className="mt-4 text-lg font-extrabold">
              No documents yet
            </h3>

            <p className="mt-2 text-sm text-muted">
              Upload your first PDF to see your learning progress here.
            </p>

            <button
              onClick={onUpload}
              className="mt-5 rounded-full bg-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-black"
            >
              Upload Your First PDF
            </button>

          </div>

        )}

        {/* View All */}
        {!loading && !error && documents.length > 3 && (
          <div className="mt-6 text-center">

            <button
              onClick={() => onNavigate("My Library")}
              className="text-sm font-bold text-dark underline underline-offset-4"
            >
              View All Documents
            </button>

          </div>
        )}

      </section>

    </div>
  );
}

function GraduationIllustration() {
  return (
    <div className="flex flex-col items-center">
      <GraduationIcon />
      <span className="mt-2 text-xs font-black">
        LEARN MORE!
      </span>
    </div>
  );
}

function GraduationIcon() {
  return (
    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#B8E986]">
      <BookOpen size={42} strokeWidth={2.5} />
    </div>
  );
}