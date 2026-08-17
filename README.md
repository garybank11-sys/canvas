# Canvas International Pre-School — Website

Next.js implementation of all 23 approved Round 1/2 screens from the Claude
Design project "Preschool website design references". Desktop 1440 and mobile
390, fully static.

## Routes

| Route | Design screen |
| --- | --- |
| `/` | 01 · Homepage |
| `/admissions` (`#finder` `#visit` `#faqs`) | 02–03 · Admissions & Book a Visit |
| `/approach` | 04 · Our Approach |
| `/about` | 05 · About |
| `/life-at-canvas/a-day-at-canvas` | 06 · A Day at Canvas |
| `/programmes/[slug]` ×4 | 07 · Programme template |
| `/life-at-canvas` | 08 · Gallery hub |
| `/safeguarding` | 09 · Safeguarding |
| `/our-school/our-team` | 10 · Our Team |
| `/events` | 11 · Events |
| `/contact` | 12 · Contact |
| `/our-school/principals-welcome` | 13 · Principal's Welcome |
| `/learning/psed` | 14 · PSED |
| `/programmes` | 15 · Programmes overview |
| `/activities` | 16 · Activities & Enrichment |
| `/facilities` | 17 · Facilities |
| `/parent-stories` | 18 · Parent Stories |
| `/parent-resources` | 19 · Canvas Journal |
| `/parent-resources/questions-to-ask-…` | 20 · Article (the one written in full) |
| `/calendar` | 21 · Calendar month view |
| `/careers` | 22 · Careers |
| `not-found.tsx` | 23 · 404 |

Legacy `.php` URLs (`/about.php`, `/activity.php`, `/facility.php`,
`/principal.php`, `/team.php`, `/photo.php`, `/activities_img.php`,
`/video.php`, `/index.php`) 301 to their new homes, as the design's SEO
panels specify. `sitemap.xml` and `robots.txt` are generated from
`src/app/sitemap.ts` / `robots.ts`; breadcrumbs emit `BreadcrumbList`
JSON-LD and the admissions FAQs emit `FAQPage`, per the design system.

The "Design System" document in the design project is the handoff
reference — its colour/type/spacing/radius tokens are the `@theme` block in
`globals.css`, its component states map to `src/components/ui` and
`src/components/page`, and its breakpoint rules (Display XL 76→62px across
1440→1280, image-first stacking at 1024, single column under 640, wide grids
scrolling in their own container) are implemented where each applies.

**Update the `SITE` constant** (in `layout.tsx`, `components/page/index.tsx`
and `app/sitemap.ts`/`robots.ts`) from `canvasjodhpur.example` to the real
domain at launch.

## Before launch

- Wire `VisitForm` and `ContactForm` submits to the school's form endpoint or
  CMS (both currently show the acknowledged state client-side only — search
  for `TODO before launch`).
- Swap the photos listed under "must be replaced" in PHOTOS.md.
- Supply the amber "to confirm" content: programme names/ages/timings, school
  hours, transport routes, safeguarding lead + policy PDF, staff names.

## Run it

There is no system-wide Node on this machine — a portable Node 22 LTS lives in
`../_toolchain/node-v22.23.2-darwin-arm64`. Either use the launcher:

```bash
bash run-dev.sh          # dev server on :3000
```

or put the toolchain on PATH yourself:

```bash
export PATH="$PWD/../_toolchain/node-v22.23.2-darwin-arm64/bin:$PATH"
npm run dev              # develop
npm run build && npm start   # production
```

## Brand

Rebranded (Aug 2026) to the magenta / yellow / navy identity from the
reference comp: brand magenta `#e6007e`, brand yellow `#ffe500`, navy ink
`#26313d` on warm ivory. Token *names* in `globals.css` are the original
Round 1 vocabulary (`plum` = magenta, `gold` = yellow, `plum-dark` = navy).
Graphic language: yellow header with zigzag tooth edge (`ui/Zigzag.tsx`),
handwritten Caveat wordmark, marker-highlight hero headline, sticky-note
principal card, white step cards on the yellow admissions band. Section
grounds stay within yellow / magenta / ink / cream; the four PSED strand
accents (pink / yellow / teal / blue) appear only as small data colours.

## Stack

- **Next.js 15** (App Router, static prerender) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — design tokens from the source doc live in
  `src/app/globals.css` under `@theme`
- **Framer Motion 11** — scroll-linked and entrance animation
- **Lenis** — inertial smooth scrolling (disabled under reduced motion)
- **three.js** — the hero's WebGL watercolour field
- `next/font` — Newsreader, Work Sans, Caveat (same trio as the design)

## How the animation layer is organised

Everything lives in `src/components/motion/`:

| Piece | What it does |
| --- | --- |
| `SmoothScroll` | Lenis inertial scroll; in-page anchors routed through it |
| `WatercolourField` | Hero backdrop: four fBm-displaced colour fields (peach/gold/green/blue — the four strands of the school's "whole child" model) multiply-blended in a fragment shader. Pauses off-screen and when the tab is hidden; renders one static frame under reduced motion |
| `SplitHeading` / `SplitWords` | Masked line/word reveals for headings |
| `RevealImage` | Clip-path wipe + settle-scale + scroll parallax for every photo; `fill` mode covers a positioned parent |
| `Reveal` / `Stagger` | Fade-rise primitives for body copy and grids |
| `Magnetic` | Pointer-magnetic CTAs (primary buttons only) |
| `Cursor` | Dot + lagging ring cursor, fine pointers only |
| `Grain` | Fixed SVG noise at 3.5% to stop banding on the warm neutrals |

Section-level set pieces:

- **DayAtCanvas** — pins at ≥1024px and drives the six-step rail horizontally
  from vertical scroll; degrades to a plain swipe rail below that and under
  reduced motion.
- **Approach** — the four-circle venn assembles from the corners on scroll;
  list rows highlight their circle on hover.
- **Testimonials** — five school-supplied quotes, featured-quote carousel with
  the remaining four re-flowing below (`AnimatePresence popLayout`).

`prefers-reduced-motion` collapses all of it to a static, complete page.

## Content status

Everything flagged amber in the design stays flagged here:

- Programme names/ages/copy are placeholders (`Programmes.tsx` has the note) —
  must come from the school, never borrowed.
- Events are CMS placeholders (`Events.tsx`), nothing hard-coded.
- The five testimonials are the school's existing ones, unedited.
- SEO panel from the design is implemented: title, meta description, H1,
  Preschool JSON-LD, and the `/index.php → /` 301.

## Photos

All 27 image slots are filled with Unsplash stand-ins chosen against the
design's per-slot briefs. See **PHOTOS.md** for the full slot → photo map and
how to swap in the school's real photography (drop-in files, no code changes).
