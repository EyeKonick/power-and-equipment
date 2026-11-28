# Power & Equip: website

Single-page marketing site for **Power and Equipment Consultants Center**. Built with Astro
(static output), plain CSS and self-hosted fonts. The only client-side JavaScript is [Lenis](https://github.com/darkroomengineering/lenis)
smooth scrolling (in `BaseLayout.astro`) and the few lines behind the direction-aware photo hover (`ui/HoverReveal.astro`).
For visitors who prefer reduced motion, Lenis stays off and the hover panel fades in place instead of sliding.
The page works fully without JavaScript.

Draft scope: desktop first (designed at 1440px, checked from 1280px to 1920px). Mobile layouts come next.

## Run it

```bash
npm install
npm run dev       # local dev server at http://localhost:4321
npm run check     # type and template check (astro check)
npm run build     # static build into dist/
npm run preview   # serve the built dist/ locally
```

Node 22.12+ is required (see `engines` in package.json).

## Where things live

| What | Where |
|---|---|
| Company name, phone, WhatsApp, email, website, address, hours, socials, pillar and promise copy | `src/data/site.ts` |
| The six solution areas (title, benefit, scope tags, photo) and the full product schedule (every item from the brochures) | `src/data/solutions.ts` |
| The four industry groups and sub-sectors | `src/data/industries.ts` |
| Colors (including the six system colour codes `--sys-*`), type scale, spacing, shadows | `src/styles/tokens.css` |
| Reset, base type, focus ring, shared utilities, reduced-motion rules | `src/styles/global.css` |
| One component per page section | `src/components/*.astro` |
| HTML shell, SEO meta, fonts | `src/layouts/BaseLayout.astro` |

Contact details live **only** in `src/data/site.ts`. Change them there and every section updates.

## Swapping placeholder content

1. **Placeholders in brackets.** Open `src/data/site.ts` and replace `[Office address]`,
   `[Business hours]`, `[Years in business]` and `[Certifications]`.
   For social links, set `url` on each entry in `socials` (while `url` is `null` the footer shows the bracketed label).
2. **Photos.** Every photo is an Unsplash placeholder (see `src/assets/images/CREDITS.md`).
   Drop a client photo into `src/assets/images/` with the same file name, or add a new file and update
   the import in `src/data/solutions.ts`, `src/data/industries.ts` or `src/components/Hero.astro`.
   Aim for at least 2400px wide for the hero and 1400px for the rest. Astro resizes and converts them to AVIF/WebP on build.
   Update the `imageAlt` text to describe the new photo.
3. **Testimonials.** `src/data/testimonials.ts` holds placeholder quotes only. Replace them with real,
   approved client quotes (never invented ones). Fields still starting with `[` are shown as visible placeholders.
4. **Quick-answer assistant.** The "Questions?" button opens a rule-based helper (`ChatAssistant.astro`).
   It is not AI: it matches keywords to the answers in `src/data/faq.ts`, which are built from `site.ts`,
   `solutions.ts` and `industries.ts`, so it can't say anything the page doesn't. To add a question, add an entry
   with a `question`, `keywords` and `answer`; set `suggested: true` to show it as a chip.
5. **Logo.** `src/assets/logo/logo-wordmark.png` was cropped from the brochure. Replace it with the
   original logo file (same name, ideally a larger PNG or an SVG) and adjust `width`/`height` in
   `Header.astro` and `Footer.astro`.

## Quote button

"Request a Quote" opens the visitor's email app (a `mailto:` link to the address in `site.ts`, with the subject
"Quote request" and a short template). Each solution's "Request a quote" link pre-fills the subject with that area's name.
There is no form backend.
