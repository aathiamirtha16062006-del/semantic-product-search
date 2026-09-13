"""FastAPI entrypoint. Loads the FAISS index at startup if it exists.
Build the index first with:  python scripts/build_index.py
"""
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import search
from app.vector_store import VectorStore


@asynccontextmanager
async def lifespan(app: FastAPI):
    s = get_settings()
    app.state.store = VectorStore.load() if Path(s.index_path).exists() else None
    yield


app = FastAPI(title="Semantic Product Search", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(search.router)


@app.get("/health")
def health():
    return {"status": "ok", "index_loaded": app.state.store is not None}