# Ashok Kumar Kunchala — Personal Brand Website

## Project Overview
Personal brand website and blog for Ashok Kumar Kunchala.
Live at: ashokkunchala.com
Hosted on: Vercel (deploying from GitHub)
Repo: https://github.com/KAshok534/ashok-website

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + inline styles
- **Animations:** Framer Motion
- **Blog:** MDX with gray-matter + next-mdx-remote
- **Forms:** Formspree (form ID: xlgonjal)
- **Hosting:** Vercel (free tier)

## About Ashok
- **Name:** Ashok Kumar Kunchala
- **Role:** Head of Technology at Anvesa
- **Title:** Technology Leader & Enterprise AI Architect
- **Location:** Hyderabad, India
- **Email:** ashok@ashokkunchala.com
- **LinkedIn:** linkedin.com/in/ashok-kumar-kunchala
- **Experience:** 13+ years
- **Clients:** 15+ enterprise clients across US, India, Australia

### Career
- **2014–2017:** Cognizant Technology Solutions — Batch Topper, worked on American Express Global Decision Engine (Mainframe to .NET migration), awarded for delivery quality
- **2017–2024:** Aureus Tech Systems — joined as Senior Software Engineer, built Anvesa from zero, grew to Head of Technology. Led through Aureus → Happiest Minds acquisition
- **2024–Present:** Anvesa (Independent Entity) — Head of Technology, board-level contributor

### Tech Stack / Expertise
Azure AKS, .NET Core, Angular, RAG Architecture, Agentic AI, LLM, Azure OpenAI, Docker, Kubernetes, Bicep IaC, SQL Server, Cloud-Native Architecture, Product Engineering, Engineering Leadership

### Key Facts
- Built Anvesa from zero — AI-native Azure-powered enterprise eDiscovery platform
- Board-level contributor at Anvesa
- Led platform through acquisition (Aureus → Happiest Minds)
- Education: B.Tech Computer Science, JNTU Kakinada (2009–2013)

## Project Structure
```
ashok-website/
├── app/
│   ├── page.jsx              # Home page — all sections + JSON-LD graph + FAQ
│   ├── blog/
│   │   ├── page.jsx          # Blog listing (+ Blog JSON-LD)
│   │   ├── [slug]/page.jsx   # Individual blog post (+ Article/Breadcrumb JSON-LD)
│   │   └── [slug]/opengraph-image.jsx  # Per-post dynamic OG card
│   ├── layout.jsx            # Root layout, SEO metadata, nav + footer
│   ├── opengraph-image.jsx   # Homepage dynamic 1200×630 OG/Twitter card
│   ├── robots.js             # Dynamic robots.txt (welcomes AI crawlers)
│   ├── sitemap.js            # Dynamic sitemap
│   ├── feed.xml/route.js     # RSS 2.0 feed for the Journal
│   └── globals.css           # CSS variables, prose styles
├── components/
│   ├── Navbar.jsx            # Fixed nav — cross-page anchor scrolling + scroll-spy active link
│   ├── Hero.jsx              # Typographic hero (warm aurora bg, no canvas) — parallax glow, magnetic CTA, count-up stats
│   ├── About.jsx             # Photo (objectPosition: center 23%) + bio — curtain-reveal portrait
│   ├── Expertise.jsx         # 3-column skill grid
│   ├── Timeline.jsx          # CV-style career register — scroll-linked growing spine
│   ├── CaseStudy.jsx         # Anvesa case study card — count-up client stat
│   ├── Services.jsx          # 3 service rows — NO pricing shown — hover sweep + numeral scale
│   ├── BlogPreview.jsx       # Latest 3 posts preview on homepage
│   ├── Contact.jsx           # Formspree form + contact info — magnetic submit, animated checkmark
│   ├── Footer.jsx            # Footer with links
│   ├── ShareButtons.jsx      # Client component for blog post sharing
│   ├── ScrollProgress.jsx    # Fixed top hairline, fills with scroll position (see Motion System)
│   ├── CursorDot.jsx         # Custom cursor ring, desktop fine-pointer only (see Motion System)
│   ├── MagneticButton.jsx    # Wrapper: button drifts toward cursor on hover (see Motion System)
│   ├── CountUp.jsx           # Animates a stat's numeric part into view (see Motion System)
│   └── MotionProvider.jsx    # Global Framer Motion config — reduced-motion gate (see Motion System)
├── posts/                    # MDX blog posts
│   └── rag-in-production.mdx
├── lib/
│   ├── posts.js              # getPosts() and getPost(slug) helpers
│   ├── site.js               # Single source of truth: person/site facts
│   ├── seo.js                # JSON-LD builders (Person/WebSite/FAQ/Article…)
│   └── date.js               # Shared UTC-safe formatDate()
├── public/
│   └── assets/ashok.png      # Profile photo (objectPosition: center 23%)
├── jsconfig.json             # Path alias @/* → ./*
├── vercel.json               # cleanUrls: true, trailingSlash: false
└── CLAUDE.md                 # This file
```

