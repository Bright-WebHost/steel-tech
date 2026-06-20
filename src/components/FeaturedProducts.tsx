"use client";

import { useSmoothText } from "@/hooks/useSmoothText";
import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";
import {
  PRODUCTS,
  getCategoryById,
  getWhatsAppLink,
  PRODUCT_IMAGES,
} from "@/lib/data";

// Hand-picked best-sellers across categories
const FEATURED_IDS = [
  "shawarma-machine",
  "al-faham-grill",
  "bakery-display-counter",
  "cooking-range-multi",
  "bain-marie",
  "deep-fryer",
  "steel-table",
  "snacks-hot-case",
];

const FEATURED = FEATURED_IDS.map(
  (id) => PRODUCTS.find((p) => p.id === id)!
).filter(Boolean);

export default function FeaturedProducts() {
  useSmoothText();

  return (
    <section className="relative bg-[#F8F9FA] py-20 lg:py-28 overflow-hidden z-0">
      
      {/* --- BEAUTIFUL BACKGROUND SHAPES & PATTERNS --- */}
      {/* Top Right Accent Glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 -z-10" />
      
      {/* Bottom Left Accent Glow */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-navy/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4 -z-10" />
      
      {/* Subtle Dot Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] -z-10 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#0f1f3d 2px, transparent 2px)', backgroundSize: '40px 40px' }}
      />
      {/* ------------------------------------------------ */}

      <div className="mx-auto max-w-[1200px] px-6">

        {/* Header */}
        <div className="mb-14 lg:mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="smooth-text text-xs lg:text-sm uppercase tracking-[0.35em] text-text-secondary">
              Featured Equipment
            </p>
            <h2 className="smooth-text mt-3 lg:mt-4 text-3xl lg:text-5xl font-bold text-navy font-[var(--font-display)] leading-tight">
              Popular products
            </h2>
            <div className="mt-4 w-12 h-[3px] bg-blue" />
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-navy underline underline-offset-4 hover:text-blue transition"
          >
            View all products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Classic 4-Column Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {FEATURED.map((product) => {
            const category = getCategoryById(product.category);
            const image = PRODUCT_IMAGES[product.id];
            
            return (
              <div
                key={product.id}
                className="group bg-white rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-navy/5 border border-transparent hover:border-blue/10 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-36 sm:h-56 bg-white flex items-center justify-center p-2 overflow-hidden border-b border-gray-50">
                  {image ? (
                    <img
                      src={image}
                      alt={product.name}
                      className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-110 drop-shadow-sm"
                    />
                  ) : (
                    <span className="text-4xl opacity-20">🏭</span>
                  )}
                </div>

                {/* Info */}
                <div className="p-3 sm:p-5 sm:pt-4 flex-grow flex flex-col">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-text-muted mb-1 line-clamp-1">
                    {category?.name}
                  </p>
                  <h3 className="text-xs sm:text-sm font-bold text-navy group-hover:text-blue transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <div className="mt-auto pt-3 sm:pt-4">
                    <a
                      href={getWhatsAppLink(product.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-semibold text-blue group-hover:text-navy transition-colors"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span className="hidden sm:inline">Get Quote →</span>
                      <span className="sm:hidden">Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
