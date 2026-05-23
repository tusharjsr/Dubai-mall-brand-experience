# The Dubai Mall — Interactive Commercial Partnership Deck

An immersive, browser-based sales deck for **The Dubai Mall** — the world's most visited destination.

Built as a purpose-built interactive tool for the commercial team to present to prospective **retail tenants**, **brand sponsors**, and **event partners**. Replaces the fragmented PDF / video / spreadsheet workflow with a single, cinematic, self-narrating experience.

🔗 **Live demo:** (deploy on Vercel / Netlify / GitHub Pages)

---

## 🎯 What it does

- **Tells the property's story without anyone explaining it** — non-linear navigation, self-paced.
- **Creates immediate emotional buy-in** in the first 10 seconds via cinematic opening.
- **Drives three commercial actions:** leasing, sponsorship, event booking.
- **Works on live calls (screen-share) and as a standalone link** — no one needed to walk the viewer through it.

## 🏛 Subject

**The Dubai Mall** — Emaar Properties · Downtown Dubai, UAE
- 105M annual visitors (FY 2024, +19% YoY)
- 12.1M sq ft GFA · 1,300+ retail & F&B outlets
- 6 world-class attractions including the Dubai Aquarium & Underwater Zoo
- Anchor of the Burj Khalifa / Downtown Dubai district

## 🧭 Deck structure

| # | Beat | Purpose |
|---|------|---------|
| 01 | Opening | Cinematic impact — scale, ambition, differentiation |
| 02 | Why This Property | Location, catchment, visitor demographics, scale |
| 03 | Retail | 1,300+ brands across 6 categories + 4 leasing paths |
| 04 | Luxury | Fashion Avenue — the region's most photographed runway |
| 05 | Dining & Lifestyle | 250+ F&B concepts across every tier |
| 06 | Attractions | The destination's differentiator (Aquarium, VR Park, Ice Rink, KidZania, Cinema, Waterfall) |
| 07 | Events & Platform | 1,500+ activations/year + 3 sponsorship tiers |
| 08 | Venues | 4 dedicated stages (runway, terrace, expo, performing arts) |
| 09 | Partner | Intent-routed inquiry form (lease / sponsor / event) |

## 🎨 Design direction

**Inspiration matrix:**
- Structure of a **Digideck** (Caruso, TD Garden, Tottenham)
- Polish of **Hermès / Saint Laurent / Apple / Tesla**
- Energy of **Disney / Universal**
- Scale of **Sphere Las Vegas / MSG / SoFi**

**Palette:** Obsidian black (`#0a0a0a`) · Ivory (`#f4efe6`) · Gold (`#c9a96e`)
**Typography:** Cormorant Garamond (display serif) · Inter (UI)
**Motion:** Framer Motion for reveals, Ken Burns + parallax for imagery, scroll-aware nav rail

## ⚙️ Tech stack

- **React 18** + **TypeScript** + **Vite 7**
- **Tailwind CSS 4** (via `@import "tailwindcss"`)
- **Framer Motion** — scroll-aware reveals, animated marquee, parallax
- Vanilla `IntersectionObserver` for section tracking + reveal triggers
- 4 **AI-generated hero images** (aerial, luxury wing, aquarium, event stage)

## 📁 Folder structure

```
src/
  App.tsx         # Shell + all sections (Nav, Hero, Why, Retail, Luxury, Dining, Attractions, Events, Venues, Contact)
  data.ts         # Centralised property data (stats, tenants, venues, events, sponsorship tiers, leasing paths)
  index.css       # Tailwind + custom theme (fonts, gold gradient, grain, marquee, Ken Burns, buttons)
  main.tsx
public/
  images/
    hero-aerial.jpg
    luxury-wing.jpg
    aquarium.jpg
    event-stage.jpg
```

## 🚀 Setup

```bash
npm install
npm run dev      # local dev
npm run build    # production build → dist/index.html
npm run preview  # preview built output
```

Deploy `dist/` to Vercel, Netlify, or GitHub Pages — the build is a single self-contained `index.html`.

## 🧠 Expandability (Phase 2-ready)

The architecture is modular and designed to grow into deep clickable sub-modules without a rewrite:

- **Events module** → expand `events[]` into a gallery with past-show case studies, ticketing CTA
- **Sponsorship module** → expand `sponsorshipTiers[]` into full proposal generator with ROI calculator
- **Leasing paths** → expand `leasingPaths[]` into segmented micro-sites per category (luxury, F&B, pop-up)
- **Venue modules** → expand `venues[]` into 3D floorplan viewers, availability calendars, booking flows
- **Data layer** → `data.ts` is fully centralised — swap in CMS (Sanity, Contentful) or API without touching UI

Each section is a self-contained component receiving data from a single source of truth.

## 🤖 AI tools used

- **AI image generation** — 4 key cinematic visuals (aerial hero, luxury wing, aquarium, event stage) used where official media was unavailable
- **AI-assisted writing** — narrative copy, headline writing, microcopy, sponsorship tier language
- **AI-assisted code** — component architecture, Framer Motion choreography, responsive grid layouts

## 📌 Design decisions

1. **Non-linear navigation** — Fixed left rail (desktop) + top bar (mobile). Viewer controls their own journey.
2. **Image-first with cinematic motion** — Ken Burns zoom, parallax, marquee, grain, vignette — achieves luxury-video feel without heavy video payloads.
3. **Single source of truth** — all property data in `data.ts` — trivial to update, localize, or swap to a CMS.
4. **Intent-routed contact form** — the CTA isn't one-size-fits-all. Visitor selects lease / sponsor / event first, then fills a tailored form.
5. **Performance** — 120 KB gzipped bundle, lazy-loaded below-fold images, no heavy 3D/WebGL, Lighthouse-optimized.

## 🔮 What I'd improve with more time

- Embed real property video (official YouTube channel) as background on Hero + Events sections
- Add a live footfall counter widget pulling from the mall's analytics API
- Integrate an interactive 3D floorplan (Three.js) for the leasing paths
- Multi-language support (English / Arabic / Mandarin) for international sponsors
- ROI calculator in the sponsorship module
- CMS integration for real-time tenant/event updates
- Animated data visualizations for demographics (D3 or Recharts)

---

Built with craft, speed, and signal.
© 2026 — The Dubai Mall Commercial Partnerships (Concept)
