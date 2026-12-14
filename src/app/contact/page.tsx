import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Head, Wa } from "@/components/Parts";
import { site } from "@/config/site";
export const metadata: Metadata = { title: "Contact", description: "Send a project enquiry to D/Studio, Mandvi, Kutch, Gujarat.", alternates: { canonical: "/contact" } };
export default function Contact({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").slice(0, 120);
  return (<><Head title="Tell us about your project." text="Share a few details and we’ll reply with the right approach." />
    <section className="contact" style={{ paddingTop: "2rem" }}><div className="wrap"><div className="box">
      <ContactForm initial={q ? `I’d like a quote for: ${q}` : ""} />
      <div className="btnrow"><Wa msg="Hi D/Studio, I’d like to discuss a project." />{site.phone && <a className="btn" href={`tel:${site.phone}`}>Call</a>}{site.email && <a className="btn" href={`mailto:${site.email}`}>Email</a>}</div>
      <p className="s" style={{ marginTop: "1.5rem" }}>{site.location}</p></div></div></section></>);
}
