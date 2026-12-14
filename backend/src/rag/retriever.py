def get_retriever(vector_store, document_id: str, k: int = 4):

    return vector_store.as_retriever(
        search_type="similarity",
        search_kwargs={
            "k": k,
            "filter": {
                "document_id": document_id
            }
        }
    )


# | Parameter                  | Meaning |
# |------------------------------------------------------
# | `as_retriever()`           | Converts ChromaDB into a retriever |
# | `search_type="similarity"` | Finds semantically similar chunks |
# | `k=4`                      | Returns the four most relevant chunks |
# | `search_kwargs`            | Contains search configuration |