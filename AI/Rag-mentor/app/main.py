from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from app.rag_engine import get_rag_chain, summarize_old_messages

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

rag_chain = get_rag_chain()

class Message(BaseModel):
    role: str
    content: str

class QueryWithHistory(BaseModel):
    question: str
    history: Optional[List[Message]] = []

@app.get("/")
def root():
    return {"status": "RAG Mentor API is running!", "message": "Send POST to /ask to chat."}

@app.post("/ask")
def ask_hybrid(query: QueryWithHistory):
    history = query.history or []
    question = query.question
    recent_turns = history[-6:]
    recent_str = ""
    for msg in recent_turns:
        role = "User" if msg.role == "user" else "MoodMate"
        recent_str += f"{role}: {msg.content}\n"
    old_turns = [msg.dict() for msg in history[:-6]]
    long_term_summary = summarize_old_messages(old_turns) if old_turns else "No prior context."
    rag_input = {
        "question": question,
        "recent_history": recent_str,
        "long_term_summary": long_term_summary
    }
    result = rag_chain.invoke(rag_input)
    return {
        "response": result['answer'],
        "sources": [doc.metadata.get("source", "Unknown source") for doc in result['source_documents']]
    }
