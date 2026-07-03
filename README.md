# SAI SURYA SDN BHD — Corporate Website

A premium, production-ready corporate website for **SAI SURYA SDN BHD**, an industrial scrap
recycling and waste management company based in Brunei Darussalam, founded by **Arul Anthony
Pillai**.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 3
- React Router 7
- Framer Motion (scroll reveals, micro-interactions, counters)
- React Helmet Async (per-page SEO + JSON-LD)
- Lucide React (icons)

## Pages

- `/` — Home
- `/about` — About (history, mission, vision, values, timeline)
- `/services` — Services
- `/founder` — Founder (Arul Anthony Pillai)
- `/gallery` — Gallery (filterable, lightbox)
- `/contact` — Contact (form, map, business details)
- `/privacy-policy`, `/terms`
- `*` — 404

## Getting Started

```bash
npm install
npm run dev       # start local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  components/   Reusable UI (Navbar, Footer, ServiceCard, Reveal, Counter, ...)
  pages/        Route-level pages
  layouts/      MainLayout (navbar + footer shell)
  seo/          Seo.tsx (Helmet wrapper) + schema.ts (JSON-LD builders)
  constants/    company.ts - single source of truth for all business data
public/
  images/       Site imagery (hero, gallery, owner portrait)
  robots.txt
  sitemap.xml
```

## Editing Business Content

Nearly all business copy - address, phone, services, stats, timeline, testimonials - lives in
`src/constants/company.ts`. Update it there and it propagates across every page and every
JSON-LD schema automatically.

## SEO

- Per-page title, meta description, canonical URL via `src/seo/Seo.tsx`
- Open Graph + Twitter Card tags on every page
- JSON-LD: Organization, LocalBusiness/RecyclingCenter, Person (founder), BreadcrumbList, FAQPage
- `public/robots.txt` and `public/sitemap.xml` included
- Update `SITE_URL` in `src/constants/company.ts` once your domain is live, and update the
  hard-coded URLs in `public/sitemap.xml` to match

## Deployment (Vercel)

1. Push this project to a GitHub repository.
2. In Vercel, "Add New Project" -> import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy - `vercel.json` is already included to handle client-side routing rewrites.
5. Once you have a domain, update `SITE_URL` in `src/constants/company.ts` and the URLs in
   `public/sitemap.xml`, then redeploy.

## Notes

- The contact form currently opens the visitor's email client with a pre-filled message (no
  backend required). To collect submissions directly, wire `handleSubmit` in
  `src/pages/Contact.tsx` to a form backend or serverless function.
- The Google Map embed uses a text-query embed URL. For a pinpoint-accurate map, replace
  `mapEmbed` in `src/constants/company.ts` with an embed URL generated from Google Maps using the
  exact business listing.
