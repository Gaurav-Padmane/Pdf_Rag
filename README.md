# 📄 pdf_rag

### AI-Powered PDF Question Answering & Summarization using RAG

**pdf_rag** is an AI-powered PDF document question-answering and summarization application built using Retrieval-Augmented Generation (RAG). It allows users to upload PDF documents, extract and process their content, and interact with them through natural language queries.

The application retrieves relevant information from documents and uses Large Language Models (LLMs) to generate context-aware responses.

---

## 🚀 Features

- **PDF Upload:** Upload and process PDF documents.
- **Text Extraction:** Extract text from PDF files using PyMuPDF.
- **Document Chunking:** Split extracted text into smaller, manageable chunks.
- **Vector Embeddings:** Convert document chunks into numerical representations.
- **Vector Database:** Store and retrieve embeddings using ChromaDB.
- **Semantic Search:** Retrieve relevant document content based on user queries.
- **AI Question Answering:** Generate context-aware answers using LLMs.
- **Document Summarization:** Generate meaningful summaries from PDF content.
- **RAG Pipeline:** Implement an end-to-end Retrieval-Augmented Generation workflow.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Tailwind CSS |
| Backend | Python, FastAPI |
| LLM Framework | LangChain |
| Language Model | OpenAI |
| Embeddings | OpenAI Embeddings |
| Vector Database | ChromaDB |
| PDF Processing | PyMuPDF |
| API Testing | Swagger UI, Postman |
| Server | Uvicorn |
| Version Control | Git, GitHub |



## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

```bash
cd pdf_rag
```

### 2. Backend Setup

Navigate to the backend directory.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate the environment.

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Variables

Create a `.env` file inside the backend directory.

```env
OPENAI_API_KEY=your_openai_api_key
```

Never commit your API keys or `.env` file to GitHub.

### 5. Run the Backend

Start the FastAPI development server.

```bash
python -m uvicorn src.main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 🧠 Understanding RAG

Retrieval-Augmented Generation (RAG) combines information retrieval with Large Language Models.

Instead of relying entirely on the knowledge stored in an LLM, RAG retrieves relevant information from external documents and provides it as context to the model.

### RAG Workflow

1. **Document Loading:** Load PDF documents.
2. **Text Extraction:** Extract readable text using PyMuPDF.
3. **Text Splitting:** Divide documents into smaller chunks.
4. **Embedding Generation:** Convert chunks into vector embeddings.
5. **Vector Storage:** Store embeddings in ChromaDB.
6. **Retrieval:** Find relevant chunks using semantic similarity.
7. **Generation:** Pass retrieved context and user questions to the LLM.
8. **Response:** Generate context-aware answers.

---

## 🎯 Learning Objectives

This project demonstrates practical implementation of:

- LangChain fundamentals
- LLM integration
- Prompt engineering
- Output parsers
- Chains and LCEL
- Document loading and processing
- Text splitting and chunking
- Vector embeddings
- Vector databases
- Semantic search
- Retrieval-Augmented Generation
- FastAPI development
- REST API integration

---

## 🔮 Future Enhancements

- Support for multiple PDF documents.
- Conversational memory.
- Source citations and page references.
- Advanced document retrieval.
- Streaming AI responses.
- Document management and history.
- LlamaIndex-based RAG implementation.
- Improved retrieval using hybrid search and reranking.

---

## 👨‍💻 Author

**Gaurav Padmane**

Electronics & Telecommunication Engineering Student  
Aspiring AI Engineer | Generative AI | Agentic AI | Full-Stack Development

---

## 📜 License

This project is developed for educational and learning purposes.