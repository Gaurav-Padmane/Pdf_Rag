import uuid
import shutil
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException

from src.rag.loader import load_pdf
from src.rag.splitter import split_documents
from src.rag.vector_store import create_vector_store
from src.rag.document_store import save_document, get_all_documents
from src.rag.vector_store import COLLECTION_NAME, DB_DIR
from src.rag.embeddings import get_embeddings
from src.rag.document_store import delete_document_record, get_document 
from langchain_chroma import Chroma


router = APIRouter()

BASE_DIR = Path(__file__).resolve().parents[2]
UPLOAD_DIR = BASE_DIR / "data" / "uploads"

MAX_FILE_SIZE = 20 * 1024 * 1024  # 20 MB


@router.get("/")
def list_documents():

    try:

        documents = get_all_documents()

        return {
            "success": True,
            "total_documents": len(documents),
            "documents": documents
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to retrieve documents."
        )

@router.post("/upload")
def upload_pdf(file: UploadFile = File(...)):

    # 1. Validate filename
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    # 2. Generate unique document ID
    document_id = str(uuid.uuid4())

    # 3. Create upload directory
    document_dir = UPLOAD_DIR / document_id
    document_dir.mkdir(parents=True, exist_ok=True)

    # Use a server-generated filename
    pdf_path = document_dir / "document.pdf"

    try:
        # 4. Read and validate PDF
        total_size = 0
        first_chunk = True

        with pdf_path.open("wb") as output:

            while True:

                chunk = file.file.read(1024 * 1024)

                if not chunk:
                    break

                total_size += len(chunk)

                if total_size > MAX_FILE_SIZE:
                    raise HTTPException(
                        status_code=413,
                        detail="PDF size cannot exceed 20 MB."
                    )

                if first_chunk:
                    if not chunk.startswith(b"%PDF-"):
                        raise HTTPException(
                            status_code=400,
                            detail="Invalid PDF file."
                        )

                    first_chunk = False

                output.write(chunk)

        # 5. Extract PDF text
        documents = load_pdf(str(pdf_path))

        # 6. Split extracted text
        chunks = split_documents(documents)

        # 7. Store chunks in ChromaDB
        vector_store = create_vector_store(
         chunks,
         document_id=document_id
         )
        
         
        # 8. Save document information in the database
        
        save_document (
         document_id=document_id,
         filename=file.filename,
         file_path=pdf_path,
         total_pages=len(documents),
         total_chunks=len(chunks)
        )




        return {
            "success": True,
            "message": "PDF uploaded and processed successfully.",
            "document_id": document_id,
            "filename": file.filename,
            "total_pages": len(documents),
            "total_chunks": len(chunks)
        }

    except HTTPException:
        raise

    except Exception:
        if pdf_path.exists():
            pdf_path.unlink()

        raise HTTPException(
            status_code=500,
            detail="Unable to process PDF."
        )

    finally:
        file.file.close()
        
        
@router.delete("/{document_id}")
def delete_document(document_id: str):

    document = get_document(document_id)

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Document not found."
        )

    try:

        # 1. Connect to ChromaDB
        vector_store = Chroma(
            collection_name=COLLECTION_NAME,
            embedding_function=get_embeddings(),
            persist_directory=str(DB_DIR)
        )

        # 2. Delete document-specific vectors
        vector_store.delete(
            where={"document_id": document_id}
        )

        # 3. Delete uploaded PDF folder
        document_path = Path(document["file_path"]).parent

        if document_path.exists():
            shutil.rmtree(document_path)

        # 4. Delete SQLite record
        delete_document_record(document_id)

        return {
            "success": True,
            "message": "Document deleted successfully.",
            "document_id": document_id
        }

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Unable to delete document."
        )
        
        
# | Code                | Purpose |
# |-------------------------------------------------------------------
# | `UploadFile`        | Receives uploaded files |
# | `File(...)`         | Declares a file upload parameter |
# | `uuid.uuid4()`      | Generates a unique document ID |
# | `Path.mkdir()`      | Creates directories |
# | `file.file.read()`  | Reads uploaded file contents |
# | `MAX_FILE_SIZE`     | Limits uploads to 20 MB |
# | `load_pdf()`        | Extracts PDF text |
# | `split_documents()` | Creates chunks |
# | `create_vector_store()` | Stores chunks in ChromaDB |