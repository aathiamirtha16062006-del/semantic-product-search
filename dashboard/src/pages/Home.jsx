import { useNavigate } from "react-router-dom";

const demoQueries = [
  "bottle to keep water cold",
  "gift for someone who works at a desk",
  "shoes for long walks in rain",
  "something to block noise while studying",
  "comfortable clothes for home",
];

const categories = ["All", "Electronics", "Footwear", "Home", "Apparel"];

export default function Home() {
  const navigate = useNavigate();

  const handleQuery = (q) => {
    navigate(`/results?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      {/* Hero */}
      <div className="bg-[#1a1a2e] text-white py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-3">
          Search the way you <span className="text-[#f5a623]">think</span>
        </h1>
        <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
          Not just keywords - describe what you need in plain language and our
          AI finds the right product.
        </p>

        {/* Search bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const q = e.target.q.value.trim();
            if (q) handleQuery(q);
          }}
          className="max-w-2xl mx-auto flex gap-2"
        >
          <input
            name="q"
            type="text"
            placeholder="e.g. something to keep my coffee hot on a trek..."
            className="flex-1 px-5 py-3 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-[#f5a623]"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-[#f5a623] text-black font-bold rounded-xl hover:bg-[#f5a623]/80 transition"
          >
            Search
          </button>
        </form>

        {/* Demo query chips */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {demoQueries.map((q) => (
            <button
              key={q}
              onClick={() => handleQuery(q)}
              className="px-4 py-1.5 bg-white/10 hover:bg-[#f5a623]/20 border border-white/20 hover:border-[#f5a623] text-white/80 hover:text-white text-sm rounded-full transition"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-3 mb-6 flex-wrap">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => handleQuery(c === "All" ? "product" : c)}
              className="px-5 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium hover:border-[#f5a623] hover:text-[#f5a623] transition"
            >
              {c}
            </button>
          ))}
        </div>

        {/* How it works */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: "🧠",
              title: "Understands meaning",
              desc: "Type what you need in plain words. No need to guess the exact product name.",
            },
            {
              icon: "⚡",
              title: "Vector search",
              desc: "Products are encoded as meaning vectors. Your query is matched by similarity, not word overlap.",
            },
            {
              icon: "📊",
              title: "See the proof",
              desc: "Every result shows a relevance score. Compare with keyword search to see the difference.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl p-6 border border-gray-200 text-center"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}