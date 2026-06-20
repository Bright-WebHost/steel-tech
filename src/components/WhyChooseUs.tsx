"use client";

import { useState, useEffect } from "react";
import { useSmoothText } from "@/hooks/useSmoothText";
import { PRODUCT_IMAGES } from "@/lib/data";
import { ShieldCheck, PenTool, BadgeDollarSign, HeadphonesIcon } from "lucide-react";

const featuresLeft = [
  {
    title: "Premium SS 304 Grade",
    description:
      "Built with food-grade stainless steel that resists corrosion and meets the strictest hygiene standards.",
    icon: ShieldCheck,
  },
  {
    title: "Custom Fabrication",
    description:
      "We design and fabricate equipment tailored to your exact kitchen layout and specifications.",
    icon: PenTool,
  },
];

const featuresRight = [
  {
    title: "Factory-Direct Pricing",
    description:
      "Buy directly from the manufacturer. No middlemen — just competitive pricing from our Mangalore facility.",
    icon: BadgeDollarSign,
  },
  {
    title: "Installation & Support",
    description:
      "From delivery to installation and after-sales maintenance, we're with you at every step.",
    icon: HeadphonesIcon,
  },
];

export default function WhyChooseUs() {
  useSmoothText();

  // Array of images to cycle through
  const images = [
    PRODUCT_IMAGES["bakery-display-counter"],
    PRODUCT_IMAGES["cooking-range-multi"],
    PRODUCT_IMAGES["shawarma-machine"],
    PRODUCT_IMAGES["al-faham-grill"],
  ].filter(Boolean);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="why-us" className="bg-blue py-12 lg:py-16 overflow-hidden text-white">
      <div className="mx-auto max-w-[1300px] px-6">
        
        {/* Heading */}
        <div className="mb-10 lg:mb-14 text-center max-w-2xl mx-auto">
          <p className="smooth-text text-sm uppercase tracking-[0.2em] text-white/80 mb-3">
            Why Choose Us
          </p>
          <h2 className="smooth-text text-4xl lg:text-5xl font-bold font-[var(--font-display)] leading-tight">
            The Steel Tech Advantage
          </h2>
          <div className="mt-6 mx-auto w-16 h-[3px] bg-white" />
        </div>

        {/* Central Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-12 lg:gap-16 items-center">
          
          {/* LEFT FEATURES */}
          <div className="flex flex-col gap-12 lg:py-10">
            {featuresLeft.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="smooth-text text-center lg:text-right flex flex-col items-center lg:items-end group">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-5 lg:mb-6 text-white group-hover:bg-white group-hover:text-blue transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-[var(--font-display)]">
                    {item.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed max-w-sm lg:ml-auto">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CENTER IMAGE */}
          <div className="relative order-first lg:order-none mx-auto w-full max-w-[320px] sm:max-w-[400px] lg:w-[420px] h-[320px] sm:h-[400px] lg:h-[580px] rounded-2xl overflow-hidden bg-navy flex-shrink-0 shadow-[0_0_40px_rgba(0,0,0,0.2)]">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-tr-full" />
            
            {images.length > 0 && (
              <img
                key={currentImageIndex} // force re-render/animation on change
                src={images[currentImageIndex]}
                alt="Premium Quality Fabrication"
                className="w-full h-full object-contain p-10 relative z-10 drop-shadow-2xl transition-all duration-700 hover:scale-105"
              />
            )}
            
            {/* Central Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/50 blur-3xl rounded-full z-0" />
          </div>

          {/* RIGHT FEATURES */}
          <div className="flex flex-col gap-12 lg:py-10">
            {featuresRight.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="smooth-text text-center lg:text-left flex flex-col items-center lg:items-start group">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-5 lg:mb-6 text-white group-hover:bg-white group-hover:text-blue transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 font-[var(--font-display)]">
                    {item.title}
                  </h3>
                  <p className="text-white/80 leading-relaxed max-w-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
