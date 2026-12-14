
# from fastapi import APIRouter, HTTPException
# from pydantic import BaseModel
# import traceback

# from src.llms.nvidia import llm
# from src.prompts.templates import get_chat_prompt

# router = APIRouter()


# class ChatRequest(BaseModel):
#     question: str


# # Test NVIDIA model
# @router.get("/test")
# def test_model():
#     try:
#         response = llm.invoke(
#             "Explain RAG in two simple sentences."
#         )

#         return {
#             "success": True,
#             "response": response.content
#         }

#     except Exception:
#         traceback.print_exc()

#         raise HTTPException(
#             status_code=500,
#             detail="Unable to connect to the LLM."
#         )


# # Ask a question
# @router.post("/ask")
# def ask_question(request: ChatRequest):
    
#     try:
#         prompt = get_chat_prompt()

#         messages = prompt.format_messages(
#             question=request.question
#         )

#         response = llm.invoke(messages)

#         return {
#             "success": True,
#             "question": request.question,
#             "answer": response.content
#         }
        
    

#     except Exception:
#         traceback.print_exc()

#         raise HTTPException(
#             status_code=500,
#             detail="Unable to generate response."
#         )

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
import traceback

from src.llms.nvidia import llm
from src.prompts.templates import get_chat_prompt
from src.rag.service import ask_document_question

router = APIRouter()


class ChatRequest(BaseModel):

    document_id: str = Field(min_length=1)
    question: str = Field(min_length=2, max_length=2000)


@router.get("/test")
def test_model():

    try:
        response = llm.invoke(
            "Explain RAG in two simple sentences."
        )

        return {
            "success": True,
            "response": response.content
        }

    except Exception:
        traceback.print_exc()

        raise HTTPException(
            status_code=502,
            detail="Unable to connect to NVIDIA."
        )


@router.post("/ask")
def ask_question(request: ChatRequest):

    try:

        result = ask_document_question(
            document_id=request.document_id,
            question=request.question
        )

        return {
            "success": True,
            "question": request.question,
            "answer": result["answer"],
            "sources": result["sources"]
        }

    except Exception:
        traceback.print_exc()

        raise HTTPException(
            status_code=500,
            detail="Unable to generate document-based answer."
        )