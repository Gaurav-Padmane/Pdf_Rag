import os
from dotenv import load_dotenv
from langchain_nvidia_ai_endpoints import NVIDIAEmbeddings

load_dotenv()

_embeddings = None


def get_embeddings():

    global _embeddings

    if _embeddings is None:

        api_key = os.getenv("NVIDIA_API_KEY")

        if not api_key:
            raise ValueError("NVIDIA_API_KEY not found.")

        _embeddings = NVIDIAEmbeddings(
            model="nvidia/nemotron-3.5-embed-1b",
            api_key=api_key
        )

    return _embeddings