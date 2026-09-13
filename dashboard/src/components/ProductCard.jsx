import { useNavigate } from "react-router-dom";

const categoryColors = {
  electronics: "bg-blue-100 text-blue-700",
  footwear: "bg-green-100 text-green-700",
  home: "bg-yellow-100 text-yellow-700",
  apparel: "bg-pink-100 text-pink-700",
  default: "bg-gray-100 text-gray-700",
};

const categoryEmoji = {
  electronics: "🔌",
  footwear: "👟",
  home: "🏠",
  apparel: "👕",
  default: "📦",
};

export default function ProductCard({ product, showScore = false, rank }) {
  const navigate = useNavigate();
  const colorClass =
    categoryColors[product.category] || categoryColors.default;
  const emoji =
    categoryEmoji[product.category] || categoryEmoji.default;

  const scorePercent = product.score
    ? Math.round(product.score * 100)
    : null;

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-white rounded-xl border border-gray-200 p-4 cursor-pointer hover:shadow-md hover:border-[#f5a623] transition-all duration-200 relative"
    >
      {/* Rank badge */}
      {rank && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-[#1a1a2e] text-white text-xs flex items-center justify-center font-bold">
          {rank}
        </div>
      )}

      {/* Product image placeholder */}
      <div className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center text-4xl mb-3">
        {emoji}
      </div>

      {/* Category chip */}
      <span
        className={`text-xs font-medium px-2 py-0.5 rounded-full ${colorClass}`}
      >
        {product.category}
      </span>

      {/* Title */}
      <h3 className="mt-2 text-sm font-semibold text-gray-800 leading-snug">
        {product.title}
      </h3>

      {/* Score bar */}
      {showScore && scorePercent !== null && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Relevance</span>
            <span className="font-semibold text-[#1a1a2e]">
              {scorePercent}%
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div
              className="bg-[#f5a623] h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${scorePercent}%` }}
            />
          </div>
        </div>
      )}

      {/* No score label for keyword results */}
      {showScore && scorePercent === null && (
        <div className="mt-3 text-xs text-gray-400 italic">
          keyword match
        </div>
      )}
    </div>
  );
}