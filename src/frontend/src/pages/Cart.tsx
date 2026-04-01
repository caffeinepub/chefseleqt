import { useNavigate } from "@tanstack/react-router";
import { ShoppingBag, Trash2 } from "lucide-react";
import { CheckeredStrip } from "../components/CheckeredBorder";
import { useCart } from "../context/CartContext";
import { categoryConfig } from "../data/products";

export function Cart() {
  const navigate = useNavigate();
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } =
    useCart();
  const shipping = totalPrice >= 12500 ? 0 : 999;
  const tax = totalPrice * 0.18;
  const orderTotal = totalPrice + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F6F2EA] flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="text-stone-300 mx-auto mb-6" />
          <h2 className="font-serif text-2xl text-stone-800 font-bold mb-3">
            Your cart is empty
          </h2>
          <p className="text-stone-500 mb-8">
            Discover our beautiful collection of premium kitchenware.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/catalogue" })}
            className="bg-stone-800 text-white px-10 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-700 transition-colors"
          >
            SHOP NOW
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <div className="bg-stone-900 text-white">
        <CheckeredStrip color1="#4A7B5E" color2="#ffffff" height={6} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 text-center">
          <h1 className="font-serif text-4xl font-bold">Shopping Cart</h1>
          <p className="text-stone-400 mt-2">
            {items.length} item{items.length !== 1 ? "s" : ""} in your cart
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const cfg = categoryConfig[item.product.category];
              return (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-5 flex gap-5 shadow-sm"
                >
                  <div
                    className="p-1.5 rounded-lg flex-shrink-0"
                    style={{
                      background: `repeating-conic-gradient(${cfg.color1} 0% 25%, ${cfg.color2} 0% 50%) 0 0 / 12px 12px`,
                    }}
                  >
                    <div
                      className="rounded overflow-hidden"
                      style={{ background: cfg.pastel }}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-stone-400 uppercase tracking-wider">
                      {cfg.label}
                    </p>
                    <h3 className="font-serif font-semibold text-stone-800 text-sm mt-0.5 mb-2">
                      {item.product.name}
                    </h3>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="px-2.5 py-1 text-stone-600 hover:bg-stone-100 transition-colors text-sm"
                        >
                          −
                        </button>
                        <span className="px-3 py-1 text-stone-800 text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="px-2.5 py-1 text-stone-600 hover:bg-stone-100 transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-stone-300 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-stone-800">
                      ₹
                      {(item.product.price * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </div>
                    <div className="text-xs text-stone-400">
                      ₹{item.product.price.toLocaleString("en-IN")} each
                    </div>
                  </div>
                </div>
              );
            })}
            <div className="text-right">
              <button
                type="button"
                onClick={clearCart}
                className="text-sm text-stone-400 hover:text-red-400 transition-colors"
              >
                Clear cart
              </button>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-20">
              <h2 className="font-serif text-xl font-bold text-stone-800 mb-6">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>₹{Math.round(totalPrice).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-emerald-600">Free</span>
                    ) : (
                      `₹${shipping.toLocaleString("en-IN")}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>GST (18%)</span>
                  <span>₹{Math.round(tax).toLocaleString("en-IN")}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-stone-400">
                    Add ₹{(12500 - totalPrice).toLocaleString("en-IN")} more for
                    free shipping
                  </p>
                )}
                <div className="border-t border-stone-100 pt-3 flex justify-between font-bold text-stone-800 text-base">
                  <span>Total</span>
                  <span>₹{Math.round(orderTotal).toLocaleString("en-IN")}</span>
                </div>
              </div>
              <button
                type="button"
                className="w-full bg-stone-800 text-white py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-700 transition-colors mb-3"
              >
                CHECKOUT
              </button>
              <button
                type="button"
                onClick={() => navigate({ to: "/catalogue" })}
                className="w-full border border-stone-200 text-stone-600 py-3 rounded-xl text-sm font-medium hover:bg-stone-50 transition-colors"
              >
                Continue Shopping
              </button>

              <div className="mt-6 pt-6 border-t border-stone-100">
                <div className="flex flex-col gap-2 text-xs text-stone-400">
                  <div className="flex items-center gap-2">
                    🔒 Secure checkout
                  </div>
                  <div className="flex items-center gap-2">
                    ↺ 30-day returns
                  </div>
                  <div className="flex items-center gap-2">
                    🛡 Premium quality guaranteed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
