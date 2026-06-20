"use client";

import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import ContactInfo from "@/components/ContactInfo";

export default function ContactContent() {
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
                Contact
              </p>
              <h1 className="text-3xl lg:text-4xl font-bold text-white font-[var(--font-display)] tracking-tight">
                Get in Touch
              </h1>
              <p className="mt-3 text-white/50 max-w-lg">
                Ready to equip your kitchen? Contact us for quotes,
                custom fabrication, or any inquiries.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
          </div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mt-16 rounded-lg overflow-hidden border border-steel-light h-[300px] bg-bg-alt flex items-center justify-center"
          >
            <div className="text-center">
              <p className="text-base font-semibold text-navy">
                Opp. Kannur English Medium School
              </p>
              <p className="text-sm text-text-muted mt-1">
                Adyar Kannur, Mangalore - 575007
              </p>
              <a
                href="https://maps.google.com/?q=Adyar+Kannur+Mangalore+575007"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 px-5 py-2 bg-navy text-white text-sm font-medium rounded hover:bg-navy-light transition-colors"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
