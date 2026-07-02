"""Semantic search should rank a relevant product above an unrelated one,
even when the query words don't literally appear in the title."""
from app.embeddings import embed
from app.vector_store import VectorStore


def test_semantic_match_beats_keyword():
    products = [
        {"id": "a", "title": "Cushioned Athletic Running Sneakers", "category": "footwear",
         "description": "breathable shoes for running"},
        {"id": "b", "title": "Stainless Steel Water Bottle", "category": "home",
         "description": "insulated flask"},
    ]
    texts = [f"{p['title']}. {p['description']}" for p in products]
    vecs = embed(texts)
    store = VectorStore(dim=vecs.shape[1])
    store.add(vecs, products)

    # Query uses none of the exact product words:
    hits = store.search(embed(["comfy footwear for jogging"]), k=2)
    assert hits[0]["id"] == "a"   # the sneaker should win
