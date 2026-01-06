import faiss
from rag.embedder import embed_texts

class Retriever:
    def __init__(self, documents):
        self.documents = documents
        vectors = embed_texts(documents)

        self.index = faiss.IndexFlatL2(vectors.shape[1])
        self.index.add(vectors)

    def search(self, query, k=3):
        query_vec = embed_texts([query])
        _, indices = self.index.search(query_vec, k)

        return [self.documents[i] for i in indices[0]]
