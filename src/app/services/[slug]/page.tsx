import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Brk from "@/components/Brk";
import { Head, PriceList, Wa, CTA } from "@/components/Parts";
import { services } from "@/config/site";
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const s = services.find(x => x.slug === params.slug);
  return s ? { title: `${s.title} in Mandvi, Kutch`, description: `${s.short} From D/Studio in Mandvi, Kutch, Gujarat.`, alternates: { canonical: `/services/${s.slug}` } } : {};
}
export default function Service({ params }: { params: { slug: string } }) {
  const s = services.find(x => x.slug === params.slug); if (!s) notFound();
  return (<><Head title={s.title} text={s.intro} back={["All services", "/services"]} />
    <section><div className="wrap"><h2>What’s included</h2><div className="tags">{s.items.map(x => <span key={x}>{x}</span>)}</div>
      <p className="sub">Best for: {s.fit}</p>
      <div className="btnrow"><Link className="btn fill" href={`/contact?q=${encodeURIComponent(s.title)}`}>Enquire about this</Link><Wa msg={`Hi D/Studio, I’d like to know more about ${s.title}.`} /></div></div></section>
    <Brk label="Pricing" i={2} />
    <section className="price"><div className="wrap pg"><div><h2>Starting prices</h2><p className="sub">Indicative starting points. Your quote depends on scope.</p></div><PriceList idx={s.prices} /></div></section>
    <Brk label="Contact" i={3} /><CTA /></>);
}
