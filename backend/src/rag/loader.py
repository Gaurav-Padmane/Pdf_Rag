import pymupdf
from pathlib import Path


def load_pdf(file_path: str) -> list[dict]:

    pdf_path = Path(file_path)

    if not pdf_path.exists():
        raise FileNotFoundError(f"PDF not found: {file_path}")

    documents = []

    with pymupdf.open(pdf_path) as pdf:

        for page_number, page in enumerate(pdf, start=1):

            text = page.get_text("text").strip()

            if not text:
                continue

            documents.append({
                "page_content": text,
                "metadata": {
                    "source": pdf_path.name,
                    "page": page_number
                }
            })

    if not documents:
        raise ValueError("No readable text found in the PDF.")

    return documents


# Code                    	Purpose
#----------------------------------------------
# fitz.open()           	Opens the PDF
# page.get_text()     	Extracts page text
# enumerate()	        Tracks page numbers
# metadata	           Stores source and page information
# documents.append()	 Stores extracted content

