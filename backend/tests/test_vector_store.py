from src.rag.loader import load_pdf
from src.rag.splitter import split_documents
from src.rag.vector_store import create_vector_store


# Step 1: Load PDF
documents = load_pdf("tests/pdfs/sample.pdf")

# Step 2: Split PDF into chunks
chunks = split_documents(documents)

print("Total chunks:", len(chunks))


# Step 3: Store chunks in ChromaDB
vector_store = create_vector_store(chunks)

print("\nDocuments successfully stored in ChromaDB!")


# Step 4: Search similar content
results = vector_store.similarity_search(
    "What is the main topic of this document?",
    k=3
)


# Step 5: Display results
print("\nRETRIEVED DOCUMENTS")

for index, document in enumerate(results, start=1):

    print(f"\nResult {index}")
    print("Metadata:", document.metadata)
    print("Content:", document.page_content[:300])
    
#  Component	               Purpose
#---------------------------------------------------------
# Chroma	            LangChain integration with ChromaDB
# get_embeddings()	    Initializes NVIDIA embedding model
# from_documents()	    Stores chunks and their embeddings
# collection_name	    Identifies our document collection
# persist_directory	    Saves the database locally