## Design System — "Editorial Executive"
Redesigned 2026 to escape the generic "AI-startup dark + cyan" look.
Direction: warm-ink editorial — think *Aeon* magazine or a senior partner's
profile at a top consulting firm, in dark mode. Numbered sections, hairline
rules, asymmetric grids, marginalia.

### Palette (CSS variables, see `app/globals.css`)
```
--ink:        #0e0d0b   /* page bg — warm, not blue-black */
--ink-deep:   #08080a   /* footer */
--ink-warm:   #14110d   /* alt section bg */
--rule:       rgba(235,229,216,0.10)  /* hairlines */
--rule-strong:rgba(235,229,216,0.22)

--bone:       #ebe5d8   /* primary text — warm off-white */
--bone-muted: #b8b1a3   /* secondary text */
--slate:      #75716a   /* tertiary / captions */
--whisper:    #4a4742   /* very low contrast */

--gold:       #c9a86a   /* SOLE accent — replaces cyan */
--oxblood:    #8b3a3a   /* used very sparingly */
```
**Never use cyan. Never use #29b6f6. Gold is the only accent.**

### Typography (loaded via `next/font/google` in `app/layout.jsx`)
```
--display: Fraunces (variable serif, opsz + SOFT axes)
--body:    Inter Tight (refined sans)
--mono:    JetBrains Mono
```
Headings use Fraunces with `font-variation-settings: "opsz" 144, "SOFT" 30`.
Pull-quotes use the italic with `"SOFT" 100`.

### Editorial primitives (defined in `globals.css`)
- `.eyebrow` — § marker, mono caps in gold
- `.lede` — large italic Fraunces opening paragraph
- `.marginalia` — small mono caption text
- `.editorial-link` — hairline-underlined link, reveals on hover
- `.btn-primary` — bordered (not filled), letterspacing animates on hover
- `.btn-ghost` — text-only secondary action
- `.rule` — 1px hairline divider

### Layout rhythm
```
--section-y: clamp(96px, 12vw, 160px)
--section-x: clamp(20px, 5vw, 64px)
--measure:   65ch  (ideal text column)
```
Max content width: 1240px. Sections numbered §01, §02, §03 …

### Atmosphere
- Body has a 4.5%-opacity SVG noise overlay (paper grain) via `body::before`
- No gradients, no glows, no rounded cards
- Hairline borders (top/bottom only) replace boxed cards
- Motion is restrained: one staggered reveal per section, no scroll fades on every block

## Motion & Animation System
Added 2026 on top of the Editorial Executive redesign, at Ashok's request for a
"complete animated look." Read this whole section before touching any
`motion.*` component, adding a new animated element, or wiring a new page —
it explains *why* things are built this way, not just what's there, so you
don't accidentally reintroduce a bug we already fixed once.

### Guiding rule
Motion here is a **signal, not decoration**. Every animation either (a) tells
the reader where they are (scroll progress, active nav, growing timeline
spine), (b) rewards an interaction (magnetic buttons, hover sweeps, the
checkmark on form success), or (c) reveals content with intent (curtain-wipe
portrait, staggered section entrances). If you're adding motion that isn't
doing one of those three jobs, don't add it — re-read `--domain ux` guidance
in the `ui-ux-pro-max` skill (animate 1–2 key elements per view, max) before
you do.

### Global infrastructure (`app/layout.jsx`)
```
<MotionProvider>       ← wraps everything in <MotionConfig reducedMotion="user">
  <ScrollProgress />   ← fixed 2px gold hairline at the very top, fills with scroll
  <CursorDot />        ← desktop-only cursor ring, expands over links/buttons
  <Navbar />
  <main>{children}</main>
  <Footer />
</MotionProvider>
```
- **`MotionProvider.jsx`** is a thin client-component wrapper around Framer
  Motion's `<MotionConfig reducedMotion="user">`. This is what makes almost
  every `motion.*` element on the site — `variants`, `whileHover`,
  `whileInView`, `animate` — automatically collapse to instant/no-op when the
  OS has "reduce motion" turned on. **You get this for free.** You do not need
  to sprinkle `useReducedMotion()` checks into every new component that uses
  declarative Framer Motion props.
