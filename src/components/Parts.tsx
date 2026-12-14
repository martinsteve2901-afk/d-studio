import Link from "next/link";
import { prices, faqs, site, waLink, services } from "@/config/site";
export function PriceList({ idx }: { idx?: number[] }) {
  const list = idx ? idx.map(i => prices[i]) : prices;
  return (<div>{list.map(([s, p]) => <div className="row" key={s}><span>{s}</span><span><b>{p}</b><Link href={`/contact?q=${encodeURIComponent(s)}`}>Enquire</Link></span></div>)}
    <p className="fine">Prices are indicative and subject to project scope. Domain, hosting, paid themes, third-party services, and other external costs may be charged separately. Final pricing will be confirmed after discussion.</p></div>);
}
export function Pricing() {
  return <section className="price"><div className="wrap pg"><div><h2>Good work, with clear starting prices.</h2><p className="sub">Every business is different. These are indicative starting prices, and the final quote depends on your requirements and scope.</p><div className="btnrow"><Link className="btn fill" href="/contact">Discuss your project</Link></div></div><PriceList /></div></section>;
}
export function FAQ() {
  return <section><div className="wrap"><div className="faq"><h2>Questions, answered.</h2><div>{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></div></section>;
}
export function Wa({ msg, label = "Chat on WhatsApp", fill = false }: { msg?: string; label?: string; fill?: boolean }) {
  const l = waLink(msg); return l ? <a className={`btn${fill ? " fill" : ""}`} href={l} target="_blank" rel="noopener">{label}</a> : null;
}
export function CTA({ title = "Have something in mind? Let’s make it happen." }: { title?: string }) {
  return <section className="contact" style={{ paddingTop: 0 }}><div className="wrap"><div className="box"><h2 style={{ maxWidth: "18ch" }}>{title}</h2>
    <p className="s">Tell us a little about your business and what you’re looking to build. We’ll discuss the right approach for your project.</p>
    <div className="btnrow"><Link className="btn fill" href="/contact" style={{ background: "var(--butter)", borderColor: "var(--butter)", color: "#3A2F3F", boxShadow: "none" }}>Start a conversation</Link>
      <Wa /> {site.phone && <a className="btn" href={`tel:${site.phone}`}>Call</a>} {site.email && <a className="btn" href={`mailto:${site.email}`}>Email</a>}</div></div></div></section>;
}
export function Head({ title, text, back }: { title: string; text: string; back?: [string, string] }) {
  return <section className="ph"><div className="wrap">{back && <Link className="back" href={back[1]}>← {back[0]}</Link>}<h1>{title}</h1><p className="lead">{text}</p></div></section>;
}
export const svcLinks = services;
