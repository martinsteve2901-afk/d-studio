import { NextResponse } from "next/server";
import { Resend } from "resend";
import { validate, Enquiry } from "@/lib/validation";
const hits = new Map<string, { n: number; t: number }>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local", now = Date.now(), h = hits.get(ip);
  if (h && now - h.t < 600000) { if (h.n >= 5) return NextResponse.json({ ok: false, error: "Too many enquiries. Please try again in a few minutes." }, { status: 429 }); h.n++; } else hits.set(ip, { n: 1, t: now });
  const d = (await req.json().catch(() => ({}))) as Partial<Enquiry>;
  if (d.website) return NextResponse.json({ ok: true }); // honeypot: real visitors never fill this hidden field
  const errors = validate(d);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 });
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL)
    return NextResponse.json({ ok: false, error: "Email delivery isn’t configured yet. Set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL." }, { status: 503 });
  const esc = (s = "") => s.slice(0, 3000).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c] as string));
  const { error } = await new Resend(RESEND_API_KEY).emails.send({
    from: CONTACT_FROM_EMAIL, to: CONTACT_TO_EMAIL, replyTo: d.email, subject: `New enquiry: ${esc(d.service)} from ${esc(d.name)}`,
    html: Object.entries({ Name: d.name, Business: d.business, Phone: d.phone, Email: d.email, Location: d.location, Service: d.service, Budget: d.budget, Message: d.message }).map(([k, v]) => `<p><b>${k}:</b> ${esc(v)}</p>`).join(""),
  });
  if (error) return NextResponse.json({ ok: false, error: "Delivery failed. Please try again or use WhatsApp." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
