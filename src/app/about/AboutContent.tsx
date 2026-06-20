"use client";

import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";
import CTABanner from "@/components/CTABanner";

const CAPABILITIES = [
  {
    title: "In-House Manufacturing",
    description:
      "Complete facility with cutting, bending, welding, and finishing capabilities under one roof.",
  },
  {
    title: "Custom Fabrication",
    description:
      "Bespoke kitchen equipment designed and built to your exact specifications and space.",
  },
  {
    title: "Quality Materials",
    description:
      "Only SS 304 grade stainless steel and premium components for lasting durability.",
  },
  {
    title: "Quick Turnaround",
    description:
      "Efficient production ensures timely delivery without compromising quality.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* Header */}
      <section className="pt-[72px]">
        <div className="bg-navy py-16 lg:py-20 px-5 sm:px-8 lg:px-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-blue-light text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                About Us
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white font-[var(--font-display)] tracking-tight">
                About Steel Tech
              </h1>
              <p className="mt-3 text-white/50 max-w-lg">
                Your trusted partner in commercial kitchen equipment
                manufacturing since 2014.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28 px-5 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-blue text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                Our Story
              </p>
              <h2 className="text-3xl font-bold text-navy font-[var(--font-display)] tracking-tight leading-tight">
                Crafting quality kitchen equipment in Mangalore
              </h2>
              <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Steel Tech was founded with a clear vision: to provide
                  commercial kitchens with high-quality, durable, and
                  affordable stainless steel equipment. Based in Adyar Kannur,
                  Mangalore, we have grown from a small fabrication workshop
                  into a trusted name in commercial kitchen solutions.
                </p>
                <p>
                  Our team of skilled craftsmen combines traditional metalworking
                  expertise with modern manufacturing techniques to produce
                  equipment that meets the demanding standards of professional
                  kitchens.
                </p>
                <p>
                  Today, we serve restaurants, hotels, catering businesses,
                  bakeries, and food service establishments across Mangalore
                  and beyond, delivering custom solutions that fit every
                  kitchen&rsquo;s unique requirements.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&h=500&fit=crop&q=80"
                  alt="Commercial kitchen"
                  className="w-full h-80 object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {[
                  { value: "10+", label: "Years Experience" },
                  { value: "500+", label: "Products Delivered" },
                  { value: "200+", label: "Happy Clients" },
                  { value: "20+", label: "Product Range" },
                ].map((stat) => (
                  <div key={stat.label} className="p-4 bg-bg-alt rounded-lg text-center">
                    <p className="text-2xl font-bold text-navy font-[var(--font-display)]">
                      {stat.value}
                    </p>
                    <p className="text-xs text-text-muted mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 px-5 sm:px-8 lg:px-10 bg-bg-alt">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-navy rounded-lg p-8 lg:p-10"
            >
              <Target className="w-6 h-6 text-blue-light mb-5" />
              <h3 className="text-xl font-bold text-white font-[var(--font-display)]">
                Our Mission
              </h3>
              <p className="mt-4 text-white/50 leading-relaxed text-sm">
                To be the most trusted manufacturer of commercial kitchen
                equipment in the region, delivering products that combine
                quality craftsmanship with competitive pricing. We aim to
                empower every kitchen with the right tools for success.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="bg-white border border-steel-light rounded-lg p-8 lg:p-10"
            >
              <Eye className="w-6 h-6 text-blue mb-5" />
              <h3 className="text-xl font-bold text-navy font-[var(--font-display)]">
                Our Vision
              </h3>
              <p className="mt-4 text-text-secondary leading-relaxed text-sm">
                To expand our reach as a leading commercial kitchen equipment
                brand in India, setting new standards in product quality,
                innovation, and customer satisfaction while maintaining our
                commitment to accessible pricing.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 lg:py-28 px-5 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-blue text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                Capabilities
              </p>
              <h2 className="text-3xl font-bold text-navy font-[var(--font-display)] tracking-tight leading-tight">
                Manufacturing
                <br />
                excellence
              </h2>
              <p className="mt-4 text-text-secondary leading-relaxed max-w-md">
                Our facility is equipped with everything needed to manufacture
                world-class kitchen equipment from start to finish.
              </p>
            </motion.div>

            <div className="space-y-0">
              {CAPABILITIES.map((cap, i) => (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="py-6 border-b border-steel-light last:border-0 first:pt-0"
                >
                  <div className="flex gap-5">
                    <span className="text-blue/30 text-sm font-bold font-[var(--font-display)] mt-0.5">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-navy">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
