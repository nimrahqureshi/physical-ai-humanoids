from openai import OpenAI
import numpy as np

client = OpenAI()

def embed_texts(texts):
    embeddings = []

    for text in texts:
        res = client.embeddings.create(
            model="text-embedding-3-small",
            input=text
        )
        embeddings.append(res.data[0].embedding)

    return np.array(embeddings, dtype="float32")
