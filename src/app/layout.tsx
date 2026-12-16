import type { Metadata } from "next";
import { Gabarito, Figtree } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrackClicks from "@/components/TrackClicks";
import { site } from "@/config/site";
const head = Gabarito({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--f-head" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-body" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "D/Studio — Digital & Creative Studio, Mandvi Kutch", template: "%s | D/Studio" },
  description: "Websites, branding and digital solutions for local businesses and growing brands, from Mandvi, Kutch, Gujarat.",
  openGraph: { title: "D/Studio", description: site.tagline, type: "website", locale: "en_IN", siteName: "D/Studio" },
  twitter: { card: "summary_large_image", title: "D/Studio", description: site.tagline },
  alternates: { canonical: "/" },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" } as const;
const GA = process.env.NEXT_PUBLIC_GA_ID;
const ld = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "D/Studio", description: site.tagline, url: site.url, areaServed: "India", ...(site.phone ? { telephone: site.phone } : {}), address: { "@type": "PostalAddress", addressLocality: "Mandvi", addressRegion: "Gujarat", addressCountry: "IN" } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${head.variable} ${body.variable}`}><body>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    {GA && (<><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" />
      <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`}</Script></>)}
    <Navbar /><main id="top">{children}</main><Footer /><TrackClicks /><Analytics /></body></html>);
}