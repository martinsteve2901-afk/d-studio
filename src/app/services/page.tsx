import type { Metadata } from "next";
import Link from "next/link";
import Brk from "@/components/Brk";
import { Head, CTA } from "@/components/Parts";
import { services } from "@/config/site";
export const metadata: Metadata = { title: "Services", description: "Website development, branding, AI-assisted video and local business digital solutions from D/Studio, Mandvi, Kutch.", alternates: { canonical: "/services" } };
export default function Services() {
  return (<><Head title="Everything your business needs to move forward." text="Four areas of work, each shaped around your business, customers and budget." />
    <section><div className="wrap"><div className="three" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", marginTop: 0 }}>
      {services.map(s => <article className="svc" key={s.slug}><h3>{s.title}</h3><p>{s.short}</p><Link className="more" href={`/services/${s.slug}`}>Explore service</Link></article>)}</div></div></section>
    <Brk label="Contact" i={1} /><CTA /></>);
}
