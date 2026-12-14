# from langchain_core.prompts import ChatPromptTemplate
# from langchain_core.output_parsers import StrOutputParser
# from langchain_core.runnables import RunnableLambda

# from src.llms.nvidia import llm


# def format_docs(documents):

#     formatted_docs = []

#     for document in documents:

#         page = document.metadata.get("page", "Unknown")

#         formatted_docs.append(
#             f"[Page {page}]\n{document.page_content}"
#         )

#     return "\n\n".join(formatted_docs)


# def create_rag_chain(retriever):

#     prompt = ChatPromptTemplate.from_template(
#         """
#         You are StudyMate AI, an educational assistant.

#         Answer the user's question using ONLY the provided context.

#         If the answer is unavailable in the context,
#         clearly state that the document does not contain
#         enough information.

#         Include relevant page numbers.

#         Context:
#         {context}

#         Question:
#         {question}

#         Answer:
#         """
#     )

#     rag_chain = (
#         {
#             "context": (
#                 RunnableLambda(lambda x: x["question"])
#                 | retriever
#                 | format_docs
#             ),
#             "question": RunnableLambda(lambda x: x["question"])
#         }
#         | prompt
#         | llm
#         | StrOutputParser()
#     )

#     return rag_chain

# Component                        	Purpose
#----------------------------------------------------------------------
# format_docs()           	Combines retrieved PDF chunks into context
# ChatPromptTemplate	    Defines instructions for NVIDIA
# retriever	Retrieves        relevant PDF information
# RunnableParallel-style           mapping	Supplies context and question to the prompt
# StrOutputParser()	              Converts model output into a string

#RunnableLambda(lambda x: x["question"])
#It extracts the question from the dictionary.


from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

from src.llms.nvidia import llm


def format_docs(documents):

    return "\n\n".join(
        f"[Page {doc.metadata.get('page', 'Unknown')}]\n"
        f"{doc.page_content}"
        for doc in documents
    )


def create_rag_chain(retriever):

    prompt = ChatPromptTemplate.from_template(
        """
        You are StudyMate AI, an educational assistant.

        Answer the question using ONLY the provided context.

        Rules:
        1. Do not invent information.
        2. Explain concepts in simple language.
        3. If information is unavailable, say so.
        4. Do not introduce external examples unless requested.
        5. Mention relevant page numbers.

        Context:
        {context}

        Question:
        {question}

        Answer:
        """
    )

    answer_chain = (
        prompt
        | llm
        | StrOutputParser()
    )

    return answer_chain