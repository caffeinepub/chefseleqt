import { useNavigate } from "@tanstack/react-router";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";
import { categoryConfig } from "../data/products";
import { StarRating } from "./StarRating";

export function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const cfg = categoryConfig[product.category];

  const goToProduct = () =>
    navigate({ to: "/product/$id", params: { id: product.id } });

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      <button
        type="button"
        className="relative overflow-hidden w-full text-left"
        style={{ background: cfg.pastel, height: "220px" }}
        onClick={goToProduct}
        aria-label={`View ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span
            className="absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full text-white"
            style={{ background: cfg.color1 }}
          >
            {product.badge}
          </span>
        )}
      </button>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-stone-400 uppercase tracking-wider mb-1">
          {cfg.label}
        </p>
        <button
          type="button"
          className="font-serif text-stone-800 text-sm font-semibold mb-2 leading-snug text-left hover:underline"
          onClick={goToProduct}
        >
          {product.name}
        </button>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-stone-800 font-bold text-base">
            ₹{product.price.toLocaleString("en-IN")}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="text-xs font-semibold border border-stone-800 text-stone-800 px-3 py-1.5 rounded-lg hover:bg-stone-800 hover:text-white transition-colors duration-200"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}
