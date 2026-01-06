# Physical AI & Humanoid Robotics 🤖

An AI-native interactive textbook for Physical AI and Humanoid Robotics.

## Features
- ROS 2, Digital Twins, NVIDIA Isaac Sim
- Embedded AI chatbot (chapter-aware)
- Offline RAG backend (FastAPI)
- Works without OpenAI API key

## Tech Stack
- Docusaurus
- React + TypeScript
- FastAPI
- Retrieval-Augmented Generation (RAG)

## Run Locally

### Backend
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
