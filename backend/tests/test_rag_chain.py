from src.rag.loader import load_pdf
from src.rag.splitter import split_documents
from src.rag.vector_store import create_vector_store
from src.rag.retriever import get_retriever
from src.rag.chain import create_rag_chain


# Step 1: Load PDF
documents = load_pdf("tests/pdfs/sample.pdf")

# Step 2: Split PDF
chunks = split_documents(documents)

# Step 3: Store in ChromaDB
vector_store = create_vector_store(chunks)

# Step 4: Create retriever
retriever = get_retriever(vector_store, k=4)

# Step 5: Create RAG chain
rag_chain = create_rag_chain(retriever)

# Step 6: Ask question
response = rag_chain.invoke({
    "question": "What are the five laws of gold?"
})

print("\nSTUDYMATE AI RESPONSE")
print(response)