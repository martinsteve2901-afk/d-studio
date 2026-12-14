import type { Metadata } from "next";
import Brk from "@/components/Brk";
import { Head, Pricing, FAQ, CTA } from "@/components/Parts";
export const metadata: Metadata = { title: "Pricing", description: "Indicative starting prices for websites, branding, video and local business setup from D/Studio.", alternates: { canonical: "/pricing" } };
export default function PricingPage() {
  return (<><Head title="Clear starting prices, honest scope." text="Final quotes are confirmed after we talk about what you need." /><Pricing /><Brk label="FAQ" i={3} /><FAQ /><Brk label="Contact" i={0} /><CTA /></>);
}
