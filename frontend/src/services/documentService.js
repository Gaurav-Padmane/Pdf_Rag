import api from "./api";

// Upload PDF
export const uploadDocument = async (file, onProgress) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    "/api/documents/upload",
    formData,
    {
      onUploadProgress: (event) => {
        if (onProgress && event.total) {
          const percentage = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress(percentage);
        }
      },
    }
  );

  return response.data;
};

// Fetch all documents
export const getDocuments = async () => {
  const response = await api.get("/api/documents/");
  return response.data;
};

// Fetch individual document
export const getDocument = async (documentId) => {
  const response = await api.get(
    `/api/documents/${documentId}`
  );

  return response.data;
};

// Rename document
export const renameDocument = async (documentId, filename) => {
  const response = await api.patch(
    `/api/documents/${documentId}/rename`,
    { filename }
  );

  return response.data;
};

// Delete document
export const deleteDocument = async (documentId) => {
  const response = await api.delete(
    `/api/documents/${documentId}`
  );

  return response.data;
};

// Get PDF URL
export const getDocumentFileUrl = (documentId) => {
  return `http://127.0.0.1:8000/api/documents/${documentId}/file`;
};