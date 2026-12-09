# Kadence Architecture & Interiors Website

Official web application for **Kadence Architecture & Interiors**, an architecture and interior design practice based in Hyderabad, Telangana, India, led by Certified Architect & Founder **Sathwika Gande**.

## Overview

Built as a full-screen `100vh` pinned 3D parallax editorial presentation driven by native scroll and GSAP ScrollTrigger on desktop/laptop viewports (`>= 1024px`), transitioning cleanly into a touch-friendly responsive editorial flow on tablet and mobile viewports (`<= 1023px`).

All architectural and interior visuals displayed in the **Projects** and **Design Inspiration** sections are transparently marked as **Conceptual Design Inspiration / Reference** and do not represent completed Kadence client projects.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Animation:** GSAP 3 (`ScrollTrigger`)
- **Icons:** Lucide React + custom monochrome SVG icons
- **Styling:** Modular CSS architecture with custom design tokens and strict monochrome palette (`#545454`, `#242424`, `#858585`, `#E5E5E5`, `#FFFFFF`)

## Key Features

- **Fixed Monochrome Navigation:** Adapts cleanly across `transparent`, `white`, and `charcoal` section themes with uncropped brand logo assets (`Kadence | Architecture & Interiors`), accessible mobile drawer, and deterministic scroll targets.
- **Full-Screen Pinned 3D Parallax (`>= 1024px`):** Slow, scrub-interpolated scene transitions across 12 curated sections (`Home`, `About`, `Philosophy`, `Projects`, `Services`, `Inspiration`, `Design Approach`, `Founder`, `FAQ`, `Dialogue CTA`, `Contact`, `Footer`) with `prefers-reduced-motion` support.
- **Conceptual Exploration Grids:** Equal 3-column desktop editorial grids (`Projects` & `Design Inspiration`) with `4:3` image framing, category filtering, desktop spread toggles, and keyboard-accessible lightboxes.
- **Interactive Service Pillars & Design Process:** Clickable `01 Architecture` / `02 Interior Design` / `03 Turnkey Solutions` pillars paired with a 4-stage `Discover -> Conceptualise -> Refine -> Deliver` timeline.
- **Validated Enquiry Form:** Client-side validation for all required brief fields with configurable backend POST endpoint (`VITE_CONTACT_ENDPOINT`) and a transparent `mailto:` + clipboard copy fallback when no backend relay is configured.
- **Technical & Local SEO:** Canonical metadata, Open Graph & Twitter tags, SVG favicon, `robots.txt`, `sitemap.xml`, and JSON-LD structured data (`Organization`, `Person`, `ProfessionalService`, `WebSite`, `WebPage`, `BreadcrumbList`, and `FAQPage`).

## Local Development

Prerequisites: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env.local` if connecting a form relay service:

| Variable | Required | Description |
|---|---|---|
| `VITE_CONTACT_ENDPOINT` | Optional | HTTPS endpoint accepting JSON POST enquiry payloads. If omitted, validated submissions present direct `mailto:` and copy-to-clipboard dispatch options. |

## Directory Structure

```text
├── public/
│   ├── fonts/               # Local font files directory (when supplied)
│   ├── images/              # Optimised local .webp architectural photography
│   ├── favicon.svg          # Monochrome geometric SVG favicon
│   ├── robots.txt           # Crawler directives
│   └── sitemap.xml          # XML sitemap
├── src/
│   ├── assets/              # Official light & dark transparent Kadence logos
│   ├── components/          # Section components and colocated stylesheets
│   ├── data/                # Central studio copy, SEO FAQ data & image mappings
│   ├── hooks/               # GSAP ScrollTrigger pinned 3D animation engine
│   ├── styles/              # Design tokens, global utilities & 100vh stage rules
│   ├── App.tsx              # Root composition & right progress indicator rail
│   └── main.tsx             # React mount entrypoint
├── index.html               # HTML shell, SEO tags & Schema.org JSON-LD graph
├── vercel.json              # Vercel SPA rewrites & static asset headers
├── LICENSE.md               # Proprietary copyright terms
└── package.json             # Project dependencies and build scripts
```

## Vercel Deployment Settings

Configured for standard Vite deployment:

- **Framework Preset:** `Vite`
- **Install Command:** `npm install`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **GitHub Repository:** `https://github.com/anutechsoft2024-droid/kadence-architecture-website`

## Contact

- **Studio:** Kadence Architecture & Interiors (`Hyderabad, Telangana, India`)
- **Phone:** `+91 92814 16613`
- **Email:** `kadencearchitects@gmail.com`
- **Instagram:** [@kadence.architects](https://www.instagram.com/kadence.architects/)
