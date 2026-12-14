export type Enquiry = { name: string; business?: string; phone: string; email: string; location?: string; service: string; budget?: string; message: string; website?: string };
export function validate(d: Partial<Enquiry>) {
  const e: Record<string, string> = {};
  if (!d.name || d.name.trim().length < 2) e.name = "Enter your full name.";
  if (!d.phone || !/^[+\d][\d\s-]{7,15}$/.test(d.phone.trim())) e.phone = "Enter a valid phone number.";
  if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = "Enter a valid email address.";
  if (!d.service) e.service = "Choose a service.";
  if (!d.message || d.message.trim().length < 10) e.message = "Describe your project in at least 10 characters.";
  return e;
}
