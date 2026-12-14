from langchain_text_splitters import RecursiveCharacterTextSplitter


def split_documents(documents: list[dict]):

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=1000,
        chunk_overlap=200,
        separators=["\n\n", "\n", " ", ""]
    )

    chunks = text_splitter.create_documents(
        texts=[
            document["page_content"]
            for document in documents
        ],
        metadatas=[
            document["metadata"]
            for document in documents
        ]
    )

    return chunks


# Parameter	                             Meaning
#-------------------------------------------------------------------------------------
# chunk_size=1000	         Maximum chunk size in characters
# chunk_overlap=200      	Repeats 200 characters between adjacent chunks
# separators	             Attempts to split at paragraph and line boundaries first
# create_documents()	    Creates LangChain Document objects
