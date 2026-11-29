# HomeTutor — Home Tuition Platform

A Next.js + TypeScript + Tailwind + Prisma + PostgreSQL starter for a Ghaziabad home-tuition service.

## Architecture
- Next.js App Router: responsive public pages, SEO metadata, sitemap and robots.
- Route handlers: validated parent enquiries and tutor registrations.
- PostgreSQL + Prisma: persistent records; no localStorage dependency.
- Admin: password-hashed credentials, HTTP-only signed session cookie, dashboard and protected status/delete APIs.
- WhatsApp: configurable click-to-chat number through environment variables.

## Requirements
Node.js 20.9+ and PostgreSQL 15+.

## Run locally
1. Copy `.env.example` to `.env` and set a PostgreSQL `DATABASE_URL`.
2. Set a long random `AUTH_SECRET`, and replace the admin email/password.
3. Install dependencies: `npm install`
4. Generate Prisma client and create tables: `npx prisma generate && npx prisma db push`
5. Create admin account: `npm run db:seed`
6. Start: `npm run dev`
7. Open `http://localhost:3000`; admin at `/admin/login`.

## Configure business details
Set `NEXT_PUBLIC_BUSINESS_NAME`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (country code + number, digits only), `NEXT_PUBLIC_PHONE_NUMBER`, `NEXT_PUBLIC_BUSINESS_EMAIL`, and `NEXT_PUBLIC_SITE_URL`.

## Deploy
- Create a managed PostgreSQL database (e.g. Neon or Supabase).
- Push this repository to GitHub and import it into Vercel.
- Add all environment variables in Vercel, using the production database URL and a unique AUTH_SECRET.
- Set build command to `npx prisma generate && next build`; run `npx prisma db push` as a deployment step/migration workflow, then `npm run db:seed` once to create the first admin.
- Add your custom domain in Vercel and configure the DNS records shown there.
- Use HTTPS, take a database backup, and keep admin credentials private.

## Google discovery checklist
1. Replace all placeholder business/contact information and publish accurate service-area details.
2. Add a verified Google Business Profile if eligible; do not use a virtual office or false address.
3. Verify the domain in Google Search Console and submit `/sitemap.xml`.
4. Add real tutor profiles only with their consent and verified qualifications.
5. Add LocalBusiness/EducationalOrganization structured data only after the legal business name, contact details and service details are accurate.
6. Add unique, useful area pages for locations you genuinely serve. Avoid thin doorway pages or keyword stuffing.

## Production hardening still required before public launch
- Add rate limiting, CAPTCHA/anti-spam, request logging and alerting.
- Add admin list filters, pagination, tutor management, record editing and audit history.
- Add CSRF/origin protections and stricter session rotation; consider a mature auth provider.
- Add consent wording, retention/deletion policy, backups, monitoring and security review.
- Replace placeholder legal pages and verify all business claims.
- Add automated tests and perform end-to-end testing on mobile and desktop.

This scaffold implements the core parent/tutor submissions, database persistence, admin login, enquiry overview, WhatsApp contact, and basic SEO. It is a development foundation, not a security-audited production launch.