- **The one thing `MotionConfig` does NOT cover:** imperative
  `animate()` calls, `setInterval`/`requestAnimationFrame` loops, plain CSS
  `@keyframes`/`transition`, and manual `mousemove` listeners. Those are not
  "Framer Motion components," so the global gate can't reach them. That's why:
  - `CountUp.jsx` explicitly checks `useReducedMotion()` itself before firing
    its imperative count animation.
  - `CursorDot.jsx` explicitly checks
    `matchMedia('(prefers-reduced-motion: reduce)')` before even mounting.
  - `globals.css` has its own `@media (prefers-reduced-motion: reduce)` block
    (bottom of the file) that kills CSS animations/transitions and hides
    `.cursor-dot` / `.scroll-progress` as a hard backstop.
  **Rule of thumb: if you write `animate(...)` or a raw `addEventListener`
  instead of a `motion.*` prop, you own the reduced-motion check yourself.**

### Reusable primitives (`components/`)
- **`MagneticButton.jsx`** — wrap any button/link to make it drift a few
  pixels toward the cursor on hover, spring back on leave. Used on Hero's
  primary CTA and the Contact submit button. Usage:
  ```jsx
  <MagneticButton>
    <button className="btn-primary">...</button>
  </MagneticButton>
  ```
  Pass `pull={0}` to neutralize it (e.g. while a button is disabled/sending —
  see `Contact.jsx`). Don't wrap `.btn-ghost` secondary actions in it; the
  magnetic pull is reserved for the one primary action per view, matching the
  "one primary CTA per screen" rule.
- **`CountUp.jsx`** — animates the leading digits of a stat string
  (`"13+"`, `"15+"`, `"03"`) from zero once it scrolls into view, preserving
  suffix and leading zeros. Usage: `<CountUp value="15+" delay={0.3} />`.
  It has its own `useInView` + `useReducedMotion` guard — don't wrap it in
  extra scroll-detection logic.
- **`ScrollProgress.jsx`** / **`CursorDot.jsx`** — singletons, mounted once in
  `layout.jsx`. Don't re-mount them per-page or per-section.

### Per-section patterns (the vocabulary to reuse, not reinvent)
| Effect | Where it lives | How it's built |
|---|---|---|
| Staggered section entrance | every section | `variants={stagger}` + `variants={rise}` per child, `whileInView="visible"`, `viewport={{ once: true, margin: '-80px' }}` — this was the *original* pattern from the editorial redesign; keep using it for any new section |
| Scroll-linked parallax | `Hero.jsx` (background glow, content fade), `About.jsx` (portrait) | `useScroll({ target: ref, offset: [...] })` → `useTransform(scrollYProgress, [0,1], [...])` fed into a `motion.div`'s `style` prop. **The `target` ref's element must have `position: relative/absolute/fixed` set, or Framer Motion logs a console warning and the offsets can be wrong.** |
| Growing/filling line | `ScrollProgress.jsx` (page-wide), `Timeline.jsx` (`.cv-spine`, per-section) | same `useScroll`/`useTransform` pattern, feeding `scaleX`/`scaleY` with a fixed `transformOrigin` |
| Curtain / wipe reveal | `About.jsx` portrait | `variants` animating `clipPath: 'inset(...)'` from fully-clipped to open, triggered by the same `whileInView` used for the stagger — not a separate CSS keyframe |
| Active-state indicator that slides | `Navbar.jsx` | `layoutId="nav-active-underline"` on a `motion.span`, rendered conditionally per active link — Framer Motion animates it between positions automatically when the active link changes (IntersectionObserver-driven scroll-spy) |
| Hover micro-interactions (numeral scale, row wash) | `Services.jsx` | plain CSS `:hover` on a class (`.service-row:hover .service-num`), **not** Framer `whileHover` — kept consistent with the pre-existing `.expertise-skill:hover` / `.toc-row:hover` pattern already in `globals.css`. Use CSS hover for simple color/scale/background changes; reach for Framer only when you need scroll-linking, shared-layout animation, or spring physics on a value CSS can't drive |

