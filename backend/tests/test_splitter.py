from src.rag.loader import load_pdf
from src.rag.splitter import split_documents

# Step 1: Load PDF
documents = load_pdf("sample.pdf")

# Step 2: Split documents
chunks = split_documents(documents)

print("Total pages:", len(documents))
print("Total chunks:", len(chunks))

# Display first two chunks
for index, chunk in enumerate(chunks[:2], start=1):

    print(f"\nCHUNK {index}")
    print("Metadata:", chunk.metadata)
    print("Content:", chunk.page_content[:300])
    