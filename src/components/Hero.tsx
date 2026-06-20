"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParallaxImage } from "@/components/ParallaxImage";
import { COMPANY } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

import { Check } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !textRef.current) return;

    // Premium subtle fade-up animation
    gsap.fromTo(
      textRef.current.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.1,
      }
    );

    // Scroll parallax on content
    gsap.to(textRef.current, {
      y: -50,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-navy-dark"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <ParallaxImage
          imageSrc="/hero.png"
          alt="Commercial Kitchen Equipment"
          hero
          plain
          height="120vh"
          className="object-cover opacity-90"
        />
        {/* Sleek, industrial dark overlay heavily weighted on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-transparent to-gray-900/30 z-10 mix-blend-multiply" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex flex-col justify-center text-left">
        <div ref={textRef} className="max-w-3xl flex flex-col items-start">
          
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 border border-white/15 bg-white/5 backdrop-blur-md rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0A4D68] shadow-[0_0_8px_#0A4D68] animate-pulse"></span>
            <span className="text-white/80 text-[11px] sm:text-xs font-semibold tracking-[0.15em] uppercase">
              Trusted Commercial Kitchen Equipment Manufacturer
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-[32px] sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mb-6 font-[var(--font-display)] tracking-tight">
            Commercial Kitchen Equipment & <br className="hidden sm:block" />
            <span className="inline-block mt-2 px-3 sm:px-4 py-1.5 bg-[#0A4D68] text-white rounded shadow-lg border border-white/10">
              Fabrication Solutions
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-normal mb-10 max-w-xl">
            Premium stainless steel kitchen equipment, custom fabrication, installation, and maintenance services for restaurants, hotels, bakeries, cafes, and industrial kitchens.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-gray-900 font-bold rounded-sm shadow-xl hover:bg-gray-100 hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-white font-bold rounded-sm border border-white/30 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-sm"
            >
              Get Quote
            </Link>
          </div>

          {/* Feature List */}
          <div className="w-full pt-8 border-t border-white/10 flex flex-col sm:flex-row flex-wrap gap-y-4 gap-x-8">
            {[
              "Custom Fabrication",
              "Premium Stainless Steel",
              "Fast Delivery",
              "After-Sales Support",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2 sm:gap-3 text-gray-300 font-medium text-xs sm:text-sm">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-[#0A4D68]/20 border border-[#0A4D68]/40">
                  <Check className="w-3 h-3 text-white" />
                </span>
                {feature}
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
