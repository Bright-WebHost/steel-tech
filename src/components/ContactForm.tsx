"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => {
      setStatus("sent");
      toast.success("Message sent successfully! We will get back to you soon.");
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass =
    "w-full px-4 py-3 bg-white border border-steel-light rounded text-sm text-text focus:outline-none focus:border-blue focus:ring-4 focus:ring-blue/10 transition-all duration-300 placeholder:text-text-muted";

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-xl font-semibold text-navy mb-6">
        Send us a Message
      </h3>

      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-text-secondary mb-1.5">
              Full Name *
            </label>
            <input
              type="text"
              id="contact-name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="block text-sm font-medium text-text-secondary mb-1.5">
              Phone Number *
            </label>
            <input
              type="tel"
              id="contact-phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-text-secondary mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            id="contact-email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-text-secondary mb-1.5">
            Subject
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">Select a subject</option>
            <option value="quote">Request a Quote</option>
            <option value="custom">Custom Fabrication</option>
            <option value="service">Service & Maintenance</option>
            <option value="general">General Inquiry</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-text-secondary mb-1.5">
            Message *
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} resize-none`}
            placeholder="Tell us about your requirements..."
          />
        </div>

        <button
          type="submit"
          disabled={status !== "idle"}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-navy hover:bg-navy-light disabled:opacity-60 text-white text-sm font-semibold rounded transition-colors"
        >
          {status === "idle" && (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
          {status === "sending" && (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending...
            </>
          )}
          {status === "sent" && (
            <>
              <CheckCircle className="w-4 h-4" />
              Message Sent!
            </>
          )}
        </button>
      </div>
    </form>
  );
}
