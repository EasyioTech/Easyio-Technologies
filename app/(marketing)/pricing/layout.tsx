import type { Metadata } from "next";
import { generateMetadata as generateSEOMetadata } from "@/lib/seo";

export const metadata: Metadata = generateSEOMetadata({
  title: "Software Development Pricing | Easyio Technologies",
  description: "Pricing and engagement models for custom software, ERP, web and mobile development from Easyio Technologies in Kashmir.",
  canonicalUrl: "https://easyio.tech/pricing",
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
