from src.rag.embeddings import get_embeddings
from src.rag.vector_store import COLLECTION_NAME, DB_DIR
from src.rag.retriever import get_retriever
from src.rag.chain import create_rag_chain

from langchain_chroma import Chroma

from src.llms.nvidia import llm
from langchain_core.prompts import ChatPromptTemplate


def get_document_vector_store():

    return Chroma(
        collection_name=COLLECTION_NAME,
        embedding_function=get_embeddings(),
        persist_directory=str(DB_DIR)
    )


def ask_document_question(document_id: str, question: str):

    vector_store = get_document_vector_store()

    retriever = get_retriever(
        vector_store,
        document_id=document_id,
        k=4
    )

    documents = retriever.invoke(question)

    if not documents:
        return {
            "answer": "No relevant information was found in this document.",
            "sources": []
        }

    rag_chain = create_rag_chain(retriever)

    answer = rag_chain.invoke({
        "context": "\n\n".join(
            f"[Page {doc.metadata.get('page', 'Unknown')}]\n"
            f"{doc.page_content}"
            for doc in documents
        ),
        "question": question
    })

    sources = [
        {
            "page": doc.metadata.get("page"),
            "content": doc.page_content[:300]
        }
        for doc in documents
    ]

    return {
        "answer": answer,
        "sources": sources
    }


def summarize_document(document_id: str):

    vector_store = get_document_vector_store()

    # Retrieve document chunks using document ID
    retriever = get_retriever(
        vector_store,
        document_id=document_id,
        k=20
    )

    documents = retriever.invoke(
        "Provide a comprehensive summary of the document."
    )

    if not documents:
        return {
            "summary": "No content found for this document.",
            "sources": []
        }

    context = "\n\n".join(
        f"[Page {doc.metadata.get('page', 'Unknown')}]\n"
        f"{doc.page_content}"
        for doc in documents
    )

    prompt = ChatPromptTemplate.from_messages([
        (
            "system",
            """You are an academic document summarization assistant.

            Summarize the supplied document content.

            Include:
            1. Main topic
            2. Important concepts
            3. Key points
            4. Important definitions
            5. Conclusion

            Use clear headings and simple language.
            Do not invent information that is not present in the content.
            """
        ),
        (
            "human",
            "Summarize the following document content:\n\n{context}"
        )
    ])

    chain = prompt | llm

    response = chain.invoke({
        "context": context
    })

    summary = (
        response.content
        if hasattr(response, "content")
        else str(response)
    )

    sources = [
        {
            "page": doc.metadata.get("page"),
        }
        for doc in documents
    ]

    return {
        "summary": summary,
        "sources": sources
    }