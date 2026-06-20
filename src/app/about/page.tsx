import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Steel Tech — a leading manufacturer of commercial kitchen equipment and custom steel fabrications in Mangalore, Karnataka.",
};

export default function AboutPage() {
  return <AboutContent />;
}
