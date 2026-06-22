"use client";

import { PRODUCT_IMAGES } from "@/lib/data";
import { useSmoothText } from "@/hooks/useSmoothText";

export default function AboutSection() {
  useSmoothText();

  return (
    <section
      id="about"
      className="bg-bg-alt pt-10 pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 grid gap-10 lg:grid-cols-2 lg:items-center">

        {/* ================= LEFT COLUMN ================= */}
        <div className="space-y-5">

          <h2 className="smooth-text max-w-xl text-3xl sm:text-4xl font-bold leading-tight text-navy font-[var(--font-display)]">
            Trusted Kitchen Equipment
            <br />Manufacturer in Mangalore
          </h2>

          <div className="smooth-text h-[3px] w-14 bg-blue" />

          <p className="smooth-text max-w-xl text-base leading-relaxed text-text-secondary">
            Since 2018, Steel Tech has been building reliable, high-quality stainless steel kitchen equipment. We make everything right here in our workshop in Adyar Kannur, Mangalore.
          </p>

          <p className="smooth-text max-w-xl text-base leading-relaxed text-text-secondary">
            We supply custom kitchen setups for restaurants, bakeries, school canteens, and caterers. By using strong SS 304 food-grade stainless steel, we ensure our products last for years and keep your kitchen clean and efficient.
          </p>
        </div>

        {/* ================= RIGHT COLUMN (SIMPLER IMAGE PRESENTATION) ================= */}
        <div className="relative h-[300px] sm:h-[400px] w-full mt-10 lg:mt-0">
          
          <div className="absolute top-0 right-0 w-[90%] h-[90%] rounded-xl overflow-hidden bg-white shadow-md z-10 border border-steel-light">
            <img
              src={PRODUCT_IMAGES["shawarma-machine"]}
              alt="Steel Tech shawarma machine"
              className="w-full h-full object-contain p-6"
            />
          </div>

          <div className="absolute bottom-0 left-0 w-[50%] h-[50%] rounded-xl overflow-hidden bg-white shadow-lg z-20 border-4 border-bg-alt">
            <img
              src={PRODUCT_IMAGES["cooking-range-multi"]}
              alt="Steel Tech commercial cooking range"
              className="w-full h-full object-contain p-4"
            />
          </div>
          
        </div>

      </div>
    </section>
  );
}
