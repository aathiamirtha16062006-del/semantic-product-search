"""Turns text into vectors using a sentence-transformers model.

Why embeddings: keyword search matches literal words. "comfy shoes for
running" won't match a product titled "cushioned athletic sneakers" by
keyword, but their embeddings sit close together in vector space, so
semantic search finds it. That's the whole point of this project.

The model is loaded once (it's a few hundred MB) and reused. all-MiniLM-L6-v2
produces 384-dim vectors and is small/fast — a sensible default to explain:
you traded a little accuracy for speed and size.
"""
from functools import lru_cache

import numpy as np
from sentence_transformers import SentenceTransformer

from app.config import get_settings


@lru_cache
def _model() -> SentenceTransformer:
    return SentenceTransformer(get_settings().embedding_model)


def embed(texts: list[str]) -> np.ndarray:
    """Return L2-normalized embeddings so inner product == cosine similarity.
    Normalizing lets us use FAISS's fast inner-product index for cosine search.
    """
    vecs = _model().encode(texts, convert_to_numpy=True, show_progress_bar=False)
    norms = np.linalg.norm(vecs, axis=1, keepdims=True)
    norms[norms == 0] = 1e-12
    return (vecs / norms).astype("float32")
