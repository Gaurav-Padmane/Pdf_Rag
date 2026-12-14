import {
  Search,
  Plus,
  FileText,
  MoreHorizontal,
  FolderOpen,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

import { useEffect, useState } from "react";

import UploadModal from "../components/ui/UploadModal";
import { getDocuments } from "../services/documentService";

export default function MyLibrary({ onOpenDocument }) {
  const [search, setSearch] = useState("");
  const [documents, setDocuments] = useState([]);
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch documents from backend
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getDocuments();

        setDocuments(result.documents ?? result);
      } catch (err) {
        console.error("Error fetching documents:", err);
        setError("Unable to load documents.");
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  // Handle successful upload
  const handleUploadSuccess = (newDocument) => {
    setDocuments((previous) => [
      newDocument,
      ...previous,
    ]);

    setShowUpload(false);
    setError("");
  };

  // Search filtering
  const filteredDocuments = documents.filter((doc) =>
    doc.filename?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Heading */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">
            My Library<span className="text-green-600">.</span>
          </h1>

          <p className="mt-2 text-sm text-muted">
            All your study materials, organized in one place.
          </p>
        </div>

        <button
          onClick={() => setShowUpload(true)}
          className="flex items-center gap-2 rounded-full bg-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-black"
        >
          <Plus size={18} />
          Upload PDF
        </button>
      </section>

      {/* Library Summary */}
      <section className="rounded-3xl bg-[#E7F5D8] p-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="text-sm font-semibold text-dark/60">
              YOUR COLLECTION
            </p>

            <h2 className="mt-2 text-4xl font-black">
              {documents.length} Documents
            </h2>

            <p className="mt-2 text-sm text-dark/70">
              Keep your learning resources accessible anytime.
            </p>
          </div>

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/70">
            <FolderOpen size={38} />
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[240px] flex-1 items-center gap-3 rounded-full border border-border bg-white px-5 py-3">
          <Search size={19} className="text-muted" />

          <input
            type="text"
            placeholder="Search your documents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>

        <button className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold">
          <SlidersHorizontal size={17} />
          Filters
        </button>
      </section>

      {/* Document Grid */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold">
            All Documents
          </h2>

          <span className="text-sm text-muted">
            {filteredDocuments.length} files
          </span>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-muted">
            Loading documents...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        )}

        {/* Documents */}
        {!loading && !error && filteredDocuments.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredDocuments.map((doc, index) => (
              <div
                key={doc.document_id}
                className="soft-shadow group rounded-2xl border border-border bg-white p-6 transition hover:-translate-y-1"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                      index % 2 === 0
                        ? "bg-[#E7F5D8]"
                        : "bg-[#F9F0D9]"
                    }`}
                  >
                    <FileText size={27} />
                  </div>

                  <button className="rounded-full p-2 text-muted transition hover:bg-background hover:text-dark">
                    <MoreHorizontal size={21} />
                  </button>
                </div>

                <p className="text-xs font-bold tracking-wider text-muted">
                  PDF DOCUMENT
                </p>

                <h3 className="mt-2 break-words text-lg font-extrabold">
                  {doc.filename}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-muted">
                  <p>{doc.total_pages ?? 0} pages</p>

                  <p>
                    Uploaded{" "}
                    {doc.created_at
                      ? new Date(doc.created_at).toLocaleDateString()
                      : "Recently"}
                  </p>
                </div>

                <button
                  onClick={() => onOpenDocument(doc)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-bold transition hover:bg-dark hover:text-white"
                >
                  Open Document
                  <ArrowUpRight size={16} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredDocuments.length === 0 && (
          <div className="rounded-3xl border border-dashed border-border bg-white p-12 text-center">
            <FolderOpen
              size={42}
              className="mx-auto text-muted"
            />

            <h3 className="mt-4 text-lg font-extrabold">
              No documents found
            </h3>

            <p className="mt-2 text-sm text-muted">
              Try searching with a different document name.
            </p>
          </div>
        )}
      </section>

      {/* Upload Modal */}
      {showUpload && (
        <UploadModal
          onClose={() => setShowUpload(false)}
          onUploadSuccess={handleUploadSuccess}
        />
      )}

    </div>
  );
}