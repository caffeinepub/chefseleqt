import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Check, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { StarRating } from "../components/StarRating";
import { useCart } from "../context/CartContext";
import { categoryConfig, products } from "../data/products";

export function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === id);
  if (!product) {
    return (
      <div className="min-h-screen bg-[#F6F2EA] flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl text-stone-800 mb-4">
            Product not found
          </h2>
          <button
            type="button"
            onClick={() => navigate({ to: "/catalogue" })}
            className="text-stone-600 underline"
          >
            Back to Catalogue
          </button>
        </div>
      </div>
    );
  }

  const cfg = categoryConfig[product.category];
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <button
          type="button"
          onClick={() => navigate({ to: "/catalogue" })}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-800 text-sm mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Catalogue
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl p-8 shadow-sm">
          {/* Image */}
          <div>
            <div
              className="p-3 rounded-xl mb-4"
              style={{
                background: `repeating-conic-gradient(${cfg.color1} 0% 25%, ${cfg.color2} 0% 50%) 0 0 / 20px 20px`,
              }}
            >
              <div
                className="rounded-lg overflow-hidden"
                style={{ background: cfg.pastel }}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase tracking-widest text-stone-400 font-medium">
                {cfg.label}
              </span>
              {product.badge && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full text-white"
                  style={{ background: cfg.color1 }}
                >
                  {product.badge}
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl text-stone-900 font-bold mb-3">
              {product.name}
            </h1>
            <StarRating
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />
            <div className="mt-4 mb-6">
              <span className="font-serif text-3xl font-bold text-stone-800">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-stone-400 text-sm ml-2">
                Free shipping on orders over ₹12,500
              </span>
            </div>
            <p className="text-stone-600 leading-relaxed mb-6">
              {product.description}
            </p>

            <div className="mb-6">
              <h3 className="font-semibold text-stone-800 mb-3 text-sm uppercase tracking-wider">
                Features
              </h3>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-sm text-stone-600"
                  >
                    <Check
                      size={14}
                      className="text-emerald-500 flex-shrink-0"
                    />{" "}
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  −
                </button>
                <span className="px-4 py-2 text-stone-800 font-medium">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-100 transition-colors"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold tracking-wide transition-all ${added ? "bg-emerald-600 text-white" : "bg-stone-800 text-white hover:bg-stone-700"}`}
              >
                {added ? (
                  <>
                    <Check size={18} /> Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart size={18} /> Add to Cart
                  </>
                )}
              </button>
            </div>

            <div
              className="rounded-xl p-4 text-sm text-stone-500 flex gap-6"
              style={{ background: cfg.pastel }}
            >
              <div className="text-center">
                <div className="font-semibold text-stone-700">🚚</div>
                <div>Free Shipping</div>
                <div>Orders ₹12,500+</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-stone-700">↺</div>
                <div>30-Day</div>
                <div>Returns</div>
              </div>
              <div className="text-center">
                <div className="font-semibold text-stone-700">🛡</div>
                <div>Quality</div>
                <div>Guaranteed</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl text-stone-800 font-bold mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
