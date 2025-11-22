import os
from dotenv import load_dotenv

from scripts.pdf_loader import load_and_chunk_documents
from langchain_community.vectorstores import FAISS
from langchain_google_genai import GoogleGenerativeAIEmbeddings

load_dotenv()

def embed_documents():
    chunks = load_and_chunk_documents()
    embeddings = GoogleGenerativeAIEmbeddings(
        model="models/embedding-001",
        google_api_key=os.getenv("GEMINI_API_KEY")
    )
    vectordb = FAISS.from_documents(chunks, embedding=embeddings)
    vectordb.save_local("embeddings")
    print("Embeddings stored in /embeddings")

if __name__ == "__main__":
    embed_documents()
