
import sqlite3
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parents[2]

DB_PATH = BASE_DIR / "data" / "documents.db"


def get_connection():

    DB_PATH.parent.mkdir(parents=True, exist_ok=True)

    connection = sqlite3.connect(DB_PATH)

    connection.row_factory = sqlite3.Row

    return connection


def initialize_database():

    with get_connection() as connection:

        connection.execute("""
            CREATE TABLE IF NOT EXISTS documents (

                document_id TEXT PRIMARY KEY,
                filename TEXT NOT NULL,
                file_path TEXT NOT NULL,
                total_pages INTEGER NOT NULL,
                total_chunks INTEGER NOT NULL,
                uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

            )
        """)


def save_document(
    document_id,
    filename,
    file_path,
    total_pages,
    total_chunks
):

    with get_connection() as connection:

        connection.execute(
            """
            INSERT INTO documents (
                document_id,
                filename,
                file_path,
                total_pages,
                total_chunks
            )
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                document_id,
                filename,
                str(file_path),
                total_pages,
                total_chunks
            )
        )


def get_all_documents():

    with get_connection() as connection:

        rows = connection.execute(
            """
            SELECT
                document_id,
                filename,
                total_pages,
                total_chunks,
                uploaded_at
            FROM documents
            ORDER BY uploaded_at DESC
            """
        ).fetchall()

        return [dict(row) for row in rows]


def get_document(document_id: str):

    with get_connection() as connection:

        row = connection.execute(
            """
            SELECT *
            FROM documents
            WHERE document_id = ?
            """,
            (document_id,)
        ).fetchone()

        return dict(row) if row else None


def rename_document_record(document_id: str, new_filename: str):

    with get_connection() as connection:

        cursor = connection.execute(
            """
            UPDATE documents
            SET filename = ?
            WHERE document_id = ?
            """,
            (new_filename, document_id)
        )

        return cursor.rowcount > 0


def delete_document_record(document_id: str):

    with get_connection() as connection:

        connection.execute(
            """
            DELETE FROM documents
            WHERE document_id = ?
            """,
            (document_id,)
        )
