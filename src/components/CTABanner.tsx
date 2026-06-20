"use client";

import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/lib/data";
import { useSmoothText } from "@/hooks/useSmoothText";

export default function CTABanner() {
  useSmoothText();

  return (
    <section className="py-20 lg:py-28 px-6 bg-navy relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue rounded-full blur-3xl opacity-10" />

      <div className="mx-auto max-w-3xl text-center relative">
        <p className="smooth-text text-xs lg:text-sm uppercase tracking-[0.35em] text-blue-light mb-4">
          Ready to get started?
        </p>
        <h2 className="smooth-text text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-[var(--font-display)] leading-tight">
          Let&apos;s equip your kitchen
          <br />with the best
        </h2>
        <p className="mt-5 text-white/50 leading-relaxed max-w-lg mx-auto">
          Get in touch for competitive pricing on commercial kitchen
          equipment. Custom fabrication available for any requirement.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={COMPANY.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-navy text-sm font-semibold rounded hover:bg-white/90 transition-colors"
          >
            Get a Free Quote
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href={`tel:${COMPANY.phone}`}
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white text-sm font-semibold rounded hover:bg-white/10 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            {COMPANY.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
