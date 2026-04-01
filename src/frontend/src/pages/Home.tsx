import { useNavigate } from "@tanstack/react-router";
import { CheckeredStrip } from "../components/CheckeredBorder";
import { ProductCard } from "../components/ProductCard";
import { type Category, categoryConfig, products } from "../data/products";

const combos = [
  {
    id: "combo-1",
    name: "The Host Set",
    description: "Everything you need to impress at the dinner table.",
    price: "₹3,499",
    color1: "#6E8FA4",
    color2: "#ffffff",
    images: [
      "/assets/generated/product-crockery-1.dim_500x500.jpg",
      "/assets/generated/category-serveware.dim_400x400.jpg",
      "/assets/generated/product-cutlery-1.dim_500x500.jpg",
    ],
  },
  {
    id: "combo-2",
    name: "The Chef's Starter",
    description: "Tools and crockery for the home chef who means business.",
    price: "₹2,799",
    color1: "#D98B5B",
    color2: "#FFF8F0",
    images: [
      "/assets/generated/product-tools-1.dim_500x500.jpg",
      "/assets/generated/product-crockery-1.dim_500x500.jpg",
      "/assets/generated/category-serveware.dim_400x400.jpg",
    ],
  },
  {
    id: "combo-3",
    name: "The Table Story",
    description: "A curated mix of cutlery and serveware for beautiful meals.",
    price: "₹4,199",
    color1: "#8B7BA8",
    color2: "#FAF5FF",
    images: [
      "/assets/generated/product-cutlery-1.dim_500x500.jpg",
      "/assets/generated/category-serveware.dim_400x400.jpg",
      "/assets/generated/product-crockery-1.dim_500x500.jpg",
    ],
  },
];

