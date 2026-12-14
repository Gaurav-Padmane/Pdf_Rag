from src.rag.embeddings import get_embeddings

embeddings = get_embeddings()

questions = [
    "What are the five laws of gold?",
    "Explain the main topic of this book.",
    "What financial lessons does this book teach?"
]

for question in questions:

    print("\nQuestion:", question)

    try:
        vector = embeddings.embed_query(question)

        print("SUCCESS")
        print("Dimensions:", len(vector))

    except Exception as error:
        print("FAILED:", error)