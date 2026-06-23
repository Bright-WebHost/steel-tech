import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Steel Tech | Commercial Kitchen Equipment Manufacturer, Mangalore",
    template: "%s | Steel Tech",
  },
  description:
    "Steel Tech manufactures premium commercial kitchen equipment and custom steel fabrications in Mangalore. Shawarma machines, display counters, cooking ranges, and more.",
  keywords: [
    "commercial kitchen equipment",
    "kitchen equipment manufacturer",
    "steel fabrication",
    "Mangalore",
    "shawarma machine",
    "display counter",
    "cooking range",
    "stainless steel kitchen",
  ],
  openGraph: {
    title: "Steel Tech | Commercial Kitchen Equipment Manufacturer",
    description:
      "Premium commercial kitchen equipment and custom steel fabrications in Mangalore.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} antialiased`}
    >
      <body className="flex flex-col font-[var(--font-sans)] overflow-x-hidden">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster position="top-center" richColors />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