export function Home() {
  const navigate = useNavigate();
  const featured = products.filter((p) => p.badge === "Bestseller").slice(0, 4);
  const bestSellers = products.filter((p) => p.badge === "Bestseller");
  const categories = Object.entries(categoryConfig) as [
    Category,
    (typeof categoryConfig)[Category],
  ][];

  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      <section className="relative bg-[#F6F2EA] overflow-hidden">
        <CheckeredStrip color1="#8B1A1A" color2="#1a1a1a" height={8} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-stone-500 text-sm tracking-[0.2em] uppercase mb-3">
                Premium Kitchenware &amp; Crockery
              </p>
              <h1 className="font-serif text-4xl lg:text-6xl text-stone-900 font-bold leading-tight mb-6">
                Elevate Your
                <br />
                Dining
                <br />
                <span className="text-stone-600">Experience</span>
              </h1>
              <p className="text-stone-600 text-lg leading-relaxed mb-8 max-w-md">
                Discover our curated collection of premium crockery, cutlery,
                and kitchenware. Crafted for those who believe every meal
                deserves a beautiful setting.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  type="button"
                  onClick={() => navigate({ to: "/catalogue" })}
                  data-ocid="home.primary_button"
                  className="bg-stone-800 text-white px-8 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-700 transition-colors"
                >
                  SHOP NOW
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ to: "/about" })}
                  data-ocid="home.secondary_button"
                  className="border border-stone-800 text-stone-800 px-8 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-800 hover:text-white transition-colors"
                >
                  OUR STORY
                </button>
              </div>
              <div className="mt-10 flex gap-8">
                {[
                  ["45+", "Years of experience"],
                  ["5000+", "Happy customers"],
                  ["100%", "Premium quality"],
                ].map(([num, label]) => (
                  <div key={label}>
                    <div className="font-serif text-2xl font-bold text-stone-800">
                      {num}
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div
                className="relative p-3 rounded-2xl"
                style={{
                  background:
                    "repeating-conic-gradient(#B9C8D1 0% 25%, #ffffff 0% 50%) 0 0 / 24px 24px",
                }}
              >
                <img
                  src="/assets/generated/hero-banner.dim_1200x600.jpg"
                  alt="Premium dining setting"
                  className="w-full h-80 lg:h-96 object-cover rounded-xl shadow-lg"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg p-4 hidden sm:block">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">♛</span>
                  <div>
                    <div className="text-xs font-bold text-stone-800">
                      Premium Grade
                    </div>
                    <div className="text-xs text-stone-500">
                      Certified Quality
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <CheckeredStrip color1="#6E8FA4" color2="#ffffff" height={8} />
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
              Explore
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold">
              Our Collections
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map(([key, cfg]) => (
              <button
                type="button"
                key={key}
                onClick={() =>
                  navigate({ to: "/catalogue", search: { category: key } })
                }
                className="group relative overflow-hidden rounded-xl cursor-pointer hover:shadow-lg transition-all duration-300"
              >
                <div
                  className="p-2 rounded-xl"
                  style={{
                    background: `repeating-conic-gradient(${cfg.color1} 0% 25%, ${cfg.color2} 0% 50%) 0 0 / 16px 16px`,
                  }}
                >
                  <div className="bg-white rounded-lg overflow-hidden">
                    <img
                      src={cfg.image}
                      alt={cfg.label}
                      className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="p-3 text-center">
                      <h3 className="font-serif text-stone-800 font-semibold text-sm">
                        {cfg.label}
                      </h3>
                      <p className="text-xs text-stone-400 mt-0.5 leading-snug">
                        {cfg.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
              Handpicked for you
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold">
              Featured Collections
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => navigate({ to: "/catalogue" })}
              className="border border-stone-800 text-stone-800 px-10 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-800 hover:text-white transition-colors"
            >
              VIEW ALL PRODUCTS
            </button>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
              Our most loved picks
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold">
              Best Sellers
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              type="button"
              data-ocid="bestsellers.primary_button"
              onClick={() => navigate({ to: "/catalogue" })}
              className="border border-stone-800 text-stone-800 px-10 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-800 hover:text-white transition-colors"
            >
              VIEW ALL
            </button>
          </div>
        </div>
      </section>

      {/* Curated Combos */}
      <section className="py-16 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-2">
              Sets made to go together
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold">
              Curated Combos
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {combos.map((combo, i) => (
              <div
                key={combo.id}
                data-ocid={`combos.item.${i + 1}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className="h-3"
                  style={{
                    background: `repeating-conic-gradient(${combo.color1} 0% 25%, ${combo.color2} 0% 50%) 0 0 / 12px 12px`,
                  }}
                />
                {/* Collage image grid */}
                <div className="grid grid-cols-3 gap-1 p-3 bg-stone-50">
                  {combo.images.map((img, imgIdx) => (
                    <div
                      key={`${combo.id}-img-${imgIdx}`}
                      className={`overflow-hidden rounded-lg ${
                        imgIdx === 0 ? "col-span-2 row-span-1" : ""
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${combo.name} item ${imgIdx + 1}`}
                        className="w-full h-24 object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-serif text-lg font-bold text-stone-800">
                      {combo.name}
                    </h3>
                    <span className="text-sm font-semibold text-stone-700 whitespace-nowrap ml-2">
                      {combo.price}
                    </span>
                  </div>
                  <p className="text-stone-500 text-sm mb-4">
                    {combo.description}
                  </p>
                  <button
                    type="button"
                    data-ocid={`combos.primary_button.${i + 1}`}
                    onClick={() => navigate({ to: "/catalogue" })}
                    className="w-full border border-stone-800 text-stone-800 py-2.5 rounded-xl text-sm font-semibold tracking-wider hover:bg-stone-800 hover:text-white transition-colors"
                  >
                    SHOP COMBO
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-stone-900 text-white">
        <CheckeredStrip color1="#D98B5B" color2="#FFF8F0" height={6} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold">
              The CHEFSELEQT Promise
            </h2>
            <p className="text-stone-400 mt-3 max-w-xl mx-auto">
              We stand behind every piece we sell. Our commitment to quality,
              craftsmanship, and your satisfaction is absolute.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "⭐",
                title: "Premium Materials",
                desc: "Only the finest 18/10 stainless steel, bone china, and natural materials.",
              },
              {
                icon: "🛡",
                title: "Lifetime Guarantee",
                desc: "Our products are built to last. We stand behind every item.",
              },
              {
                icon: "📦",
                title: "Gift Ready",
                desc: "Beautifully packaged in premium boxes, perfect for any occasion.",
              },
              {
                icon: "↺",
                title: "Easy Returns",
                desc: "30-day hassle-free returns. No questions asked.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-serif font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-stone-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
        <CheckeredStrip color1="#8B7BA8" color2="#FAF5FF" height={6} />
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl text-stone-800 font-bold">
              What Our Customers Say
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya S.",
                role: "Home Chef",
                text: "CHEFSELEQT's Blanc dinner set is stunning. Every dinner party I host, guests ask where I got the crockery. Pure elegance.",
              },
              {
                name: "James T.",
                role: "Food Blogger",
                text: "The Heritage Cutlery Set transformed my table. Guests always notice it — the finish is absolutely flawless.",
              },
              {
                name: "Amara K.",
                role: "Interior Stylist",
                text: "The checkered presentation boxes are as beautiful as the products inside. CHEFSELEQT understands luxury is in every detail.",
              },
            ].map((t) => (
              <div key={t.name} className="bg-[#F6F2EA] rounded-2xl p-6">
                <div className="text-amber-400 mb-3 text-lg">★★★★★</div>
                <p className="text-stone-700 text-sm leading-relaxed mb-4 italic">
                  "{t.text}"
                </p>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-stone-400">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <CheckeredStrip color1="#D98B5B" color2="#FFF8F0" height={8} />
        <div className="bg-[#F6F2EA] py-16">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold mb-4">
              Ready to Elevate Your Kitchen?
            </h2>
            <p className="text-stone-600 mb-8">
              Browse our complete catalogue of premium kitchenware and find your
              perfect pieces.
            </p>
            <button
              type="button"
              data-ocid="home.explore_button"
              onClick={() => navigate({ to: "/catalogue" })}
              className="bg-stone-800 text-white px-10 py-4 rounded-xl font-semibold text-lg tracking-wider hover:bg-stone-700 transition-colors"
            >
              EXPLORE CATALOGUE
            </button>
          </div>
        </div>
        <CheckeredStrip color1="#8B1A1A" color2="#1a1a1a" height={8} />
      </section>
    </div>
  );
}
