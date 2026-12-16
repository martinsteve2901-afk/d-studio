"use client";
import { useState } from "react";
import { validate, type Enquiry } from "@/lib/validation";
const services = ["Website Development", "E-commerce / Shopify", "Branding & Logo Design", "Social Media Creatives", "AI Promotional Video", "Local Business Digital Setup", "Website Maintenance", "Other"];
const budgets = ["Below ₹3,000", "₹3,000–₹5,000", "₹5,000–₹10,000", "₹10,000–₹20,000", "₹20,000+", "Not sure yet"];
function F({ id, label, err, full, children }: { id: string; label: string; err?: string; full?: boolean; children: React.ReactNode }) {
  return <div className={full ? "full" : undefined}><label htmlFor={id}>{label}</label>{children}{err && <div className="err" role="alert">{err}</div>}</div>;
}
export default function ContactForm({ initial = "" }: { initial?: string }) {
  const [st, setSt] = useState<"idle" | "loading" | "done" | "fail">("idle");
  const [errs, setErrs] = useState<Record<string, string>>({}); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget).entries()) as unknown as Enquiry;
    const v = validate(d); setErrs(v); if (Object.keys(v).length) return;
    setSt("loading"); setMsg("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) }); const j = await r.json();
      if (j.ok) { setSt("done"); (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", { method: "contact_form" }); } else { setSt("fail"); setMsg(j.error || "Please check the highlighted fields."); if (j.errors) setErrs(j.errors); }
    } catch { setSt("fail"); setMsg("Network error. Please try again or use WhatsApp."); }
  }
  if (st === "done") return <p role="status" style={{ marginTop: "2rem", fontFamily: "var(--head)", fontSize: "1.4rem" }}>Thanks, your enquiry has been sent. We’ll get back to you soon.</p>;
  return (<form onSubmit={submit} noValidate>
    <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
    <F id="name" label="Full name" err={errs.name}><input id="name" name="name" autoComplete="name" /></F>
    <F id="business" label="Business name (optional)"><input id="business" name="business" /></F>
    <F id="phone" label="Phone number" err={errs.phone}><input id="phone" name="phone" type="tel" autoComplete="tel" /></F>
    <F id="email" label="Email address" err={errs.email}><input id="email" name="email" type="email" autoComplete="email" /></F>
    <F id="location" label="Location (optional)"><input id="location" name="location" /></F>
    <F id="service" label="Service required" err={errs.service}><select id="service" name="service" defaultValue=""><option value="">Select a service</option>{services.map(s => <option key={s}>{s}</option>)}</select></F>
    <F id="budget" label="Approximate budget (optional)"><select id="budget" name="budget" defaultValue=""><option value="">Select a range</option>{budgets.map(s => <option key={s}>{s}</option>)}</select></F>
    <div />
    <F id="message" label="Project description" err={errs.message} full><textarea id="message" name="message" rows={5} defaultValue={initial} /></F>
    <div className="full"><button className="btn fill" type="submit" disabled={st === "loading"}>{st === "loading" ? "Sending…" : "Send enquiry"}</button>
      {st === "fail" && <p id="note" role="alert" style={{ color: "#FFC8B8" }}>{msg}</p>}</div></form>);
}
