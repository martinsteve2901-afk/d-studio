import Link from "next/link";
import { nav, site, services, waLink } from "@/config/site";
export default function Footer() {
  const wa = waLink();
  return (<footer><div className="wrap"><div className="fg">
    <div><b style={{ fontFamily: "var(--head)", fontSize: "1.3rem", color: "var(--ink)" }}>D/Studio</b><p>{site.descriptor}</p><p style={{ marginTop: ".6rem", maxWidth: "20rem" }}>Websites, branding and practical digital solutions for local businesses and growing brands.</p></div>
    <div><h3>Pages</h3><ul>{nav.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
    <div><h3>Services</h3><ul>{services.map(s => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul></div>
    <div><h3>Contact</h3><ul>
      {wa && <li><a href={wa}>Chat on WhatsApp</a></li>}
      {site.phone && <li><a href={`tel:${site.phone}`}>{site.phone}</a></li>}
      {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
      {site.instagram && <li><a href={site.instagram} rel="noopener">Instagram</a></li>}
      <li><Link href="/contact">Send an enquiry</Link></li><li>{site.location}</li></ul></div>
  </div><p className="copy">{site.tagline} © {new Date().getFullYear()} D/Studio</p></div></footer>);
}
