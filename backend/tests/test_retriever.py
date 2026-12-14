from src.rag.embeddings import get_embeddings
from src.rag.vector_store import COLLECTION_NAME, DB_DIR
from src.rag.retriever import get_retriever
from langchain_chroma import Chroma

# Connect to existing ChromaDB
vector_store = Chroma(
    collection_name=COLLECTION_NAME,
    embedding_function=get_embeddings(),
    persist_directory=str(DB_DIR)
)

# Select one uploaded document
document_id = "68e05d9b-29fb-4957-9c34-13a49466553c"

# Create document-specific retriever
retriever = get_retriever(
    vector_store,
    document_id=document_id,
    k=4
)

# Ask a question
results = retriever.invoke(
    "What are the five laws of gold?"
)

print("Retrieved chunks:", len(results))

for index, document in enumerate(results, start=1):
    print(f"\nResult {index}")
    print("Document ID:", document.metadata.get("document_id"))
    print("Page:", document.metadata.get("page"))
    print("Content:", document.page_content[:300])