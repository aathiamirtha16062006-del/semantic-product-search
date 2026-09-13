"""Search + summarize endpoints.

The vector store is loaded once at startup (see main.py) and injected.
"""
from fastapi import APIRouter, HTTPException, Query, Request

from app.embeddings import embed
from app.schemas import SearchResponse, SearchResult, SummaryResponse
from app.summarizer import summarize_reviews
from app.config import get_settings

router = APIRouter()


@router.get("/search", response_model=SearchResponse)
def search(request: Request, q: str = Query(..., min_length=1), k: int | None = None, top_k: int | None = None):
    store = request.app.state.store
    if store is None:
        raise HTTPException(503, "Index not built. Run scripts/build_index.py first.")
    top_k = k or top_k or get_settings().top_k
    query_vec = embed([q])
    hits = store.search(query_vec, top_k)
    return SearchResponse(
        query=q,
        results=[SearchResult(id=h["id"], title=h["title"],
                              category=h["category"], score=h["score"]) for h in hits],
    )


@router.get("/products/{product_id}/summary", response_model=SummaryResponse)
def review_summary(request: Request, product_id: str):
    store = request.app.state.store
    match = next((m for m in store.meta if m["id"] == product_id), None)
    if match is None:
        raise HTTPException(404, "Product not found")
    return SummaryResponse(
        product_id=product_id,
        summary=summarize_reviews(match.get("reviews", [])),
    )