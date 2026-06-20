import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Steel Tech for commercial kitchen equipment quotes, custom fabrication, and inquiries. Call +91 7022656578 or WhatsApp us.",
};

export default function ContactPage() {
  return <ContactContent />;
}
