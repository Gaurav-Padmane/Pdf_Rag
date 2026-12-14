import api from "./api";

export const summarizeDocument = async (documentId) => {
  try {
    const response = await api.post(
      `/api/documents/${documentId}/summarize`
    );

    return response.data;
  } catch (error) {
    console.error(
      "Summarization failed:",
      error.response?.data || error.message
    );

    throw error;
  }
};