import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/results?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="bg-[#1a1a2e] text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <div
          className="text-2xl font-bold tracking-tight cursor-pointer flex items-center gap-1"
          onClick={() => navigate("/")}
        >
          <span className="text-[#f5a623]">search</span>
          <span className="text-white">sense</span>
          <span className="text-[#f5a623] text-xs ml-1 bg-[#f5a623]/20 px-1 rounded">
            AI
          </span>
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in your own words..."
            className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-[#f5a623] transition"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-[#f5a623] text-black font-semibold rounded-lg hover:bg-[#f5a623]/80 transition"
          >
            Search
          </button>
        </form>

        {/* Nav */}
        <nav className="hidden md:flex gap-4 text-sm text-white/70">
          <span
            className="cursor-pointer hover:text-white transition"
            onClick={() => navigate("/")}
          >
            Home
          </span>
          <span
            className="cursor-pointer hover:text-[#f5a623] transition"
            onClick={() =>
              navigate("/results?q=bottle to keep water cold")
            }
          >
            Demo
          </span>
        </nav>
      </div>
    </header>
  );
}