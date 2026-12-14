import hashlib
from pathlib import Path

from langchain_chroma import Chroma
from src.rag.embeddings import get_embeddings


BASE_DIR = Path(__file__).resolve().parents[2]
DB_DIR = BASE_DIR / "data" / "chroma_db"

COLLECTION_NAME = "studymate_documents"


def generate_chunk_id(chunk, document_id: str):

    source = chunk.metadata.get("source", "")
    page = chunk.metadata.get("page", "")
    content = chunk.page_content

    unique_text = f"{document_id}-{source}-{page}-{content}"

    return hashlib.sha256(
        unique_text.encode("utf-8")
    ).hexdigest()


def create_vector_store(chunks, document_id: str):

    embeddings = get_embeddings()

    for chunk in chunks:
        chunk.metadata["document_id"] = document_id

    vector_store = Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=embeddings,
        persist_directory=str(DB_DIR)
    )

    ids = [
        generate_chunk_id(chunk, document_id)
        for chunk in chunks
    ]

    vector_store.add_documents(
        documents=chunks,
        ids=ids
    )

    return vector_store