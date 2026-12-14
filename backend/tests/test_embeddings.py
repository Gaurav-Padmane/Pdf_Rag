from src.rag.embeddings import get_embeddings

# Initialize embedding model
embeddings = get_embeddings()

# Generate document embeddings
texts = [
    "Artificial Intelligence enables machines to perform intelligent tasks.",
    "Machine Learning is a subset of Artificial Intelligence.",
    "Python is a popular programming language."
]

vectors = embeddings.embed_documents(texts)

print("Total embeddings:", len(vectors))

for index, vector in enumerate(vectors):
    print(f"\nText {index + 1}")
    print("Vector dimensions:", len(vector))
    print("First 5 values:", vector[:5])

# Test query embedding
query_vector = embeddings.embed_query(
    "What is Artificial Intelligence?"
)

print("\nQuery vector dimensions:", len(query_vector))