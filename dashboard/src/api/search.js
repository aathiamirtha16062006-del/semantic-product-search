import axios from "axios";

const BASE = "http://localhost:8000";

export async function semanticSearch(query, topK = 10) {
  const start = performance.now();
  const res = await axios.get(`${BASE}/search`, {
    params: { q: query, top_k: topK },
  });
  const latency = Math.round(performance.now() - start);
  return { results: res.data.results, latency };
}

export async function keywordSearch(query, products) {
  const q = query.toLowerCase();
  const results = products
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    )
    .map((p) => ({ ...p, score: null }));
  return { results, latency: 0 };
}

export async function getAllProducts() {
  const queries = ["product", "home", "electronics", "clothing", "fitness", "food"];
  const results = [];
  const seen = new Set();
  for (const q of queries) {
    const res = await axios.get(`${BASE}/search`, {
      params: { q, top_k: 40 },
    });
    for (const item of res.data.results) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        results.push(item);
      }
    }
  }
  return results;
}

export async function getSummary(productId) {
  const res = await axios.get(`${BASE}/summary/${productId}`);
  return res.data.summary;
}