import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex flex-col mb-4">
              <span className="text-stone-400 text-xl">♛</span>
              <span className="font-serif text-white text-xl font-bold tracking-widest">
                CHEFSELEQT
              </span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              Premium crockery and kitchenware crafted for those who believe
              every meal deserves a beautiful setting.
            </p>
            <div className="flex gap-3">
              {[
                { s: "f", label: "Facebook" },
                { s: "ig", label: "Instagram" },
                { s: "tw", label: "Twitter" },
                { s: "yt", label: "YouTube" },
              ].map(({ s, label }) => (
                <div
                  key={s}
                  title={label}
                  className="w-8 h-8 bg-stone-700 hover:bg-stone-600 rounded-full flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="text-xs text-stone-300">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
              Shop
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              {[
                ["Cutlery", "cutlery"],
                ["Crockery", "crockery"],
                ["Kitchen Tools", "kitchen-tools"],
                ["Serveware", "serveware"],
              ].map(([label, cat]) => (
                <li key={cat}>
                  <Link
                    to="/catalogue"
                    search={{ category: cat }}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Sustainability
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4 tracking-wider text-sm uppercase">
              Stay Inspired
            </h4>
            <p className="text-sm text-stone-400 mb-3">
              Subscribe for exclusive offers, new arrivals, and culinary
              inspiration.
            </p>
            {subscribed ? (
              <p className="text-sm text-emerald-400">
                Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="bg-stone-800 border border-stone-600 rounded-lg px-3 py-2 text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-1 focus:ring-stone-400"
                  required
                />
                <button
                  type="submit"
                  className="bg-stone-100 text-stone-900 text-sm font-semibold py-2 rounded-lg hover:bg-white transition-colors tracking-wider"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500">
          <span>
            © {new Date().getFullYear()} CHEFSELEQT. All rights reserved.
          </span>
          <div className="flex gap-4 mt-2 sm:mt-0">
            <a href="/" className="hover:text-stone-300">
              Privacy Policy
            </a>
            <a href="/" className="hover:text-stone-300">
              Terms of Service
            </a>
            <a href="/" className="hover:text-stone-300">
              Returns
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
