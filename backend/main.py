# backend/main.py

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

# ---------------------------------
# App
# ---------------------------------
app = FastAPI(title="Physical AI RAG Backend (Offline)")

# ---------------------------------
# CORS (Docusaurus Frontend)
# ---------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Docusaurus dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------
# Knowledge Base (RAG Chunks)
# ---------------------------------
DOCUMENTS = [
    # Module 1
    "ROS 2 connects nodes and acts as the robot nervous system.",
    "ros2-python-rclpy allows programming ROS 2 nodes in Python.",
    
    # Module 2
    "Gazebo is a physics-based simulation for robots.",
    "Unity enables high-quality visualization for digital twins.",
    
    # Module 3
    "NVIDIA Isaac Sim allows AI-driven humanoid simulation.",
    "Isaac perception and navigation enables robot understanding of environment.",
    
    # Module 4
    "LLM planning in ROS 2 helps robots plan actions from language instructions.",
    "Voice-to-Action converts spoken instructions into robot actions.",
    
    # General course info
    "Physical AI combines AI with robots to connect perception, planning, and action.",
    "This course bridges digital brains and physical bodies in humanoid robotics.",
    "Humanoid robots are designed to operate in human-centered environments.",
    "Jetson Orin devices are used for edge AI deployment in robotics.",
    "Vision-Language-Action pipelines allow robots to understand commands."
]

# ---------------------------------
# Request schema
# ---------------------------------
class ChatRequest(BaseModel):
    message: str

# ---------------------------------
# Simple Retriever (Keyword-based RAG)
# ---------------------------------
def retrieve(query: str, k: int = 3) -> List[str]:
    """
    Retrieve the most relevant chunks from DOCUMENTS based on keyword matching.
    Returns up to k matches.
    """
    query = query.lower()
    matches = [
        doc for doc in DOCUMENTS
        if any(word in doc.lower() for word in query.split())
    ]
    return matches[:k]

# ---------------------------------
# Chat endpoint
# ---------------------------------
@app.post("/chat")
def chat(req: ChatRequest):
    chunks = retrieve(req.message)

    if not chunks:
        return {
            "answer": "This topic will be covered in later chapters of the course."
        }

    return {
        "answer": " ".join(chunks)
    }

# ---------------------------------
# Health check
# ---------------------------------
@app.get("/")
def health():
    return {"status": "ok"}
