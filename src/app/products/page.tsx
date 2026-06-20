import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Steel Tech's complete range of commercial kitchen equipment — shawarma machines, display counters, cooking ranges, steel tables, sinks, and more.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
