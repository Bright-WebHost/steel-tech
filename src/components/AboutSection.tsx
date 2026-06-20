"use client";

import { COMPANY, PRODUCT_IMAGES } from "@/lib/data";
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

          <h2 className="smooth-text max-w-xl text-4xl font-bold leading-tight text-navy font-[var(--font-display)]">
            Trusted Kitchen Equipment
            <br />Manufacturer in Mangalore
          </h2>

          <div className="smooth-text h-[3px] w-14 bg-blue" />

          <p className="smooth-text max-w-xl text-base leading-relaxed text-text-secondary">
            Steel Tech delivers premium-grade, exceptionally durable commercial
            stainless steel kitchen equipment — built with precision from our
            advanced fabrication facility in Adyar Kannur, Mangalore.
          </p>

          <p className="smooth-text max-w-xl text-base leading-relaxed text-text-secondary">
            Our specialization includes custom commercial kitchen setups for
            restaurants, hotels, bakeries, school canteens, and catering
            businesses. Every piece is crafted with SS 304 food-grade stainless
            steel for hygiene, durability, and decades of reliable performance.
          </p>
        </div>

        {/* ================= RIGHT COLUMN (CREATIVE COLLAGE) ================= */}
        <div className="relative h-[350px] sm:h-[450px] lg:h-[600px] w-full mt-10 lg:mt-0">
          
          {/* Decorative Background Elements */}
          <div className="absolute top-[10%] right-[10%] w-[60%] h-[70%] bg-blue/5 rounded-2xl -rotate-6 transition-transform hover:rotate-0 duration-500" />
          <div className="absolute top-[15%] right-[5%] w-24 h-24 bg-navy/10 rounded-full blur-xl" />

          {/* MAIN TALL IMAGE (Back right) */}
          <div className="absolute top-0 right-0 w-[75%] h-[80%] rounded-2xl overflow-hidden bg-navy shadow-2xl z-10 hover:-translate-y-2 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-tr from-navy via-navy-light to-navy" />
            <img
              src={PRODUCT_IMAGES["shawarma-machine"]}
              alt="Steel Tech shawarma machine"
              className="w-full h-full object-contain p-8 relative z-[1]"
            />
          </div>

          {/* SECONDARY LANDSCAPE IMAGE (Front left overlapping) */}
          <div className="absolute bottom-0 left-0 w-[65%] h-[45%] rounded-2xl overflow-hidden bg-white shadow-[0_20px_50px_rgba(15,31,61,0.15)] z-20 border-8 border-bg-alt hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-gradient-to-tr from-white to-steel-light/30" />
            <img
              src={PRODUCT_IMAGES["cooking-range-multi"]}
              alt="Steel Tech commercial cooking range"
              className="w-full h-full object-contain p-6 relative z-[1]"
            />
          </div>

          {/* Accent Dots/Square */}
          <div className="absolute -bottom-6 right-12 h-16 w-16 bg-blue rounded-tl-3xl rounded-br-3xl z-30" />
        </div>

      </div>
    </section>
  );
}
