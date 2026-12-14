import type { Metadata } from "next";
import Brk from "@/components/Brk";
import { Head, CTA } from "@/components/Parts";
export const metadata: Metadata = { title: "About", description: "D/Studio is an independent digital and creative studio in Mandvi, Kutch, Gujarat.", alternates: { canonical: "/about" } };
const pts = [["Thoughtful design", "Clear, considered visuals that suit your business."], ["Purposeful development", "Websites built to be fast, reliable and easy to use."], ["Practical digital solutions", "Setups that help customers find and contact you."]];
export default function About() {
  return (<><Head title="Behind D/Studio is a passion for building things that matter." text="An independent studio, built around the belief that every business deserves a thoughtful digital presence." />
    <section><div className="wrap prose">
      <p>Combining web development, modern design, and practical digital solutions, the goal is simple: help businesses communicate better, look more professional, and connect with their customers.</p>
      <p>Based in Mandvi, Kutch, Gujarat, D/Studio works with local businesses and clients across India.</p>
      <ul className="steps why" style={{ marginTop: "3rem" }}>{pts.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></div></section>
    <Brk label="Contact" i={2} /><CTA /></>);
}
