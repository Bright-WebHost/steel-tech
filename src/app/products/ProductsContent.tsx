"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import CTABanner from "@/components/CTABanner";
import { PRODUCTS, CATEGORIES } from "@/lib/data";

export default function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    if (activeCategory !== "all") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <>
      {/* Page Header */}
      <section className="pt-[72px]">
        <div className="bg-navy py-16 lg:py-20 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-blue-light text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                Our Products
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white font-[var(--font-display)] tracking-tight">
                Commercial Kitchen Equipment
              </h1>
              <p className="mt-3 text-white/50 max-w-lg">
                Browse our complete range of stainless steel kitchen equipment,
                designed and manufactured for professional kitchens.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filters + Products */}
      <section className="py-12 lg:py-16 px-5 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-10">
            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-steel-light rounded text-sm text-text focus:outline-none focus:border-blue transition-colors placeholder:text-text-muted"
              />
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 w-full lg:w-auto">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-colors rounded ${
                  activeCategory === "all"
                    ? "bg-navy text-white"
                    : "text-text-secondary hover:text-navy"
                }`}
              >
                All ({PRODUCTS.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-medium uppercase tracking-wider whitespace-nowrap transition-colors rounded ${
                    activeCategory === cat.id
                      ? "bg-navy text-white"
                      : "text-text-secondary hover:text-navy"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg font-semibold text-navy">No products found</p>
              <p className="text-sm text-text-muted mt-2">
                Try adjusting your search or category filter.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
