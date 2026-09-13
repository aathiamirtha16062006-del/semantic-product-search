# Semantic Product Search + Review Summarizer

An AI-powered search service for an e-commerce catalog. Instead of matching
keywords, it finds products by **meaning**: the query *"comfy footwear for
jogging"* returns *"Cushioned Athletic Running Sneakers"* even though none of
those words appear in the product title. It also summarizes a product's customer
reviews into a short pros/cons blurb.

Built with **sentence-transformers** (embeddings), **FAISS** (vector search),
and **FastAPI**.

---

## What makes this interesting

Ordinary search matches literal text — so "comfy footwear" won't find a product
titled "cushioned sneakers," because the words differ. This service converts
every product into an **embedding** (a numeric vector that captures meaning),
stores them in a **FAISS** index, and answers a search by finding the vectors
closest to the query's vector. Similar meanings sit close together in vector
space, so semantically-related products surface even with zero keyword overlap.

The review summarizer calls an LLM when an API key is configured, and otherwise
falls back to a simple offline summary — so **the project runs for anyone who
clones it, with or without a key**.

---

## Tech stack

| Layer | Choice | Why |
|---|---|---|
| Embeddings | sentence-transformers (all-MiniLM-L6-v2) | Small, fast 384-dim model — good speed/size trade-off |
| Vector search | FAISS | Millisecond nearest-neighbour search over dense vectors |
| API | FastAPI | Typed endpoints with auto-generated docs |
| Summaries | Anthropic API (optional) | Real LLM summary, with an offline extractive fallback |

---

## Project structure

```
semantic-product-search/
├── app/
│   ├── main.py            # app entry point; loads the FAISS index at startup
│   ├── config.py          # settings (model name, paths, optional API key)
│   ├── embeddings.py      # turns text into normalized vectors
│   ├── vector_store.py    # FAISS index + product metadata (save / load / search)
│   ├── summarizer.py      # LLM review summary with offline fallback
│   ├── schemas.py         # API request/response shapes
│   └── routers/search.py  # /search and /summary endpoints
├── scripts/build_index.py # one-time: build the search index from product data
├── data/sample_products.json
├── tests/test_search.py   # proves semantic match beats keyword match
└── requirements.txt
```

---

## Quick start

> **Note:** the first run downloads the embedding model (~90 MB) from Hugging
> Face. Installing dependencies also pulls in PyTorch, so the first install
> takes a few minutes — this is normal.

**Windows (PowerShell):**
```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt

# 1. Build the search index from the sample products
$env:PYTHONPATH="."; python scripts/build_index.py

# 2. Start the API
uvicorn app.main:app --reload
```

**macOS / Linux:**
```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

PYTHONPATH=. python scripts/build_index.py
uvicorn app.main:app --reload
```

Building the index should print `Indexed 5 products -> 384-dim vectors`.

---

## Try it

With the server running, open your browser (or use curl):

```
# Semantic search — note none of these words are in the product titles
http://localhost:8000/search?q=comfy footwear for jogging
→ returns the running sneakers as the top result

# Health check — confirms the index loaded
http://localhost:8000/health
→ {"status":"ok","index_loaded":true}

# Summarize a product's reviews
http://localhost:8000/products/p1/summary
```

---

## API reference

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/health` | Liveness + whether the index is loaded |
| `GET` | `/search?q=...&k=...` | Semantic product search (top-k results with scores) |
| `GET` | `/products/{id}/summary` | Summarize that product's reviews |

---

## Running the tests

```bash
pytest -q
```
The test builds a tiny index and asserts that a semantically-related query ranks
the correct product first — even with no shared keywords. (Requires the
embedding model, which downloads on first run.)

---

## How it scales

FAISS with in-memory metadata is perfect for this size. For millions of
products you'd move to a managed vector database (pgvector, Qdrant, or Pinecone)
and precompute embeddings in a batch pipeline. Search quality would be measured
with **recall@k** over a labelled query set.

---

## Roadmap

- [ ] Implement the real Anthropic LLM call in the summarizer (currently stubbed)
- [ ] Hybrid search (blend semantic + keyword so exact matches aren't lost)
- [ ] Load a real product/review dataset instead of the samples
- [ ] recall@k evaluation script

---

Built as a portfolio project for the Flipkart GRiD 8.0 AI Engineering track.
