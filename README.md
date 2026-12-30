# BookLocal RO

Practical, easy-to-deploy booking platform for Romanian small businesses and service providers.

## The Opportunity in Romania

Romanian SMEs (salons, clinics, tradespeople, restaurants, consultants) still rely heavily on phone calls, WhatsApp, and paper calendars. Demand for convenient online booking is high (customers expect it), but supply of simple, affordable, localized tools is low. Existing platforms are either too expensive, too complex, or not tailored for local Romanian businesses.

**Geographical focus:** Bucharest, Cluj-Napoca, Timișoara, Iași, and secondary cities where SMEs are growing but digital adoption lags.

**Demand > Supply:** Labor shortages in services mean providers are busy. Reducing no-shows and admin time via online booking directly increases profit.

## Features (MVP)

- Landing page explaining the value
- Public booking page per business (demo data)
- Simple calendar slot selection
- Booking form (name, phone, service)
- Admin-style list of bookings (mock)
- Clean, mobile-first UI with Tailwind
- Ready for Supabase / Vercel deploy

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

1. Push to GitHub (done)
2. Connect to Vercel
3. Add env vars if connecting Supabase later
4. Domain: booklocal.ro or similar

## Profit Model

- Freemium: free basic booking page
- Paid: 99-199 RON/month for SMS reminders, multi-staff, custom domain, analytics
- Commission option on payments later
- Target: 200 paying SMEs → ~20-40k RON/month recurring

## Action Plan to Start (Practical)

1. **Week 1:** Validate with 5 local businesses (hairdresser, dentist, plumber, gym, restaurant). Show the demo, ask pain points.
2. **Week 2:** Onboard 10 free users via Facebook groups ("Afaceri locale Cluj", WhatsApp business groups). Collect real feedback.
3. **Week 3:** Add real backend (Supabase for bookings + auth). Add SMS via Twilio or local provider.
4. **Week 4:** Launch paid plan. Run small Facebook/Instagram ads targeted at business owners in Bucharest + Cluj.
5. **Ongoing:** Partner with accountants or chambers of commerce. Referral program (1 month free).

Keep it simple. Solve the real problem of "I miss calls and lose customers". Don't overbuild.

## Tech Stack

- Next.js 14 App Router
- Tailwind CSS
- TypeScript
- Ready for Supabase

Enterprise-grade clean architecture, KISS.
