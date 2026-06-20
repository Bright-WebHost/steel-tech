"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { COMPANY } from "@/lib/data";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: COMPANY.stats.yearsExperience, suffix: "+", label: "Years of Experience" },
  { value: COMPANY.stats.productsDelivered, suffix: "+", label: "Products Delivered" },
  { value: COMPANY.stats.happyClients, suffix: "+", label: "Satisfied Clients" },
  { value: COMPANY.stats.productRange, suffix: "+", label: "Product Types" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const duration = 1800;
    const steps = 50;
    const stepValue = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="py-16 lg:py-20 px-6 bg-navy">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-white font-[var(--font-display)]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-white/50 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
