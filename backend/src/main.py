from fastapi import FastAPI
from src.api.chat import router as chat_router
from src.api.documents import router as documents_router
from src.rag.document_store import initialize_database

initialize_database()

app = FastAPI(
    title="StudyMate AI",
    description="AI-powered document learning assistant",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to StudyMate AI",
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


app.include_router(
    chat_router,
    prefix="/api/chat",
    tags=["Chat"]
)

app.include_router(
    documents_router,
    prefix="/api/documents",
    tags=["Documents"]
)