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
- **`src/data/projects.ts`** — real portfolio entries use the client's actual photos/videos.
  Location is kept at "Canada" (not a specific city/province) per the client's preference not to
  be tied to one place, and completion dates and goals/challenges/solutions are omitted where not
  confirmed — fill these in as real details become available. `Commercial` and `Basements` are
  thin on real photography beyond the Clover Bar & Lounge project; send more if you want those
  categories better represented.
- **`src/data/videos.ts`** — real vertical clips wired in, transcoded for web with poster frames.
- **`public/hero-bathroom.mp4` / `public/hero-poster.jpg`** — still the supplied stock hero clip
  (not one of the client's own projects) — swap in real footage if preferred.
- **Logo** — `logo.png`'s white background was removed programmatically (`public/logo-transparent.png`,
  `public/logo-white.png`, and cropped monogram-only versions `logo-mark-*.png` used in the nav/
  hero/favicon). Results are clean, but a real vector/SVG from the client would be more reliable
  long-term.
- **`src/app/privacy-policy/page.tsx`** / **`src/app/terms/page.tsx`** — placeholder legal copy,
  not reviewed by counsel.

## Forms

Both the contact and quote forms submit to Formspree (`src/components/forms/ContactForm.tsx`,
`QuoteForm.tsx`), sharing one endpoint (form ID `mykrezww`, hardcoded as `FORMSPREE_FORM_ID` in
each file). Each sets a distinct `_subject` so submissions are easy to tell apart in the inbox. The
quote form's optional photo upload sends real file attachments through to Formspree.

## Media hosting (Cloudinary)

Photos and videos are served from Cloudinary instead of being committed to the repo, so the git
history stays small. This is wired but not yet activated — it falls back to serving straight from
`/public` until it's configured, so local dev works either way.

To activate it:

1. Create a free Cloudinary account and grab the Cloud Name, API Key, and API Secret from the
   dashboard.
2. Fill them into `.env.local` (see `.env.example` for the exact keys).
3. Run `npm run cloudinary:upload` — uploads every file in `public/portfolio/`, `public/videos/`,
   and the root-level logo/hero files to Cloudinary, preserving the same relative path as the
   Cloudinary `public_id`. That's what lets `src/lib/cloudinaryLoader.ts` (images, via a custom
   `next/image` loader) and `src/lib/media.ts` (native `<video>` src/poster) build the right
   delivery URL with no per-file mapping needed.
4. Add `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` to the Vercel project's environment variables (the API
   key/secret are only needed locally to run the upload script — never used at runtime, never
   needed on Vercel).
5. Once confirmed working, the files under `public/portfolio/`, `public/videos/`, and the
   root-level logo/hero files are safe to delete.

Adding new media later: drop the new file in the relevant `public/` folder, reference it as usual
in `src/data/*.ts`, run `npm run cloudinary:upload` again (it's idempotent — only re-uploads what's
there), then delete it from `public/` once it's live.

## Structure

- `src/app/` — routes (see `src/app/sitemap.ts` for the full list)
- `src/components/` — `ui/` primitives, `layout/` (nav, footer, page hero), `home/` (homepage
  sections), `portfolio/`, `forms/`
- `src/data/` — typed content (services, projects, testimonials, videos, site config)
- `src/lib/seo.ts` — shared metadata + JSON-LD helper
