import { useRef, useState } from "react";

import {
  Upload,
  FileText,
  X,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";

import { uploadDocument } from "../../services/documentService";

export default function UploadModal({ onClose, onUploadSuccess }) {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const MAX_FILE_SIZE = 20 * 1024 * 1024;

  const handleFileSelection = (selectedFile) => {
    setError("");
    setSuccess(false);
    setProgress(0);
    setFile(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" ||
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Only PDF files are allowed.");
      return;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File size must be less than 20 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleUpload = async () => {
    if (!file || uploading) return;

    try {
      setUploading(true);
      setError("");

      const result = await uploadDocument(file, setProgress);

      setSuccess(true);

      onUploadSuccess?.(result);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Upload failed. Please try again.",
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">Upload Document</h2>

            <p className="mt-1 text-sm text-muted">
              Add study materials to your library.
            </p>
          </div>

          <button
            onClick={onClose}
            disabled={uploading}
            className="rounded-full p-2 hover:bg-background"
          >
            <X size={20} />
          </button>
        </div>

        {/* File Selection */}
        {!success && (
          <div
            onClick={() => !uploading && fileInputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed border-border bg-background p-10 text-center transition ${
              uploading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-green-500"
            }`}
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E7F5D8]">
              <Upload size={28} />
            </div>

            <h3 className="mt-5 font-extrabold">Choose a PDF file</h3>

            <p className="mt-2 text-sm text-muted">
              Click to browse your files
            </p>

            <p className="mt-3 text-xs text-muted">
              PDF only · Maximum size 20 MB
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              hidden
              onChange={(e) => handleFileSelection(e.target.files?.[0])}
            />
          </div>
        )}

        {/* Selected File */}
        {file && !success && (
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-border p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E7F5D8]">
              <FileText size={22} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{file.name}</p>

              <p className="text-xs text-muted">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>

            {!uploading && (
              <button
                onClick={() => setFile(null)}
                className="text-muted hover:text-red-500"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}

        {/* Progress */}
        {uploading && (
          <div className="mt-5">
            <div className="mb-2 flex justify-between text-xs font-semibold">
              <span>Uploading...</span>
              <span>{progress}%</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-background">
              <div
                className="h-full rounded-full bg-dark transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Success */}
        {success && (
          <div className="py-8 text-center">
            <CheckCircle size={48} className="mx-auto text-green-600" />

            <h3 className="mt-4 text-lg font-black">Upload Successful!</h3>

            <p className="mt-2 text-sm text-muted">
              Your document has been added to your library.
            </p>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            <AlertCircle size={18} />
            {error}
          </div>
        )}

        {/* Actions */}
        {/* Actions */}
        <div className="mt-7 flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={uploading}
            className="rounded-full border border-border px-5 py-3 text-sm font-bold"
          >
            {success ? "Close" : "Cancel"}
          </button>

          {!success && (
            <button
              onClick={handleUpload}
              disabled={!file || uploading}
              className="flex items-center gap-2 rounded-full bg-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-black disabled:cursor-not-allowed disabled:opacity-50"
            >
              {uploading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload size={18} />
                  Upload PDF
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
