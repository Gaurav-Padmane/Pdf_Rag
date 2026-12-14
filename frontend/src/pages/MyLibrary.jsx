import {
  Search,
  Plus,
  FileText,
  Trash2,
  Pencil,
  FolderOpen,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";

import { useEffect, useState } from "react";

import UploadModal from "../components/ui/UploadModal";

import {
  getDocuments,
  deleteDocument,
  renameDocument,
} from "../services/documentService";

export default function MyLibrary({
  onOpenDocument,
  searchQuery = "",
  onSearchChange,
}) {
  const [documents, setDocuments] = useState([]);
  const [showUpload, setShowUpload] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const [deletingId, setDeletingId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);

  // Fetch documents
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        setLoading(true);
        setError("");

        const result = await getDocuments();

        const documentList = Array.isArray(result)
          ? result
          : result.documents ?? [];

        setDocuments(documentList);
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
    setActionError("");
  };

  // Rename document
  const handleRenameDocument = async (document) => {
    const currentName = document.filename || "";

    const enteredName = window.prompt(
      "Enter a new document name:",
      currentName
    );

    if (enteredName === null) return;

    const newName = enteredName.trim();

    if (!newName) {
      setActionError("Document name cannot be empty.");
      return;
    }

    if (newName === currentName) return;

    try {
      setRenamingId(document.document_id);
      setActionError("");

      const result = await renameDocument(
        document.document_id,
        newName
      );

      setDocuments((previous) =>
        previous.map((doc) =>
          doc.document_id === document.document_id
            ? {
                ...doc,
                filename: result.filename,
              }
            : doc
        )
      );
    } catch (err) {
      console.error("Error renaming document:", err);

      setActionError(
        err.response?.data?.detail ||
        "Unable to rename document. Please try again."
      );
    } finally {
      setRenamingId(null);
    }
  };

  // Delete document
  const handleDeleteDocument = async (documentId, filename) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${filename}"?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(documentId);
      setActionError("");

      await deleteDocument(documentId);

      setDocuments((previous) =>
        previous.filter(
          (doc) => doc.document_id !== documentId
        )
      );
    } catch (err) {
      console.error("Error deleting document:", err);

      setActionError(
        err.response?.data?.detail ||
        "Unable to delete document. Please try again."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Search filtering
  const filteredDocuments = documents.filter((doc) =>
    doc.filename
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase().trim())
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
            value={searchQuery}
            onChange={(e) =>
              onSearchChange?.(e.target.value)
            }
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />

        </div>

        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold"
        >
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

        {/* Fetch Error */}
        {!loading && error && (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        )}

        {/* Action Error */}
        {!loading && actionError && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {actionError}
          </div>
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

                  {/* Document Actions */}
                  <div className="flex items-center gap-1">

                    {/* Rename */}
                    <button
                      type="button"
                      onClick={() => handleRenameDocument(doc)}
                      disabled={
                        renamingId === doc.document_id ||
                        deletingId === doc.document_id
                      }
                      className="rounded-full p-2 text-muted transition hover:bg-[#E7F5D8] hover:text-dark disabled:opacity-50"
                      aria-label={`Rename ${doc.filename}`}
                      title="Rename document"
                    >
                      <Pencil size={18} />
                    </button>

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() =>
                        handleDeleteDocument(
                          doc.document_id,
                          doc.filename
                        )
                      }
                      disabled={
                        deletingId === doc.document_id ||
                        renamingId === doc.document_id
                      }
                      className="rounded-full p-2 text-muted transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                      aria-label={`Delete ${doc.filename}`}
                      title="Delete document"
                    >
                      <Trash2 size={19} />
                    </button>

                  </div>

                </div>

                <p className="text-xs font-bold tracking-wider text-muted">
                  PDF DOCUMENT
                </p>

                <h3 className="mt-2 break-words text-lg font-extrabold">
                  {doc.filename}
                </h3>

                <div className="mt-4 space-y-2 text-sm text-muted">

                  <p>
                    {doc.total_pages ?? 0} pages
                  </p>

                  <p>
                    Uploaded{" "}
                    {doc.created_at
                      ? new Date(doc.created_at).toLocaleDateString()
                      : doc.uploaded_at
                        ? new Date(doc.uploaded_at).toLocaleDateString()
                        : "Recently"}
                  </p>

                </div>

                <button
                  onClick={() => onOpenDocument?.(doc)}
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
              {searchQuery
                ? "Try searching with a different document name."
                : "Upload your first PDF to get started."}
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