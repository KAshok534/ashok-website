# Ashok Kumar Kunchala — Personal Brand Website

## Project Overview
Personal brand website and blog for Ashok Kumar Kunchala.
Live at: ashokkunchala.com
Hosted on: Vercel (deploying from GitHub)
Repo: https://github.com/KAshok534/ashok-website

## Tech Stack
- **Framework:** Next.js 15 (App Router) with React 19. `params` is a promise: `const { slug } = await params`
- **Styling:** plain CSS classes and tokens in `app/globals.css` (Tailwind is loaded, mostly for its reset)
- **3D:** three.js, hand-written shaders, no wrapper library
- **Animations:** Framer Motion for scroll-linked copy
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
Anvesa has been one product since 2017. Only the company name around it changed,
so tell it as one story. Use years, not months.
- **2014–2017:** Cognizant, on American Express's Global Decision Engine (risk platform). First in an academy batch of about 1,000
- **2017–2019:** Aureus Tech Systems, Senior Software Engineer: founding engineer on Anvesa
- **2019–2020:** Technical Lead (start date approximate)
- **2020–2024:** Manager, Product Engineering. Led the platform through the acquisition by Happiest Minds
- **2024–Present:** Anvesa as its own company, Head of Technology, board-level contributor

### Content rules from Ashok
- Position him as a technology leader and product architect, not a developer
- Never name Anvesa's clients or share case details, code or screenshots
- Say "up to 70%" less review time, always with "up to". Never use the old 50% figure
- Show him drafts, publish only after he approves
- Add nothing about certifications or search and indexing results until he confirms the wording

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
│   ├── World.jsx             # Mounts the fixed 3D canvas (home page only)
│   ├── Beat.jsx              # One screen of copy inside a pinned stage
│   ├── Hero.jsx              # Name parts as the camera flies through the pages
│   ├── About.jsx             # Statement, bio, photo (objectPosition: center 23%)
│   ├── Timeline.jsx          # Career: vertical scroll moves it sideways
│   ├── CaseStudy.jsx         # Anvesa: pile, scan and mark, connect, then facts
│   ├── Expertise.jsx         # Three skill areas, one 3D structure each
│   ├── Cases.jsx             # Two case studies in general terms
│   ├── Services.jsx          # Four services. NO pricing shown
│   ├── BlogPreview.jsx       # Latest posts on the home page
│   ├── PostCard.jsx          # Shared post row (home + journal)
│   ├── Contact.jsx           # Formspree form drawn as a sheet of paper
│   ├── Navbar.jsx, Footer.jsx, Logo.jsx, ShareButtons.jsx, MotionProvider.jsx
├── posts/                    # MDX blog posts
│   └── rag-in-production.mdx
├── lib/
│   ├── world/formations.js   # Where every page sits in each chapter
│   ├── world/createWorld.js  # Storyboard, camera, render loop
│   ├── world/shaders.js      # Page, link and glow shaders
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

## Design System: "Marked documents"
Rebuilt December 2026. Ashok found the earlier "Editorial Executive" look (serif,
gold, numbered sections) dated and asked for a cinematic, scroll-driven site.

**The idea:** thousands of loose documents become answers, which is what Anvesa
does. One 3D world of pages runs behind the whole home page, and scrolling
sorts it, chapter by chapter.

### Palette (tokens in `app/globals.css`, repeated as vec3 in `lib/world/shaders.js`)
```
--night  #07123a  ground      --paper  #eef2ff  main text
--deep   #040b26  footer      --mist   #b3c0ec  secondary text
--panel  #0d1c52  raised      --link   #8fa4f2  quiet blue
--marker #ffe34d  the ONLY accent: a reviewer's highlighter
```
Yellow means "this matters": the main button, the current section, marked
pages, one marked phrase. Do not use it as decoration.

### Type
One family, Archivo, with its width axis: wide (`font-stretch: 118-125%`) for
headlines, normal for reading.

### Avoid
Small caps labels above headings, "§ 01" numbering, middle dots, arrows on
buttons, italic accent words, monospace, rounded cards, glass blur.

## 3D world and scroll
- `World.jsx` loads `createWorld.js` after the page is readable.
- The **storyboard** in `createWorld.js` ties a formation and camera to the
  measured position of each section, so changing text length is safe. Section
  ids (`about`, `timeline`, `work`, `work-detail`, `expertise`, `cases`,
  `contact`) are required: if one is missing, the scene stays on chapter one.
- Formations blend in order (0 to 7). To add a chapter, add it in
  `formations.js` in story order and give it key frames.
- `Beat` ranges in `CaseStudy.jsx` and `Expertise.jsx` must match the storyboard.
- Never drive per-frame values through React state.
- **Speed:** 2600 pages on desktop, 1100 on phones; sharpness drops by itself on
  slow devices. Do not use `discard` in the page shader or `backdrop-filter`
  over the canvas: both are expensive on integrated graphics.
- Measure speed in real Chrome on a production build. The in-app browser pane
  throttles and reports far lower numbers.
- **Reduced motion:** one still, dim frame, and pinned sections become an
  ordinary page (bottom of `globals.css`). Any scroll-linked style needs an
  override there, including `visibility`.
- Without WebGL2 the page keeps its plain background and still works.

### Security updates
- Upgraded from Next 14 in December 2026 because version 14 no longer gets security fixes.
- `overrides` in `package.json` replaces the old `postcss` bundled with Next. Keep it until Next ships a patched copy.
- Never run `npm audit fix --force`: it jumps major versions.
- On Windows, run the dev server for this laptop only: `npm run dev` binds to 127.0.0.1.

## Key Decisions & Preferences
- **No pricing on Services** — removed intentionally. CTAs go to contact form to discuss scope first
- **Nav anchor links** — work from any page (uses Next.js router to navigate to `/#section` when not on homepage)
- **Profile photo** — `objectPosition: 'center 23%'` (tuned by Ashok), natural colour. Never AI-animate or alter it
- **Contact form** — Formspree ID `xlgonjal`, wired in `components/Contact.jsx`
- **No TypeScript** — plain JavaScript throughout
- **No external CMS** — blog posts are local MDX files in `/posts/`
- **No component libraries** — hand-built, so it doesn't look generic. three.js is used directly for the 3D world. If a request pushes toward a component library, flag this line first
- **Logo / favicon** — an A made of two pages with a highlighter crossbar: `components/Logo.jsx`, `app/icon.svg`, `app/apple-icon.svg`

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
  `opengraph-image.jsx`), NOT the portrait photo. 1200×630, in the
  site palette. Don't add explicit `openGraph.images` in metadata — the file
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
cd C:/Users/Ashok/source/repos/ashok-website
npm run dev
# Open http://localhost:3000
```

## Deployment
- Push to GitHub → Vercel auto-deploys
- Domain DNS: Cloudflare pointing to Vercel
- Email: ashok@ashokkunchala.com via Cloudflare Email Routing
