import type { Metadata } from "next";
import Brk from "@/components/Brk";
import Art from "@/components/Art";
import { Head, CTA } from "@/components/Parts";
import { projects } from "@/config/site";
export const metadata: Metadata = { title: "Work", description: "Concept projects and personal explorations from D/Studio.", alternates: { canonical: "/work" } };
export default function Work() {
  return (<><Head title="A closer look at what we create." text="These are self-initiated concept projects and personal explorations, not client work. They will be replaced with real projects as they are completed." />
    <section><div className="wrap"><div className="work" style={{ marginTop: 0 }}>{projects.map(p => <div className={`card ${p.k}`} key={p.t}><small>{p.tag}</small><Art k={p.k} /><div><h3>{p.t}</h3><p>{p.d}</p></div></div>)}</div></div></section>
    <Brk label="Contact" i={1} /><CTA title="Want to be our first real project?" /></>);
}
