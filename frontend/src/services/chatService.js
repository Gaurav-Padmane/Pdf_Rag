import api from "./api";

// Ask a question about a specific document
export const askQuestion = async (documentId, question) => {
  try {
    const response = await api.post("/api/chat/ask", {
      document_id: documentId,
      question: question,
    });

    return response.data;
  } catch (error) {
    console.error(
      "Chat API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};