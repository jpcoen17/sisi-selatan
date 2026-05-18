# Sisi Selatan Coffee & Eatery — Website

Full production-ready Next.js website for Sisi Selatan Coffee & Eatery, Yogyakarta.

## Tech Stack
- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Structure

```
/app
  layout.tsx       — Root layout with metadata & favicon
  page.tsx         — Main page assembling all sections
  globals.css      — Global styles, animations, color system

/components
  LoadingScreen    — Animated coffee loading screen
  Navbar           — Floating pill navbar with scroll behavior
  HeroSection      — Fullscreen cinematic hero
  MoodStrip        — Animated marquee strip
  AboutSection     — Split layout about section
  MenuSection      — Book flip interactive menu (17 pages)
  GallerySection   — Filterable gallery with lightbox
  WhySection       — Feature cards on dark background
  CommunitySection — Collage storytelling section
  TestimonialSection — Review cards
  CtaSection       — Full-bleed CTA with background image
  VisitSection     — Location, hours, contact info + map
  Footer           — Warm moss-green footer
  MobileBottomBar  — Sticky bottom bar for mobile

/public/images
  logo.jpg         — Brand logo (also used as favicon)
  /menu            — 17 menu images (book flip)
  /gallery         — 9 gallery images (Instagram screenshots)
```

## Key Features
- 🔄 **Book Flip Menu** — Smooth page-turn animation for the full 17-page menu
- 📸 **Interactive Gallery** — Filter by mood, click to open lightbox
- ⚡ **Loading Screen** — Animated coffee cup with rotating subtitles
- 📱 **Mobile Bottom Bar** — Menu / Maps / WhatsApp sticky bar
- 🌿 **Brand Colors** — Full moss-green & warm cream design system
- 🗺️ **Google Maps Embed** — Live location map
- 🔍 **Local SEO** — Metadata optimized for Jogja coffee search

## Info
- **Address:** Jl. Ngeksigondo No.54, Kotagede, Yogyakarta 55172
- **Hours:** 15.00 – 00.00 (Every day)
- **Instagram:** @sisiselatancoffee
- **Rating:** 4.7 ⭐ (600+ reviews)
