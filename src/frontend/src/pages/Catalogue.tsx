import { useSearch } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckeredStrip } from "../components/CheckeredBorder";
import { ProductCard } from "../components/ProductCard";
import { type Category, categoryConfig, products } from "../data/products";

export function Catalogue() {
  const search = useSearch({ from: "/catalogue" }) as {
    category?: string;
    q?: string;
  };
  const [activeCategory, setActiveCategory] = useState<Category | "all">(
    (search.category as Category) || "all",
  );
  const [sortBy, setSortBy] = useState<
    "default" | "price-asc" | "price-desc" | "rating"
  >("default");
  const [searchQuery] = useState(search.q || "");

  const categories: { key: Category | "all"; label: string }[] = [
    { key: "all", label: "All Products" },
    { key: "cutlery", label: "Cutlery" },
    { key: "crockery", label: "Crockery" },
    { key: "kitchen-tools", label: "Kitchen Tools" },
    { key: "serveware", label: "Serveware" },
  ];

  const filtered = useMemo(() => {
    let result =
      activeCategory === "all"
        ? products
        : products.filter((p) => p.category === activeCategory);
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }
    if (sortBy === "price-asc")
      result = [...result].sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc")
      result = [...result].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCategory, sortBy, searchQuery]);

  const activeCfg =
    activeCategory !== "all" ? categoryConfig[activeCategory] : null;

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      {/* Banner */}
      <div className="bg-stone-900 text-white py-12">
        <CheckeredStrip
          color1={activeCfg?.color1 || "#8B1A1A"}
          color2={activeCfg?.color2 || "#1a1a1a"}
          height={6}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 text-center">
          <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
            Browse
          </p>
          <h1 className="font-serif text-4xl font-bold">
            {activeCategory === "all"
              ? "All Products"
              : categoryConfig[activeCategory].label}
          </h1>
          {activeCfg && (
            <p className="text-stone-400 mt-2">{activeCfg.tagline}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const cfg = cat.key !== "all" ? categoryConfig[cat.key] : null;
              const isActive = activeCategory === cat.key;
              return (
                <button
                  type="button"
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${isActive ? "text-white border-transparent" : "bg-white text-stone-600 border-stone-200 hover:border-stone-400"}`}
                  style={
                    isActive ? { background: cfg?.color1 || "#1a1a1a" } : {}
                  }
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-sm text-stone-500">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="border border-stone-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-stone-300"
            >
              <option value="default">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <p className="text-sm text-stone-400 mb-6">
          {filtered.length} products
        </p>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-stone-400 text-lg">No products found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
