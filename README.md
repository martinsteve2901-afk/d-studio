# D/Studio (Next.js 14, App Router, TypeScript)
Setup: `npm install` → copy `.env.example` to `.env.local` and fill it in → `npm run dev` → `npm run build`.
Deploy: push to GitHub, import in Vercel, add the same env vars. Domain defaults to dhavanstudio.in via NEXT_PUBLIC_SITE_URL.
Contact form: needs RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL. Without them the form shows an error; it never fakes success.
WhatsApp, phone, email and Instagram buttons appear only when their env vars are set. All copy, prices, FAQs and projects live in `src/config/site.ts`.
