# actorly.ie — The Cinematic Register

Ireland's subscription casting platform, rebuilt. A stark-white, cinematic
marketing + product site for actors and casting directors.

**Design language:** cosmos.so editorial whitespace + igloo.inc WebGL depth,
rendered in a silent-film register — a vintage movie-camera intro, film grain,
Academy countdown, and an Instrument-Serif display voice on warm paper white.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Motion 12** (framer-motion) — scroll & state animation
- **GSAP** — the camera intro timeline
- **Lenis** — smooth scroll (own RAF loop, decoupled from gsap.ticker)
- **React Three Fiber / drei** — the hero's floating film-cell depth field

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

Add `?intro=1` to the homepage URL to replay the camera intro on demand.

## Build

```bash
npm run build      # all routes prerender as static
npm start
```

## Deploy to Vercel

This is a zero-config Next.js app.

1. Push this repo to GitHub.
2. In Vercel → **New Project** → import the repo.
3. Framework preset auto-detects **Next.js**; no env vars required.
4. Deploy. Point the **actorly.ie** domain at the project in Vercel → Domains.

Or from the CLI: `vercel` (preview) / `vercel --prod` (production).

## Structure

```
app/                     routes (home + 10 interior pages)
  layout.tsx             fonts, providers, grain, cursor, nav, footer
  page.tsx               home — camera intro + hero + scroll sections
  for-actors, for-casting-directors, instacast, agents,
  pricing, about, journal, contact, login, join
components/
  cinematic/             CameraIntro, FilmGrain, Cursor, Reveal, Marquee,
                         MagneticButton, Accordion
  home/                  Hero, HeroScene (WebGL)
  layout/                Nav, Footer, PageHeader
  providers/             SmoothScroll (Lenis)
lib/
  content.ts             single source of truth — nav, taxonomies, pricing, copy
  motion.ts              shared easing curves & variants
  utils.ts               cn() + math helpers
```

All copy and taxonomy live in `lib/content.ts` — edit there, and every page
updates. Imagery uses CSS/SVG placeholders (film-frame slates); swap in real
headshots when available.

## Accessibility

- `prefers-reduced-motion` is honoured everywhere — the intro is skipped and
  transitions collapse.
- The camera intro is skippable and plays once per session.
