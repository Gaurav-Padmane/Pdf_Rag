import {
  FileText,
  Files,
  MessageCircleQuestion,
  Plus,
  File,
  ArrowUpRight,
  Sparkles,
  BookOpen,
} from "lucide-react";

const stats = [
  {
    title: "Documents",
    value: "03",
    icon: FileText,
    color: "bg-[#E7F5D8]",
  },
  {
    title: "Total Pages",
    value: "256",
    icon: Files,
    color: "bg-[#FFF2C9]",
  },
  {
    title: "Questions Asked",
    value: "--",
    icon: MessageCircleQuestion,
    color: "bg-[#E8E7FF]",
  },
];

const documents = [
  {
    name: "Machine Learning Notes",
    pages: 174,
    type: "PDF DOCUMENT",
  },
  {
    name: "Data Structures",
    pages: 60,
    type: "PDF DOCUMENT",
  },
];

export default function Dashboard({ onNavigate, onUpload }) {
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

        <div className="mb-5">
          <h2 className="text-xl font-extrabold">
            Your Progress
          </h2>

          <p className="mt-1 text-sm text-muted">
            A quick look at your learning activity.
          </p>
        </div>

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
                  {stat.value}
                </h3>

              </div>
            );
          })}

        </div>

      </section>

      {/* Documents */}
      <section>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-xl font-extrabold">
              My Documents
            </h2>

            <p className="mt-1 text-sm text-muted">
              All your learning materials in one place.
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {documents.map((doc, index) => (

            <div
              key={doc.name}
              className="soft-shadow group rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1"
            >

              <div className="mb-6 flex items-center justify-between">

                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                  index === 0 ? "bg-[#E7F5D8]" : "bg-[#FFF2C9]"
                }`}>
                  <File size={25} />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-muted transition group-hover:text-dark"
                />

              </div>

              <p className="text-xs font-bold tracking-wider text-muted">
                {doc.type}
              </p>

              <h3 className="mt-2 text-lg font-extrabold">
                {doc.name}
              </h3>

              <p className="mt-2 text-sm text-muted">
                {doc.pages} pages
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