### Timing & easing tokens (don't invent new ones)
- Entrance easing: `[0.2, 0.8, 0.2, 1]` (ease-out, matches `editorial-rise` keyframe)
- Rule/line-draw easing: `[0.7, 0, 0.3, 1]` (matches `hairline-draw` keyframe)
- Stagger children: `0.08–0.10s` between items
- Section entrance duration: `0.85–0.9s`; micro-interactions (hover, focus): `220–260ms`
- These are already the values used throughout `Hero.jsx`/`About.jsx`/etc. from
  the original redesign — the motion additions in this pass matched them
  rather than introducing a second rhythm.

### Known gotchas
- The `useScroll({ target })` console warning ("container has a non-static
  position") can appear transiently on first hydration even when the target
  element's inline `position` style is correct — it's been observed once and
  didn't reproduce on reload. If you see it recur consistently after an edit,
  check the target ref's element actually has `position` set before
  suspecting Framer Motion itself.
- The in-editor Browser preview's screenshot tool has, in at least one
  session, timed out on *every* page including plain static sites unrelated
  to this repo — treat that as a tool/environment issue, not a signal that an
  animation is broken. Verify with `npm run build`, console logs, and
  `get_page_text`/`read_page` first; only chase animation bugs in the browser
  once you've ruled out the tool itself being stuck.
- `mix-blend-mode: difference` (used on `.cursor-dot`) is one of the more
  GPU-expensive CSS properties. It's scoped to a 22px fixed element so it's
  fine in production, but if you're ever debugging perf/paint issues in dev
  tools, don't be surprised if it shows up.

## Key Decisions & Preferences
- **No pricing on Services** — removed intentionally. CTAs go to contact form to discuss scope first
- **Nav anchor links** — work from any page (uses Next.js router to navigate to `/#section` when not on homepage)
- **Profile photo** — `objectPosition: 'center 23%'`, slight grayscale + reduced saturation for editorial feel (tuned by Ashok)
- **Contact form** — Formspree ID `xlgonjal`, wired in `components/Contact.jsx`
- **No TypeScript** — plain JavaScript throughout
- **No external CMS** — blog posts are local MDX files in `/posts/`
- **No component libraries** — explicitly NOT using shadcn/ui, 21st.dev, etc. Hand-built so it doesn't look generic. When Ashok asked for a "complete animated look," we deliberately did **not** pull in 21st.dev components for this reason — instead we expanded the existing hand-built Framer Motion layer (see Motion & Animation System above). If a future request pushes toward a component library again, flag the conflict with this line before proceeding.
- **Favicon** — SVG monogram at `app/icon.svg` and `app/apple-icon.svg` (italic "ak" in Fraunces, gold on ink)

## SEO & Machine Discoverability
Goal: rank top-5 on Google for the (generic) name "Ashok Kumar Kunchala" and
make his facts trivially extractable by AI assistants and scrapers.

- **Single source of truth:** `lib/site.js` holds the canonical person/site
  facts. `lib/seo.js` builds all JSON-LD from it — keep them in sync, never
  hardcode facts in pages.
- **Structured data:** homepage emits a connected `@graph`
  (`WebSite` + `Organization` + `Person` + `ProfilePage`, cross-referenced by
  `@id`) plus a `FAQPage` ("Who is Ashok Kumar Kunchala?" etc.). Blog index
  emits `Blog`; posts emit `BlogPosting` + `BreadcrumbList`.
- **Canonicals:** every route sets `alternates.canonical` (relative paths
  resolve against `metadataBase`). Don't duplicate URLs.
- **OG images:** generated via `next/og` `ImageResponse` (file-convention
  `opengraph-image.jsx`), NOT the portrait photo. 1200×630, on-brand
  ink+gold. Don't add explicit `openGraph.images` in metadata — the file
  convention wires og:image + twitter:image automatically.
- **robots.txt** (`app/robots.js`) explicitly allows the major AI crawlers
  (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot, …).
- **RSS** at `/feed.xml`, linked via `alternates.types` in the root layout.
- **Sitemap** is dynamic only (`app/sitemap.js`); there is NO static
  `public/sitemap.xml` or `public/robots.txt` anymore — don't re-add them.

## Blog Post Format
Every post in `/posts/` needs this frontmatter:
```
---
title: "Post Title"
date: "2026-03-31"
excerpt: "One line description"
readTime: "5 min read"
tags: ["AI", "Azure", "RAG"]
---
```

## Local Development
```bash
cd C:/Users/Ashok/Downloads/ashok-website
npm run dev
# Open http://localhost:3000
```

## Deployment
- Push to GitHub → Vercel auto-deploys
- Domain DNS: Cloudflare pointing to Vercel
- Email: ashok@ashokkunchala.com via Cloudflare Email Routing
