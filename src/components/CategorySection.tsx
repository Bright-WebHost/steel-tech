"use client";

import { useState, useEffect } from "react";
import { useSmoothText } from "@/hooks/useSmoothText";
import {
  CATEGORIES,
  getProductsByCategory,
  PRODUCT_IMAGES,
  getWhatsAppLink,
} from "@/lib/data";

export default function CategorySection() {
  const [active, setActive] = useState(0);
  useSmoothText();

  // Preload all first-product images
  useEffect(() => {
    CATEGORIES.forEach((cat) => {
      const products = getProductsByCategory(cat.id);
      if (products[0]) {
        const img = new window.Image();
        img.src = PRODUCT_IMAGES[products[0].id] || "";
      }
    });
  }, []);

  const activeCategory = CATEGORIES[active];
  const categoryProducts = getProductsByCategory(activeCategory.id);
  // Pick the first product with an image for the center display
  const heroProduct = categoryProducts[0];
  const heroImage = heroProduct ? PRODUCT_IMAGES[heroProduct.id] : "";

  return (
    <section id="categories" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1300px] px-6">

        {/* HEADER */}
        <div className="mb-14 lg:mb-20 max-w-4xl">
          <p className="smooth-text text-xs lg:text-sm uppercase tracking-[0.35em] text-text-secondary">
            Our Categories
          </p>
          <h2 className="smooth-text mt-3 lg:mt-4 text-3xl lg:text-5xl font-bold text-navy font-[var(--font-display)] leading-tight">
            Premium equipment<br />built for reliability
          </h2>
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-[280px_420px_1fr]">

          {/* LEFT — CATEGORY BARS */}
          <div className="flex overflow-x-auto hide-scrollbar lg:flex-col lg:space-y-5 space-x-3 lg:space-x-0 pb-4 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0">
            {CATEGORIES.map((cat, i) => {
              const isActive = i === active;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActive(i)}
                  className={`relative flex-shrink-0 lg:w-full px-5 py-3 lg:px-7 lg:py-7 text-left transition-all duration-300 rounded-full lg:rounded-none
                    ${
                      isActive
                        ? "bg-navy text-white shadow-md lg:shadow-none"
                        : "bg-steel-light/30 lg:bg-transparent text-text-secondary hover:text-navy"
                    }`}
                >
                  <span
                    className={`absolute left-0 top-0 h-full w-[4px] hidden lg:block ${
                      isActive ? "bg-blue" : "bg-transparent"
                    }`}
                  />
                  <span className="block text-sm lg:text-lg font-semibold whitespace-nowrap lg:whitespace-normal">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* CENTER — IMAGE */}
          <div className="flex justify-center">
            <div className="relative h-[360px] lg:h-[580px] w-[260px] lg:w-[380px] overflow-hidden bg-white border border-steel-light rounded-lg p-6 transition-opacity duration-300">
              {heroImage && (
                <img
                  src={heroImage}
                  alt={heroProduct?.name || activeCategory.name}
                  className="w-full h-full object-contain"
                />
              )}

              <div className="absolute bottom-4 right-4 lg:bottom-5 lg:right-5 text-5xl lg:text-7xl font-bold text-navy/10 font-[var(--font-display)]">
                {String(active + 1).padStart(2, "0")}
              </div>
            </div>
          </div>

          {/* RIGHT — TEXT */}
          <div className="flex max-w-[640px] flex-col justify-center space-y-5 lg:space-y-7">
            <p className="smooth-text text-xs uppercase tracking-[0.4em] text-text-secondary">
              About this category
            </p>

            <h3 className="smooth-text text-2xl lg:text-[36px] font-bold text-navy font-[var(--font-display)] leading-snug">
              {activeCategory.name}
            </h3>

            <p className="smooth-text text-base lg:text-[19px] leading-relaxed text-text-secondary">
              {activeCategory.description}
            </p>

            <p className="text-sm text-text-muted">
              {activeCategory.productCount} product models available
            </p>

            {/* Product list */}
            <div className="space-y-2 pt-2">
              {categoryProducts.map((product) => (
                <div key={product.id} className="flex items-center justify-between py-2 border-b border-steel-light last:border-b-0">
                  <span className="text-sm font-semibold text-navy">
                    {product.name}
                  </span>
                  <a
                    href={getWhatsAppLink(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue underline underline-offset-4 hover:text-navy transition"
                  >
                    Get quote →
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
