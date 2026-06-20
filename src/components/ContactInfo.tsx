import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";
import { COMPANY, getWhatsAppLink } from "@/lib/data";

export default function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Contact Details */}
      <div>
        <h3 className="text-xl font-semibold text-navy mb-6">
          Get in Touch
        </h3>
        <div className="space-y-5">
          <a href={`tel:${COMPANY.phone}`} className="flex items-start gap-4 group">
            <Phone className="w-4 h-4 text-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-navy">Phone</p>
              <p className="text-sm text-text-muted mt-0.5">{COMPANY.phone}</p>
            </div>
          </a>

          <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-4 group">
            <Mail className="w-4 h-4 text-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-navy">Email</p>
              <p className="text-sm text-text-muted mt-0.5">{COMPANY.email}</p>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <MapPin className="w-4 h-4 text-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-navy">Address</p>
              <p className="text-sm text-text-muted mt-0.5 leading-relaxed">
                {COMPANY.fullAddress}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="w-4 h-4 text-blue mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-navy">Working Hours</p>
              <p className="text-sm text-text-muted mt-0.5">
                Mon - Sat: 9:00 AM - 7:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp CTA */}
      <div className="p-6 bg-navy rounded-lg">
        <h4 className="font-semibold text-white mb-2">Quick Response</h4>
        <p className="text-white/50 text-sm mb-4">
          Get instant quotes and answers via WhatsApp.
        </p>
        <a
          href={getWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-medium text-white hover:text-blue-light transition-colors"
        >
          Chat on WhatsApp
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </a>
      </div>
    </div>
  );
}
