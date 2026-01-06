def build_prompt(context: str, question: str) -> str:
    return f"""
Answer the question using ONLY the context below.

Context:
{context}

Question:
{question}

If the answer is not in the context, say:
"I don't know based on the provided course material."
"""
