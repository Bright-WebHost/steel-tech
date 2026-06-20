"use client";

import { useSmoothText } from "@/hooks/useSmoothText";
import { COMPANY } from "@/lib/data";

export default function ContactSection() {
  useSmoothText();

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6">

        {/* HEADER */}
        <div className="mb-16 lg:mb-24 text-center">
          <p className="text-xs lg:text-sm uppercase tracking-[0.35em] text-text-secondary mb-4">
            Contact Us
          </p>
          <h2 className="text-4xl lg:text-6xl xl:text-7xl font-bold leading-tight font-[var(--font-display)]">
            <span className="text-navy">Get in </span>
            <span className="text-blue">Touch</span>
          </h2>
          <div className="mt-6 mx-auto w-24 h-1 bg-gradient-to-r from-blue via-navy to-blue" />
        </div>

        {/* CONTACT INFO */}
        <div className="grid gap-12 text-center md:grid-cols-3">

          {/* PHONE */}
          <div className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy/5">
              <svg
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-navy"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2
                  19.8 19.8 0 0 1-8.6-3.1
                  19.5 19.5 0 0 1-6-6
                  19.8 19.8 0 0 1-3.1-8.6
                  A2 2 0 0 1 4.1 2h3
                  a2 2 0 0 1 2 1.7
                  12.8 12.8 0 0 0 .7 2.8
                  a2 2 0 0 1-.5 2.1L8.1 9.9
                  a16 16 0 0 0 6 6l1.3-1.3
                  a2 2 0 0 1 2.1-.5
                  12.8 12.8 0 0 0 2.8.7
                  a2 2 0 0 1 1.7 2z"
                />
              </svg>
            </div>

            <p className="text-sm uppercase tracking-widest text-text-secondary">
              Phone
            </p>

            <p className="text-lg font-semibold text-navy">
              {COMPANY.phone}
            </p>

            <p className="text-sm text-text-secondary">
              Sales & Technical Queries
            </p>
          </div>

          {/* WHATSAPP */}
          <div className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy/5">
              <svg
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-navy"
              >
                <path d="M21 11.5a8.4 8.4 0 0 1-1.1 4.2 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-4.2-1.1L2 22l2.7-6.1A8.4 8.4 0 0 1 3.6 11.5a8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 4.2-1.1h.5a8.5 8.5 0 0 1 8 8v.5z" />
              </svg>
            </div>

            <p className="text-sm uppercase tracking-widest text-text-secondary">
              WhatsApp
            </p>

            <a
              href={COMPANY.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-navy hover:text-blue transition block"
            >
              Chat with us →
            </a>

            <p className="text-sm text-text-secondary">
              Instant response on quotes
            </p>
          </div>

          {/* LOCATION */}
          <div className="space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-navy/5">
              <svg
                width="28"
                height="28"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="text-navy"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13
                  a9 9 0 1 1 18 0z"
                />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>

            <p className="text-sm uppercase tracking-widest text-text-secondary">
              Location
            </p>

            <p className="text-lg font-semibold text-navy">
              {COMPANY.address.city}, {COMPANY.address.state}
            </p>

            <p className="text-sm text-text-secondary">
              {COMPANY.address.line1},<br />
              {COMPANY.address.line2} - {COMPANY.address.pincode}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
