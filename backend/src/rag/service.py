from src.rag.embeddings import get_embeddings
from src.rag.vector_store import COLLECTION_NAME, DB_DIR
from src.rag.retriever import get_retriever
from src.rag.chain import create_rag_chain

from langchain_chroma import Chroma


def ask_document_question(document_id: str, question: str):

    # 1. Connect to existing ChromaDB
    vector_store = Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=get_embeddings(),
        persist_directory=str(DB_DIR)
    )

    # 2. Create document-specific retriever
    retriever = get_retriever(
        vector_store,
        document_id=document_id,
        k=4
    )

    # 3. Retrieve relevant chunks
    documents = retriever.invoke(question)

    if not documents:
        return {
            "answer": "No relevant information was found in this document.",
            "sources": []
        }

    # 4. Generate answer
    rag_chain = create_rag_chain(retriever)

    answer = rag_chain.invoke({
        "context": "\n\n".join(
            f"[Page {doc.metadata.get('page', 'Unknown')}]\n"
            f"{doc.page_content}"
            for doc in documents
        ),
        "question": question
    })

    # 5. Extract source references
    sources = []

    for doc in documents:
        sources.append({
            "page": doc.metadata.get("page"),
            "content": doc.page_content[:300]
        })

    return {
        "answer": answer,
        "sources": sources
    }