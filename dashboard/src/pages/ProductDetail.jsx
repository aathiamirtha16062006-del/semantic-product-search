import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllProducts, getSummary } from "../api/search";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const all = await getAllProducts();
      const found = all.find((p) => p.id === id);
      setProduct(found || null);
    };
    fetch();
  }, [id]);

  const handleSummarise = async () => {
    setLoadingSummary(true);
    try {
      const s = await getSummary(id);
      setSummary(s);
    } catch {
      setSummary("Summary unavailable.");
    } finally {
      setLoadingSummary(false);
    }
  };

  if (!product)
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading product...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f8f8f8] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-gray-500 hover:text-[#f5a623] mb-6 flex items-center gap-1 transition"
        >
          ← Back to results
        </button>

        <div className="bg-white rounded-2xl border border-gray-200 p-8">
          {/* Image placeholder */}
          <div className="w-full h-48 bg-gradient-to-br from-[#1a1a2e] to-[#f5a623]/30 rounded-xl flex items-center justify-center text-6xl mb-6">
            📦
          </div>

          <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
            {product.category}
          </span>

          <h1 className="text-2xl font-bold text-[#1a1a2e] mt-3 mb-2">
            {product.title}
          </h1>

          <p className="text-gray-500 text-sm mb-6">
            Product ID: {product.id}
          </p>

          {/* Summary section */}
          <div className="border-t border-gray-100 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-700">Review Summary</h2>
              <button
                onClick={handleSummarise}
                disabled={loadingSummary}
                className="px-4 py-2 bg-[#1a1a2e] text-white text-sm rounded-lg hover:bg-[#f5a623] hover:text-black transition disabled:opacity-50"
              >
                {loadingSummary ? "Summarising..." : "✨ Summarise Reviews"}
              </button>
            </div>

            {summary ? (
              <div className="bg-[#f5a623]/10 border border-[#f5a623]/30 rounded-xl p-4 text-gray-700 text-sm leading-relaxed">
                {summary}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-4 text-gray-400 text-sm text-center">
                Click "Summarise Reviews" to generate an AI summary
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}