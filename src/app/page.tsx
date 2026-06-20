"use client";

import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import StatsBar from "@/components/StatsBar";
import CategorySection from "@/components/CategorySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FeaturedProducts from "@/components/FeaturedProducts";
import ContactSection from "@/components/ContactSection";
import CTABanner from "@/components/CTABanner";
import { useSmoothText } from "@/hooks/useSmoothText";

export default function HomePage() {
  // Activate GSAP scroll text reveal animations for elements with .smooth-text
  useSmoothText();

  return (
    <div className="bg-white">
      <section id="hero">
        <Hero />
      </section>
      
      <section id="about">
        <AboutSection />
      </section>

      <StatsBar />

      <section id="categories">
        <CategorySection />
      </section>

      <section id="why-choose-us">
        <WhyChooseUs />
      </section>

      <section id="products">
        <FeaturedProducts />
      </section>

      <section id="contact">
        <ContactSection />
      </section>

      <CTABanner />
    </div>
  );
}
