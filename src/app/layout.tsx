import type { Metadata } from "next";
import { Gabarito, Figtree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/config/site";
const head = Gabarito({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--f-head" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-body" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "D/Studio — Digital & Creative Studio, Mandvi Kutch", template: "%s | D/Studio" },
  description: "Websites, branding and digital solutions for local businesses and growing brands, from Mandvi, Kutch, Gujarat.",
  openGraph: { title: "D/Studio", description: site.tagline, type: "website", locale: "en_IN", siteName: "D/Studio" },
  alternates: { canonical: "/" },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" } as const;
const ld = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "D/Studio", description: site.tagline, url: site.url, areaServed: "India", address: { "@type": "PostalAddress", addressLocality: "Mandvi", addressRegion: "Gujarat", addressCountry: "IN" } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${head.variable} ${body.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <Navbar /><main id="top">{children}</main><Footer /></body></html>);
}
