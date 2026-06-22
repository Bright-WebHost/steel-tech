"use client";

import { motion } from "framer-motion";
import { Wrench, ShieldCheck, Zap } from "lucide-react";
import CTABanner from "@/components/CTABanner";
import StatsBar from "@/components/StatsBar";

const CAPABILITIES = [
  {
    title: "Custom Sizing & Fitting",
    description: "Every kitchen is different. We measure and build equipment to fit perfectly into your available space.",
    icon: Wrench,
  },
  {
    title: "Strong Welding",
    description: "We use high-quality argon welding to make sure your equipment doesn't break down, even during the busiest hours.",
    icon: Zap,
  },
  {
    title: "Food-Grade SS 304",
    description: "We use rust-free, non-magnetic SS 304 stainless steel for food-contact areas to keep things hygienic and safe.",
    icon: ShieldCheck,
  },
];

export default function AboutContent() {
  return (
    <>
      {/* 1. SIMPLE HERO HEADER */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-navy px-5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-bold text-white font-[var(--font-display)]"
          >
            Kitchen Equipment Makers in Mangalore
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-white/70 max-w-2xl mx-auto"
          >
            Since 2018, Steel Tech has been building strong, reliable stainless steel kitchen equipment for restaurants, bakeries, and caterers.
          </motion.p>
        </div>
      </section>

      {/* 2. OUR STORY */}
      <section className="py-16 lg:py-24 px-5 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-navy font-[var(--font-display)] mb-6">
              Built to Last.<br />Built in Mangalore.
            </h2>
            <div className="space-y-4 text-text-secondary">
              <p>
                Founded in 2018, Steel Tech started because businesses needed good quality kitchen equipment that wouldn&apos;t rust or break down quickly. 
              </p>
              <p>
                We build our equipment right here in Adyar Kannur, Mangalore. By using solid SS 304 food-grade stainless steel, we make sure our products can handle the daily hard work of a busy commercial kitchen.
              </p>
              <p>
                Today, we work with many kitchens, bakeries, and canteens to provide equipment that works hard every single day. We don&apos;t just sell machines; we help you set up a kitchen that makes your work easier.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-md border border-steel-light"
          >
            <img
              src="/about.png"
              alt="Commercial Kitchen Setup"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES */}
      <section className="py-16 lg:py-24 px-5 bg-bg-alt">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-navy font-[var(--font-display)]">
              How We Build It
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-xl p-8 shadow-sm border border-steel-light"
                >
                  <div className="w-12 h-12 bg-blue/10 rounded-lg flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-blue" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3 font-[var(--font-display)]">
                    {cap.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. STATS (Reusing StatsBar) */}
      <StatsBar />

      {/* 5. MISSION & VISION */}
      <section className="py-16 lg:py-24 px-5 bg-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-navy rounded-xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold text-white font-[var(--font-display)] mb-4">
              Our Goal
            </h3>
            <p className="text-white/80 leading-relaxed">
              To provide restaurants and food businesses with strong, reliable kitchen equipment at fair prices. We want to make sure every chef has a safe and efficient space to work in.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-bg-alt border border-steel-light rounded-xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold text-navy font-[var(--font-display)] mb-4">
              Our Focus
            </h3>
            <p className="text-text-secondary leading-relaxed">
              To be the most trusted kitchen equipment maker in Mangalore, known for our quality, honesty, and hard work. We stand by what we build.
            </p>
          </motion.div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
