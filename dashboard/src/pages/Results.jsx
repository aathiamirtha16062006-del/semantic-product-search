import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { semanticSearch, keywordSearch, getAllProducts } from "../api/search";
import ProductCard from "../components/ProductCard";

export default function Results() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [semanticResults, setSemanticResults] = useState([]);
  const [keywordResults, setKeywordResults] = useState([]);
  const [semanticLatency, setSemanticLatency] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);

    const run = async () => {
      try {
        const allProducts = await getAllProducts();

        const [semantic, keyword] = await Promise.all([
          semanticSearch(query),
          keywordSearch(query, allProducts),
        ]);

        setSemanticResults(semantic.results);
        setSemanticLatency(semantic.latency);
        setKeywordResults(keyword.results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [query]);

  return (
    <div className="min-h-screen bg-[#f8f8f8] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Query heading */}
        <div className="mb-8">
          <p className="text-gray-500 text-sm mb-1">Search results for</p>
          <h2 className="text-2xl font-bold text-[#1a1a2e]">"{query}"</h2>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="w-10 h-10 border-4 border-[#f5a623] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-gray-500">Running both searches...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Keyword Search Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🔤</span>
                <h3 className="font-bold text-gray-700">Keyword Search</h3>
                <span className="ml-auto text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                  {keywordResults.length} results
                </span>
              </div>

              {keywordResults.length === 0 ? (
                <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-10 text-center">
                  <div className="text-4xl mb-3">😕</div>
                  <p className="text-gray-500 font-medium">No matches found</p>
                  <p className="text-gray-400 text-sm mt-1">
                    None of your words appear in any product title
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {keywordResults.map((p, i) => (
                    <ProductCard
                      key={p.id}
                      product={p}
                      showScore={true}
                      rank={i + 1}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Semantic Search Column */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🧠</span>
                <h3 className="font-bold text-[#1a1a2e]">
                  Semantic Search
                  <span className="ml-2 text-xs bg-[#f5a623]/20 text-[#f5a623] px-2 py-0.5 rounded-full">
                    AI
                  </span>
                </h3>
                {semanticLatency !== null && (
                  <span className="ml-auto text-xs bg-[#1a1a2e] text-white px-2 py-1 rounded-full">
                    {semanticLatency}ms
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3">
                {semanticResults.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    showScore={true}
                    rank={i + 1}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Insight banner */}
        {!loading && keywordResults.length === 0 && semanticResults.length > 0 && (
          <div className="mt-8 bg-[#1a1a2e] text-white rounded-xl p-5 flex items-start gap-4">
            <span className="text-3xl">💡</span>
            <div>
              <p className="font-bold text-[#f5a623]">
                This is semantic search working
              </p>
              <p className="text-white/70 text-sm mt-1">
                Keyword search found nothing because none of your words appear
                in any product title. Semantic search found relevant products
                because it understands meaning, not just words.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}