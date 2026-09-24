# SONARA — Sound, Sculpted.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vite.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)](https://tailwindcss.com)

> **SONARA** is an open-source, editorial frontend concept website for a fictional luxury electroacoustic headphone brand. Built with a "Sound, sculpted" creative direction, featuring oversized typography, thin borders, intentional negative space, responsive editorial layouts, interactive shopping-bag persistence, and a real-time Web Audio API harmonic sound preview.

---

## 🎨 Creative Direction & Tokens

* **Near-Black Background**: `#101112`
* **Charcoal Surfaces**: `#1C1E20`
* **Elevated Surfaces**: `#24272A`
* **Thin Borders**: `#2E3236`
* **Warm White Text**: `#F1F0EA`
* **Muted Silver Secondary Text**: `#ADB2B6`
* **Restrained Electric Lime Accent**: `#D9F279`

Design tokens are strictly centralized in [`src/styles/tokens.ts`](src/styles/tokens.ts).

---

## 🚀 Key Features

* **Editorial Hero Composition**:
  * Minimal `SONARA` wordmark and compact navigation.
  * Massive editorial headline: *"Sound without limits."*
  * Dominant isolated flagship headphone render overlapping headline negative space.
  * Restrained technical callouts (40mm Beryllium Transducer, 28dB Passive Isolation).
  * Real-time finish selector updating the product render dynamically.
  * Recomposed cleanly for mobile screens with zero clipping.
* **Sound Synthesizer Lab**:
  * Dynamic in-browser harmonic drone generated via Web Audio API.
  * User-initiated only (**never autoplays**).
  * Interactive volume slider, mute toggle, and dynamic animated level meters.
  * Clear explanatory note confirming it is a sample harmonic preview rather than a hardware simulation.
* **Interactive Shopping Bag Drawer**:
  * Item finish identity tracking (retains finish colorway and image).
  * Quantity increment/decrement/removal with animated line totals and subtotal calculation.
  * Accessible modal focus trap and keyboard `Escape` handler.
  * Resilient `localStorage` persistence that gracefully recovers from corrupted states.
  * Simulated order flow that explicitly clarifies no real payment credentials are taken.
* **Acoustic Matrix Comparison**:
  * Side-by-side spec comparison across up to three models.
  * Dynamic addition and removal of models.
  * Full table comparing drivers, THD, impedance, materials, and weight.
  * Usable with horizontal scrolling on mobile viewports.
* **Collection Filter & Search Pipeline**:
  * Real-time search across model names, materials, and acoustic design.
  * Category filtering (`Over-Ear`, `Open-Back`, `Wireless`).
  * Sorting (Featured, Price: Low to High, Price: High to Low, Alphabetical).
  * Clear filters button and dedicated empty states.
* **Product Detail Exploration**:
  * High-resolution image gallery with interactive thumbnail switching.
  * Matching finish selectors tied to specific photograph assets.
  * Laboratory measurement tables.
  * Related products recommendations.
* **Brand Story & Manifesto**:
  * Detailed architectural philosophy on acoustic mass, CNC aluminum milling, and repairable magnetic ergonomics.

---

## 📂 Project Architecture

```
SONARA/
├── public/
│   ├── favicon.svg               # Geometric electroacoustic favicon
│   └── images/
│       └── products/             # High-res local product photography & details
├── src/
│   ├── components/
│   │   ├── bag/
│   │   │   └── BagDrawer.tsx     # Accessible shopping drawer & order preview
│   │   ├── common/
│   │   │   ├── AudioExperienceSection.tsx  # Web Audio API harmonic player
│   │   │   ├── FaqSection.tsx              # Accordion FAQ
│   │   │   ├── ProductCard.tsx             # Editorial card with compare trigger
│   │   │   └── ScrollToTop.tsx             # Route restoration
│   │   ├── hero/
│   │   │   └── EditorialHero.tsx           # Defining hero composition
│   │   └── layout/
│   │       ├── Footer.tsx                  # Brand disclaimer & MIT info
│   │       └── Navbar.tsx                  # Wordmark, links, bag counter
│   ├── data/
│   │   └── products.ts           # Typed product catalog & brand story
│   ├── pages/
│   │   ├── AboutPage.tsx         # Brand story & architectural manifesto
│   │   ├── CollectionPage.tsx    # Search, filter, and sort catalog
│   │   ├── ComparePage.tsx       # Up-to-3 model comparison matrix
│   │   ├── HomePage.tsx          # 8-section editorial homepage
│   │   ├── NotFoundPage.tsx      # 404 recovery page
│   │   └── ProductDetailPage.tsx # Image gallery, specs table & buy box
│   ├── styles/
│   │   └── tokens.ts             # Centralized design tokens
│   ├── types/
│   │   └── product.ts            # Strict TypeScript interfaces
│   ├── utils/
│   │   ├── audioEngine.ts        # Pure Web Audio synthesizer
│   │   ├── storage.ts            # Safe localStorage cart & compare state
│   │   ├── storage.test.ts       # Vitest behavior & calculation tests
│   │   ├── StoreContext.tsx      # Provider
│   │   ├── StoreContextInstance.ts # Context object
│   │   └── useStore.ts           # Consumption hook
│   ├── App.tsx                   # Routing shell
│   ├── index.css                 # Tailwind v4 import & tokens
│   └── main.tsx                  # React 19 root
├── ATTRIBUTION.md                # Asset & IP licensing disclosure
├── LICENSE                       # MIT License
└── vite.config.ts                # Vite + Tailwind + Vitest jsdom config
```

---

## 🛠️ Getting Started

### Prerequisites

* **Node.js**: v18.0.0 or later (Tested on Node v24.12.0)
* **npm**: v9.0.0 or later

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/sonara-headphones.git
cd sonara-headphones

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Running Behavior & Unit Tests

```bash
npm test
```

Verifies shopping bag calculations, finish differentiation, zero-quantity deletion, corrupted storage fallback, and comparison matrix caps.

### Production Build & Linting

```bash
# Type check and production bundle
npm run build

# Fast code analysis
npm run lint

# Preview production build locally
npm run preview
```

---

## 🌐 Static Deployment Guide (SPA Fallbacks)

Because SONARA uses client-side routing via `react-router-dom`, all deep links (e.g., `/collection`, `/products/sonara-one`, `/compare`) must redirect to `index.html` on static hosts.

### Vercel
Add a `vercel.json` file in the root:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify
Add a `_redirects` file in `public/`:
```
/*    /index.html   200
```

### Cloudflare Pages
Add a `_routes.json` or configure single-page app fallback rule to `/index.html`.

### GitHub Pages
Deploy using `vite-plugin-gh-pages` or configure an `index.html` copy as `404.html`.

---

## ⚠️ Demo Limitations & Disclaimer

* **Concept Brand**: SONARA is a fictional design and engineering portfolio concept created to demonstrate high-standard frontend craftsmanship.
* **No Real Transactions**: The checkout button is an in-browser simulation. No credit card details, addresses, or personal information are collected or processed.
* **Acoustic Audio Generator**: The audio preview uses real-time Web Audio API harmonic synthesis; it is intended as an interactive sound design element and does not demonstrate actual physical headphone response.

---

## 📜 License

Original code and architecture are released under the [MIT License](LICENSE).
For third-party font, icon, and asset details, see [ATTRIBUTION.md](ATTRIBUTION.md).
#   s o n a r a _ f r o n t e n d  
 