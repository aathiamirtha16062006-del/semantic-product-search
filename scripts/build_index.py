"""Build the FAISS index from data/sample_products.json.

Run once before starting the API:  python scripts/build_index.py
Re-run whenever the product data changes.
"""
import json
from pathlib import Path

from app.embeddings import embed
from app.vector_store import VectorStore


def main():
    products = json.loads(Path("data/sample_products.json").read_text())

    # Embed a combined text field so search matches title + description.
    texts = [f"{p['title']}. {p.get('description', '')}" for p in products]
    vectors = embed(texts)

    store = VectorStore(dim=vectors.shape[1])
    store.add(vectors, products)
    store.save()
    print(f"Indexed {len(products)} products -> {vectors.shape[1]}-dim vectors")


if __name__ == "__main__":
    main()
