import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/catalogue", label: "Catalogue" },
    { to: "/about", label: "About Us" },
    { to: "/contact", label: "Contact" },
  ] as const;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({ to: "/catalogue", search: { q: searchQuery } });
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F4F0E8] border-b border-stone-200 shadow-sm">
      <div className="bg-stone-800 text-stone-100 text-center text-xs py-2 tracking-widest">
        FREE SHIPPING ON ORDERS OVER $150 &nbsp;&bull;&nbsp; PREMIUM QUALITY
        GUARANTEED
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex flex-col items-center">
              <span className="text-stone-600 text-lg leading-none">♛</span>
              <span className="font-serif font-bold text-stone-800 text-xl tracking-[0.12em] leading-none">
                CHEFSELEQT
              </span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm text-stone-600 hover:text-stone-900 font-medium tracking-wide transition-colors"
                activeProps={{
                  className:
                    "text-stone-900 border-b-2 border-stone-800 pb-0.5",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="border border-stone-300 rounded-lg px-3 py-1.5 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-stone-400 bg-white"
                />
                <button type="button" onClick={() => setSearchOpen(false)}>
                  <X size={18} className="text-stone-600" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="text-stone-600 hover:text-stone-900 transition-colors"
              >
                <Search size={20} />
              </button>
            )}
            <Link
              to="/cart"
              className="relative text-stone-600 hover:text-stone-900 transition-colors"
            >
              <ShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-stone-800 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="md:hidden text-stone-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
      {mobileOpen && (
        <div className="md:hidden bg-[#F4F0E8] border-t border-stone-200 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className="text-stone-700 font-medium text-base"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
