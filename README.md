# The Content Canvas — website

Creative marketing & digital experience studio site. Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger + SplitText + DrawSVG · Lenis · Motion · Lucide.

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Before launch — replace placeholders

| What | Where |
| --- | --- |
| Domain (canonicals, sitemap, OG) | `NEXT_PUBLIC_SITE_URL` in `.env.local` |
| Email | Set to sayedalvara@gmail.com in `lib/site.ts` (override with `NEXT_PUBLIC_CONTACT_EMAIL`). Contact is email-only. |
| Contact form delivery | `RESEND_API_KEY` (server-only). Enquiries go to the site email. Optional: `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` |
| Testimonials | `content/testimonials.ts` — real quotes only; remove `placeholder: true` |
| Client projects | `content/work.ts` — placeholder entries are `noindex` and excluded from the sitemap until `status: "published"` |
| Budget ranges in the form | `lib/contact-schema.ts` |

Nothing invented is published: no address, phone, hours, ratings, awards, client logos or metrics.

## Instagram posts on the site

The hero collage, the "Straight from the feed" rail and most case studies use real posts from
[@_thecontentcanvas_](https://www.instagram.com/_thecontentcanvas_/). Images are in `public/instagram/`,
and each post is listed in `content/instagram.ts` (image, real pixel size, format, alt text, caption excerpt, post URL).

To add a new post:
1. Save the image to `public/instagram/<name>.jpg` (≤1600px wide).
2. Add an entry to `igPosts` in `content/instagram.ts`.
3. Use it in a project with `prints: ["<name>", ...]` in `content/work.ts` (up to 4; the first is the hero print),
   or add it to the `tiles` list in `components/sections/SocialUniverse.tsx`.

Reel images are the grid cover frames (360–640px), so keep them at small display sizes. For sharper reels,
export a still from the original video.

## Adding real project visuals

1. Instagram work: use `prints` as above. Other work: put images in `public/projects/<slug>/` and set
   `cover: { src, alt, width, height }` and optionally `gallery: [...]` in `content/work.ts`.
2. Fill `challenge`, `idea`, `execution`, and `results` (only verifiable numbers), then set `status: "published"`.

Projects with neither `prints` nor `cover` render as code-built "poster" compositions (`components/visuals/Poster.tsx`).

## Structure

```
app/                 routes (home, work, services, about, contact, insights) + sitemap, robots,
                     manifest, icons, opengraph-image, api/contact
components/
  layout/            Header (mobile menu), Footer, Logo, PageHero (breadcrumbs + JSON-LD)
  sections/          Hero, Manifesto, SelectedWork, Services(+Explorer), SocialUniverse, About,
                     Process, Why, Testimonials, FinalCTA, WorkIndex
  motion/            SmoothScroll (Lenis), MotionDirector, PageTransition, Cursor, Magnetic
  visuals/           Poster, WorkFrame, ServiceVisuals, Doodles, Illustrations
  ui/ forms/ seo/
content/             services, work, insights, testimonials — all copy lives here
lib/                 site config, metadata + structured-data helpers, gsap setup, contact schema
```

## Motion system

Sections are Server Components and opt into animation with data attributes, wired by `MotionDirector`:
`data-reveal="up|fade|paper|clip|split|words|draw"`, `data-delay`, `data-parallax`, `data-scrub`, `data-spin`.
Interactive pieces (hero, services explorer, social rail, process line, menu) animate themselves.
`prefers-reduced-motion` disables smooth scroll, pinning and entrance motion; content is always visible without JS.
