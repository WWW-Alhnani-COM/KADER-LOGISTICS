# NAWQIL LOGISTICS

<p align="center">
  <img src="public/sequence/nawqil-logistics.jpeg" alt="NAWQIL LOGISTICS" width="100%" />
</p>

Corporate website for NAWQIL LOGISTICS, a logistics and shipping business serving individuals and companies.

## Project status

The repository is being initialized. The first implementation milestone establishes the Next.js application foundation and shared design system.

## Approved scope

- Corporate pages: Home, About, Services, service details, Individuals, Business, Tracking, Quote, FAQ, Contact, and Privacy.
- Arabic-first experience with RTL layout and English LTR support.
- Responsive, accessible interfaces with deliberate motion and reduced-motion support.
- SEO metadata and technical SEO foundations.
- Quote request flow prepared for a future verified email provider.
- Tracking interface only until a real tracking provider is configured.

## Explicitly out of scope

- Admin dashboard or customer accounts.
- Online payments or direct bookings.
- Shipment management or ERP functionality.
- Fabricated tracking results, company statistics, founding dates, partners, contact details, or service guarantees.

## Technology

- Next.js App Router
- React and TypeScript (strict mode)
- Tailwind CSS
- Framer Motion

## Brand foundation

| Token | Value |
| --- | --- |
| Primary Navy | `#10243A` |
| Secondary Navy | `#183B5B` |
| Corporate Yellow | `#F5B82E` |
| White | `#FFFFFF` |
| Light Background | `#F5F7FA` |
| Text Dark | `#172333` |

Typography: IBM Plex Sans Arabic for Arabic content and Inter for English content. Both font families are bundled locally to avoid third-party font requests at runtime.

## Local development

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run typecheck
npm run build
```

The project uses Node.js 20 or newer. CI runs the same lint, type-check, and production-build checks on pull requests and pushes to the main branch.

## Data integrity

Public-facing content must use verified business information only. Do not invent addresses, phone numbers, email addresses, company history, customer testimonials, partner logos, or operational metrics.


## Website routes

The current corporate-pages milestone includes Arabic routes for the home page, company information, service directory and six service details, individuals, business, tracking placeholder, quote request preview, FAQ, contact, and privacy.

The quote request form is client-side preview only. It does not transmit or persist entered data. Tracking remains disconnected until a verified provider is configured.

## Live website

[https://nawqil-logistics.onrender.com](https://nawqil-logistics.onrender.com)

## Public site URL configuration

Set `NEXT_PUBLIC_SITE_URL` to the verified production origin before deployment. The sitemap is intentionally empty until this value is configured, and robots will only advertise a sitemap URL when the origin is known.
