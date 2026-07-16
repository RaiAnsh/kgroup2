# K Group & Co Ltd — Website

Next.js (App Router) + TypeScript + Tailwind CSS v4 marketing site for K Group & Co Ltd, a
Canadian general renovation company.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content that still needs to come from the client

The site ships with clearly flagged placeholders wherever real information wasn't supplied.
Before launch:

- **`src/data/siteConfig.ts`** — confirm real phone number, email, service-area cities, domain,
  Instagram handle, and whether "Fully Insured" (from the business card) should be published
  along with any licence/coverage details.
- **`src/data/projects.ts`** — 10 real portfolio entries now use the client's actual photos/videos
  (from `/instagram`). Locations default to "Ontario" since exact cities weren't provided, and
  completion dates and goals/challenges/solutions are omitted where not confirmed — fill these in
  as real details become available. `Commercial` and `Basements` still have no real photography;
  send more if you want those categories represented.
- **`src/data/videos.ts`** — 4 real vertical clips wired in (kitchen, residential bathroom, hotel
  bathroom, hotel room), transcoded for web with poster frames in `public/videos/`.
- **`public/hero-bathroom.mp4` / `public/hero-poster.jpg`** — still the supplied stock hero clip
  (not one of the client's own projects) — swap in real footage if preferred.
- **Logo** — `logo.png`'s white background was removed programmatically (`public/logo-transparent.png`,
  `public/logo-white.png`, and cropped monogram-only versions `logo-mark-*.png` used in the nav/
  hero/favicon). Results are clean, but a real vector/SVG from the client would be more reliable
  long-term.
- **Quote/contact forms** — currently client-side only (validation + success state, no email
  delivery). Wire to a real destination (e.g. Resend, Formspree, or a serverless route) once the
  client confirms where submissions should go.
- **`src/app/privacy-policy/page.tsx`** / **`src/app/terms/page.tsx`** — placeholder legal copy,
  not reviewed by counsel.

## Structure

- `src/app/` — routes (see `src/app/sitemap.ts` for the full list)
- `src/components/` — `ui/` primitives, `layout/` (nav, footer, page hero), `home/` (homepage
  sections), `portfolio/`, `forms/`
- `src/data/` — typed content (services, projects, testimonials, videos, site config)
- `src/lib/seo.ts` — shared metadata + JSON-LD helper
