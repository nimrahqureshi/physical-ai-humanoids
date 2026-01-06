from pathlib import Path

def load_documents():
    path = Path("data/docs.txt")

    if not path.exists():
        raise FileNotFoundError("data/docs.txt not found")

    text = path.read_text(encoding="utf-8")

    chunk_size = 500
    chunks = []

    for i in range(0, len(text), chunk_size):
        chunks.append(text[i:i + chunk_size])

    return chunks
