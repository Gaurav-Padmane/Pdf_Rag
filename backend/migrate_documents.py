from collections import defaultdict
from pathlib import Path

from langchain_chroma import Chroma

from src.rag.embeddings import get_embeddings
from src.rag.vector_store import COLLECTION_NAME, DB_DIR
from src.rag.document_store import (
    initialize_database,
    save_document,
    get_all_documents
)


def migrate_documents():

    initialize_database()

    existing_documents = {
        doc["document_id"]
        for doc in get_all_documents()
    }

    vector_store = Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=get_embeddings(),
        persist_directory=str(DB_DIR)
    )

    collection = vector_store._collection

    data = collection.get(
        include=["metadatas"]
    )

    document_groups = defaultdict(list)

    for metadata in data["metadatas"]:

        if not metadata:
            continue

        document_id = metadata.get("document_id")

        if document_id:
            document_groups[document_id].append(metadata)

    upload_dir = Path(__file__).resolve().parent / "data" / "uploads"

    for document_id, metadata_list in document_groups.items():

        if document_id in existing_documents:
            continue

        document_folder = upload_dir / document_id
        pdf_path = document_folder / "document.pdf"

        if not pdf_path.exists():
            print(f"PDF missing: {document_id}")
            continue

        filename = next(
            (
                metadata.get("source")
                for metadata in metadata_list
                if metadata.get("source")
            ),
            pdf_path.name
        )

        pages = {
            metadata.get("page")
            for metadata in metadata_list
            if metadata.get("page") is not None
        }

        total_chunks = len(metadata_list)

        save_document(
            document_id=document_id,
            filename=filename,
            file_path=pdf_path,
            total_pages=len(pages),
            total_chunks=total_chunks
        )

        print(f"Migrated: {filename}")

    print("Migration completed.")


if __name__ == "__main__":
    migrate_documents()