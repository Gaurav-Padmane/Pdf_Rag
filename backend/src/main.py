from fastapi import FastAPI
from src.api.chat import router as chat_router
from src.api.documents import router as documents_router
from src.rag.document_store import initialize_database
from fastapi.middleware.cors import CORSMiddleware

initialize_database()

app = FastAPI(
    title="StudyMate AI",
    description="AI-powered document learning assistant",
    version="1.0.0"
)

# CORS Configuration
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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