"""A thin wrapper around a FAISS index + a parallel list of product metadata.

FAISS stores the vectors and does the nearest-neighbour search fast. We keep
product metadata (id, title, reviews...) in a separate JSON list, aligned by
row position: index row i corresponds to meta[i]. This is the simplest
design that works; for millions of products you'd use a real vector DB
(pgvector, Qdrant, Pinecone) — mention that as the scaling story.
"""
import json
from pathlib import Path

import faiss
import numpy as np

from app.config import get_settings


class VectorStore:
    def __init__(self, dim: int = 384):
        self.dim = dim
        self.index = faiss.IndexFlatIP(dim)  # inner product = cosine on normed vecs
        self.meta: list[dict] = []

    def add(self, vectors: np.ndarray, metadata: list[dict]) -> None:
        assert len(vectors) == len(metadata)
        self.index.add(vectors)
        self.meta.extend(metadata)

    def search(self, query_vec: np.ndarray, k: int) -> list[dict]:
        scores, idxs = self.index.search(query_vec, k)
        results = []
        for score, i in zip(scores[0], idxs[0]):
            if i == -1:
                continue
            item = dict(self.meta[i])
            item["score"] = float(score)
            results.append(item)
        return results

    def save(self) -> None:
        s = get_settings()
        faiss.write_index(self.index, s.index_path)
        Path(s.meta_path).write_text(json.dumps(self.meta))

    @classmethod
    def load(cls) -> "VectorStore":
        s = get_settings()
        store = cls()
        store.index = faiss.read_index(s.index_path)
        store.meta = json.loads(Path(s.meta_path).read_text())
        store.dim = store.index.d
        return store
