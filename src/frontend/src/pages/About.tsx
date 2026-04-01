import { useNavigate } from "@tanstack/react-router";
import { CheckeredStrip } from "../components/CheckeredBorder";

export function About() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#F6F2EA]">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <CheckeredStrip color1="#6E8FA4" color2="#ffffff" height={8} />
        <div className="relative">
          <img
            src="/assets/generated/about-banner-real.dim_1200x500.jpg"
            alt="Real kitchens, real people — CHEFSELEQT"
            className="w-full h-72 lg:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
            <div className="text-center text-white">
              <p className="text-stone-300 text-xs tracking-[0.25em] uppercase mb-2">
                Real people. Real kitchens.
              </p>
              <h1 className="font-serif text-4xl lg:text-6xl font-bold">
                We're just really into
                <br />
                good kitchenware.
              </h1>
            </div>
          </div>
        </div>
        <CheckeredStrip color1="#D98B5B" color2="#FFF8F0" height={8} />
      </div>

      {/* Brand Story */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-4">
            Who We Are
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl text-stone-800 font-bold mb-6">
            Born from a Passion for Beautiful Cooking
          </h2>
          <div className="w-16 h-0.5 bg-stone-300 mx-auto mb-8" />
          <p className="text-stone-600 leading-relaxed text-lg mb-6">
            CHEFSELEQT traces its roots to the late 1970s, when a passionate
            craftsman and culinary enthusiast, Arjun Mehta, began handpicking
            and supplying premium kitchenware to discerning households and
            professional kitchens in central India. Frustrated by the lack of
            genuinely well-made, beautifully designed tools accessible to both
            home cooks and professionals, he set out to build something enduring
            — a brand that would stand the test of time.
          </p>
          <p className="text-stone-600 leading-relaxed text-lg">
            Over four and a half decades later, CHEFSELEQT has grown into one of
            the most trusted names in premium kitchenware, serving thousands of
            discerning customers across the country. Our distinctive checkered
            brand identity — a different color combination for each category —
            is a mark of quality, character, and craftsmanship that our
            customers proudly display in their kitchens and on their tables.
          </p>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 bg-[#F6F2EA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-stone-400 text-xs tracking-[0.25em] uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="font-serif text-3xl text-stone-800 font-bold">
              Built on Trust. Driven by Quality.
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 45+ Years */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div
                className="h-3"
                style={{
                  background:
                    "repeating-conic-gradient(#8B1A1A 0% 25%, #1a1a1a 0% 50%) 0 0 / 12px 12px",
                }}
              />
              <div className="p-10 text-center">
                <div className="font-serif text-6xl font-bold text-stone-800 leading-none mb-2">
                  45<span className="text-[#8B1A1A]">+</span>
                </div>
                <div className="text-stone-400 text-xs tracking-[0.2em] uppercase mb-4">
                  Years in Business
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">
                  A Heritage of Expertise
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Trusted expertise built over four and a half decades in the
                  kitchenware industry — from small beginnings to one of the
                  most respected names in the craft.
                </p>
              </div>
            </div>

            {/* Quality */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div
                className="h-3"
                style={{
                  background:
                    "repeating-conic-gradient(#6E8FA4 0% 25%, #ffffff 0% 50%) 0 0 / 12px 12px",
                }}
              />
              <div className="p-10 text-center">
                <div className="text-6xl mb-2">✦</div>
                <div className="text-stone-400 text-xs tracking-[0.2em] uppercase mb-4">
                  Our Promise
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">
                  Quality That Never Disappoints
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  We stand behind every product we make — our loyal and new
                  customers deserve nothing less. From raw materials to finished
                  pieces, every step is held to our uncompromising standard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl text-stone-800 font-bold">
              Our Values
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                color1: "#8B1A1A",
                color2: "#1a1a1a",
                title: "Uncompromising Quality",
                icon: "⭐",
                desc: "Every product in our range is held to the highest standards. From the grade of stainless steel in our cutlery to the firing temperature of our bone china, quality is non-negotiable at every step.",
              },
              {
                color1: "#6E8FA4",
                color2: "#ffffff",
                title: "Sustainable Craft",
                icon: "🌿",
                desc: "We partner with artisans and manufacturers who share our commitment to sustainable production. Our bamboo utensils, recycled packaging, and responsibly sourced materials reflect our care for the planet.",
              },
              {
                color1: "#8B7BA8",
                color2: "#FAF5FF",
                title: "Timeless Design",
                icon: "✦",
                desc: "We don't chase trends. Our designs are guided by function, elegance, and longevity. We create pieces that look as beautiful in 20 years as they do today — that's the CHEFSELEQT difference.",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="bg-[#F6F2EA] rounded-2xl overflow-hidden shadow-sm"
              >
                <div
                  className="h-3"
                  style={{
                    background: `repeating-conic-gradient(${v.color1} 0% 25%, ${v.color2} 0% 50%) 0 0 / 12px 12px`,
                  }}
                />
                <div className="p-8 text-center">
                  <div className="text-4xl mb-4">{v.icon}</div>
                  <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">
                    {v.title}
                  </h3>
                  <p className="text-stone-500 text-sm leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Milestones */}
      <section className="py-16 bg-[#F6F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl text-stone-800 font-bold">
              Our Journey
            </h2>
            <div className="w-16 h-0.5 bg-stone-300 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                year: "1979",
                event:
                  "Founded in Indore with a curated selection of premium kitchenware",
              },
              {
                year: "1995",
                event:
                  "Expanded to serve professional chefs and hospitality clients",
              },
              {
                year: "2010",
                event: "Launched our signature Blanc porcelain collection",
              },
              {
                year: "2024",
                event:
                  "45+ years of premium kitchenware, thousands of loyal customers",
              },
            ].map((m) => (
              <div
                key={m.year}
                className="text-center p-6 rounded-2xl bg-white"
              >
                <div className="font-serif text-3xl font-bold text-stone-800 mb-2">
                  {m.year}
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {m.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-white py-16 text-center">
        <CheckeredStrip color1="#6E8FA4" color2="#ffffff" height={6} />
        <div className="max-w-2xl mx-auto px-4 py-12">
          <h2 className="font-serif text-3xl font-bold mb-4">
            Discover Our Collections
          </h2>
          <p className="text-stone-400 mb-8">
            Every piece tells a story of craft, passion, and an unyielding
            dedication to quality.
          </p>
          <button
            type="button"
            onClick={() => navigate({ to: "/catalogue" })}
            className="bg-white text-stone-900 px-10 py-3 rounded-xl font-semibold tracking-wider hover:bg-stone-100 transition-colors"
          >
            SHOP NOW
          </button>
        </div>
      </section>
    </div>
  );
}
