import { useMemo, useState } from "react";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { products, categories } from "../data/products";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const inCategory = activeCategory === "All" || p.category === activeCategory;
      const matchesQuery =
        q === "" || p.name.toLowerCase().includes(q) || p.cas.toLowerCase().includes(q);
      return inCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="bg-paper min-h-screen pt-8 pb-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-14 gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4 tracking-tight">Product Catalog</h1>
            <p className="text-lg text-slate max-w-lg leading-relaxed">
              Search by CAS number or product name across our laboratory chemicals & reagents range.
            </p>
          </div>
          <div className="w-full lg:w-[400px] relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by CAS no, product name..."
              className="w-full pl-12 pr-6 py-4 rounded-full border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent shadow-sm text-sm bg-white"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate/50 w-5 h-5" />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-1/4">
            <div className="sticky top-28">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate mb-6">Categories</h3>
              <ul className="space-y-1 border-l border-ink/10">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left pl-6 py-3 text-sm transition-all relative ${
                        activeCategory === cat ? "text-ink font-bold" : "text-slate hover:text-ink"
                      }`}
                    >
                      {activeCategory === cat && <span className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-moss" />}
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:w-3/4">
            {filtered.length === 0 ? (
              <p className="text-slate py-20 text-center">No products match your search.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }}
                    className="bg-white border border-ink/[0.06] rounded-3xl p-8 hover:shadow-[0_20px_40px_-15px_rgba(15,44,74,0.08)] hover:border-moss/30 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-xs font-bold text-moss uppercase tracking-widest">{p.category}</span>
                      <span className="px-3 py-1 bg-paper border border-ink/[0.06] text-slate text-xs rounded-full font-medium">
                        {p.grade}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-ink text-2xl mb-1">{p.name}</h4>
                    <p className="text-slate/60 font-mono text-xs mb-6">CAS: {p.cas}</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {p.packSizes.map((size) => (
                        <span key={size} className="px-3 py-1 rounded-full bg-moss-pale text-moss-deep text-xs font-semibold">
                          {size}
                        </span>
                      ))}
                    </div>

                    <p className="text-[11px] uppercase tracking-widest text-slate/50 mb-8">
                      Batch {p.batch} &middot; Best before {p.expiry}
                    </p>

                    <Link to="/contact" className="mt-auto w-full flex items-center justify-between group/btn pt-4 border-t border-ink/[0.05]">
                      <span className="text-sm font-bold text-ink group-hover/btn:text-moss transition-colors">Request Quote</span>
                      <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center group-hover/btn:bg-moss group-hover/btn:text-white transition-colors">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
