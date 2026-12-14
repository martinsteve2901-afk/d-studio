import { site, services } from "@/config/site";
export default function sitemap() {
  const p = ["", "/services", "/work", "/about", "/pricing", "/contact", ...services.map(s => `/services/${s.slug}`)];
  return p.map(x => ({ url: site.url + x, lastModified: new Date() }));
}
