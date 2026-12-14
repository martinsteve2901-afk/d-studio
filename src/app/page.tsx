import Link from "next/link";
import StampBoard from "@/components/StampBoard";
import Brk from "@/components/Brk";
import Art from "@/components/Art";
import { Pricing, FAQ, CTA } from "@/components/Parts";
import { projects, services } from "@/config/site";
const cats = [
  { t: "Digital development", d: "Modern, responsive, functional digital experiences designed around your business.", s: services[0] },
  { t: "Creative and branding", d: "Visual identities and creative assets that make your business more recognizable.", s: services[1] },
  { t: "Business digital growth", d: "Practical solutions that make local businesses easier to discover and contact.", s: services[3] },
];
const industries = ["Retail and local shops", "Restaurants and cafes", "Hotels and hospitality", "Fashion and clothing", "Jewellery", "Healthcare and clinics", "Construction and real estate", "Education and coaching", "Travel and tourism", "Startups and professionals"];
const why = [["Direct communication", "Work directly with the person handling your project."], ["Designed around your business", "Solutions are shaped around your goals, customers and requirements."], ["Design meets functionality", "Beautiful visuals combined with practical and reliable functionality."], ["Support beyond launch", "Assistance with updates, improvements and ongoing digital needs."]];
const steps = [["Let’s talk", "Understand your business, requirements, goals and expectations."], ["Plan and create", "Define the direction, structure, design and project scope."], ["Build and refine", "Develop, review and improve the solution with your feedback."], ["Launch and support", "Launch the project and provide agreed post-launch assistance."]];
export default function Home() {
  return (<>
    <div className="hero"><div className="wrap"><div>
      <p className="loc in" style={{ marginTop: 0, marginBottom: "1rem" }}>Digital solutions for modern businesses</p>
      <h1 className="in">Your business has a story. Let’s take it further.</h1>
      <p className="lead in">We help local businesses and growing brands build their digital presence through thoughtfully designed websites, creative content, and smart digital solutions.</p>
      <div className="cta in"><Link className="btn fill" href="/contact">Let’s discuss your project</Link><Link className="btn" href="/services">Explore services</Link></div>
      <p className="loc">Based in Gujarat, India. Working with businesses everywhere.</p></div><StampBoard /></div></div>

    <Brk label="Services" i={0} />
    <section id="services"><div className="wrap">
      <h2>Good ideas deserve more than just an online presence.</h2>
      <p className="sub">Every business has something worth sharing. We bring together design, development and creativity so you can present yourself better, connect with people, and grow with confidence.</p>
      <div className="three">{cats.map(c => <article className="svc" key={c.t}><h3>{c.t}</h3><p>{c.d}</p><ul>{c.s.items.map(x => <li key={x}>{x}</li>)}</ul><Link className="more" href={`/services/${c.s.slug}`}>Explore service</Link></article>)}</div></div></section>

    <Brk label="Who we work with" i={1} />
    <section style={{ paddingTop: 0 }}><div className="wrap"><h2>Built for businesses with something to offer.</h2><div className="tags">{industries.map(x => <span key={x}>{x}</span>)}</div></div></section>

    <Brk label="Selected work" i={2} />
    <section style={{ paddingTop: 0 }}><div className="wrap"><h2>A closer look at what we create.</h2>
      <p className="sub">These are self-initiated concept projects and personal explorations, not client work. They will be replaced with real projects as they are completed.</p>
      <div className="work">{projects.map(p => <div className={`card ${p.k}`} key={p.t}><small>{p.tag}</small><Art k={p.k} /><h3>{p.t}</h3></div>)}</div>
      <div className="btnrow"><Link className="btn fill" href="/work">View all projects</Link></div></div></section>

    <Brk label="Why D/Studio" i={3} />
    <section style={{ paddingTop: 0 }}><div className="wrap"><h2>Small studio. Personal attention. Thoughtful work.</h2>
      <ul className="steps why">{why.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul></div></section>

    <Brk label="How we work" i={0} />
    <section style={{ paddingTop: 0 }}><div className="wrap"><h2>Simple process. Clear communication.</h2>
      <ol className="steps">{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></div></section>

    <Brk label="Pricing" i={1} /><Pricing />

    <Brk label="About" i={2} />
    <section style={{ paddingTop: 0 }}><div className="wrap prose"><h2>Behind D/Studio is a passion for building things that matter.</h2>
      <p>D/Studio is an independent digital and creative studio built around the belief that every business deserves a thoughtful digital presence. Based in Mandvi, Kutch, Gujarat, it works with local businesses and clients across India.</p>
      <div className="btnrow"><Link className="btn" href="/about">More about the studio</Link></div></div></section>

    <Brk label="FAQ" i={3} /><FAQ />
    <Brk label="Contact" i={0} /><CTA />
  </>);
}
