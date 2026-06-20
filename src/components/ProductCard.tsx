"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Product, getCategoryById, getWhatsAppLink, PRODUCT_IMAGES } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const category = getCategoryById(product.category);
  const image = PRODUCT_IMAGES[product.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      className="group h-full"
    >
      <div className="h-full border border-steel-light rounded-lg overflow-hidden hover:border-blue/30 hover:shadow-md transition-all duration-300 flex flex-col bg-white">
        {/* Image */}
        <div className="relative h-36 sm:h-48 bg-bg-alt flex items-center justify-center p-3 sm:p-4 border-b border-steel-light overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={product.name}
              className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-steel-light/20">
              <span className="text-4xl opacity-20">🏭</span>
            </div>
          )}
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white border border-steel-light text-text-secondary text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider rounded shadow-sm">
            {category?.name}
          </span>
        </div>

        {/* Content */}
        <div className="p-3 sm:p-5 flex flex-col flex-1">
          <h3 className="text-sm sm:text-base font-semibold text-navy group-hover:text-blue transition-colors line-clamp-1 sm:line-clamp-none">
            {product.name}
          </h3>
          <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-text-muted leading-relaxed line-clamp-2 flex-1">
            {product.description}
          </p>

          {product.features && (
            <div className="mt-2 sm:mt-3 flex flex-wrap gap-1 sm:gap-1.5 hidden sm:flex">
              {product.features.map((feat) => (
                <span
                  key={feat}
                  className="px-1.5 py-0.5 sm:px-2 sm:py-0.5 bg-bg-alt text-text-secondary text-[9px] sm:text-[10px] font-medium rounded"
                >
                  {feat}
                </span>
              ))}
            </div>
          )}

          <a
            href={getWhatsAppLink(product.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 sm:mt-4 inline-flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-blue hover:text-navy transition-colors"
          >
            <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            Get Quote
          </a>
        </div>
      </div>
    </motion.div>
  );
}
