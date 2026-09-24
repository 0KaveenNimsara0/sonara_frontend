# SONARA — Sound, Sculpted.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vite.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC.svg)](https://tailwindcss.com)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222.svg?logo=github)](https://pages.github.com/)

> **SONARA** is an open-source, editorial frontend website concept for a fictional luxury electroacoustic headphone brand. Built with a *"Sound, sculpted"* creative direction, featuring oversized typography, thin borders, intentional negative space, responsive layouts across all viewports, interactive shopping-bag persistence, and a real-time Web Audio API harmonic sound synthesizer.

---

## 🚀 Live Demo & Publishing on GitHub Pages

This project is configured out-of-the-box for **GitHub Pages** with automated GitHub Actions CI/CD and client-side routing.

### Step-by-Step: How to Publish to GitHub Pages

1. **Initialize Git & Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "feat: initial commit for SONARA premium headphones"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO-NAME>.git
   git push -u origin main
   ```

2. **Enable GitHub Pages via Actions**:
   * Open your repository on GitHub.
   * Go to **Settings** → **Pages** (in the left sidebar).
   * Under **Build and deployment > Source**, select **GitHub Actions**.
   * That's it! The included workflow (`.github/workflows/deploy.yml`) will automatically build and publish the website.

3. **Visit Your Live Site**:
   * Your site will be live at:
     ```
     https://<YOUR-USERNAME>.github.io/<YOUR-REPO-NAME>/
     ```

---

## 🎨 Creative Direction & Design System

The visual language follows the concept **“Sound, sculpted.”**:

* **Near-Black Background**: `#101112`
* **Charcoal Surfaces**: `#1C1E20`
* **Elevated Surfaces**: `#24272A`
* **Thin Borders**: `#2E3236`
* **Warm White Typography**: `#F1F0EA`
* **Muted Silver Secondary**: `#ADB2B6`
* **Restrained Electric Lime Accent**: `#D9F279`

Design tokens are centralized in [`src/styles/tokens.ts`](src/styles/tokens.ts).

---

## 🎧 Features & Experiences

### 1. Defining Hero Composition
* Minimal **SONARA** wordmark with uppercase tracking.
* Responsive headline: **“SOUND WITHOUT LIMITS.”**
* Dominant isolated **SONARA ONE** headphone render with feather-blended transparent edges and soft floor shadow.
* **3D Layering**: The word `"WITHOUT"` sits in front of the product image, while `"SOUND"` and `"LIMITS."` sit behind it.
* **Matching Finish Selectors**: Obsidian Black & Brushed Silver switch directly to corresponding product assets.
* Restrained technical annotations (`40mm Transducer` and `Billet Aluminum Isolation`).

### 2. Synthesizer Lab / Audio Preview
* Dynamic harmonic drone generated directly in your browser using the **Web Audio API** (`src/utils/audioEngine.ts`).
* **Never autoplays** (strictly user-initiated).
* Play/pause controls, volume slider, mute toggle, and dynamic animated visualizer bars.
* Explanatory note confirming it is a client-side harmonic preview rather than a hardware simulation.

### 3. Interactive Shopping Bag Drawer
* Preserves product finish identity (retains finish name, color swatch, and asset).
* Add, remove, and adjust quantities with live line totals and subtotal calculation.
* Accessible focus trap, outside click dismissal, and `Escape` key close handler.
* Safe `localStorage` persistence that recovers gracefully from corrupted or blocked storage.
* Simulated order preview clearly stating that no real payments are taken.

### 4. Acoustic Matrix Comparison
* Select and compare up to three instruments side-by-side.
* Comprehensive spec matrix covering transducers, frequency responses, THD, impedance, materials, and weight.
* Horizontal scroll swipe indicator optimized for mobile screens.

### 5. Product Catalog & Filter Pipeline
* Real-time search by model, material, or acoustic type.
* Category filtering (`Over-Ear`, `Open-Back`, `Wireless`).
* Sorting (Featured, Price: Low to High, Price: High to Low, Alphabetical).
* Clear filters reset and empty state handling.

### 6. Product Detail Pages
* Thumbnail gallery switcher.
* Dynamic finish selector tied to high-res renders.
* Quantity selection and quick bag additions.
* Laboratory measurement specifications table.

---

## 📂 Project Architecture

```
SONARA/
├── .github/
│   └── workflows/
│       └── deploy.yml            # Automated GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg               # Geometric electroacoustic SVG favicon
│   └── images/
│       └── products/             # High-res local product photography & details
├── src/
│   ├── components/
│   │   ├── bag/
│   │   │   └── BagDrawer.tsx     # Shopping bag drawer with focus trap
│   │   ├── common/
│   │   │   ├── AudioExperienceSection.tsx  # Web Audio API harmonic player
│   │   │   ├── FaqSection.tsx              # Accordion FAQ
│   │   │   ├── ProductCard.tsx             # Editorial card with compare trigger
│   │   │   └── ScrollToTop.tsx             # Scroll position reset
│   │   ├── hero/
│   │   │   └── EditorialHero.tsx           # Defining editorial hero
│   │   └── layout/
│   │       ├── Footer.tsx                  # Disclaimer, links & MIT notice
│   │       └── Navbar.tsx                  # Wordmark, nav & bag counter
│   ├── data/
│   │   └── products.ts           # Typed product catalog & brand story
│   ├── pages/
│   │   ├── AboutPage.tsx         # Brand story & architectural manifesto
│   │   ├── CollectionPage.tsx    # Search, filter, and sort catalog
│   │   ├── ComparePage.tsx       # Up-to-3 model comparison matrix
│   │   ├── HomePage.tsx          # 8-section editorial homepage
│   │   ├── NotFoundPage.tsx      # 404 acoustic void recovery page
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
│   ├── App.tsx                   # HashRouter shell
│   ├── index.css                 # Tailwind v4 import & tokens
│   └── main.tsx                  # React 19 entry
├── ATTRIBUTION.md                # Asset & IP licensing disclosure
├── LICENSE                       # MIT License
├── README.md                     # Documentation & publishing guide
└── vite.config.ts                # Vite + Tailwind + Vitest jsdom config
```

---

## 🛠️ Local Development

### Prerequisites

* **Node.js**: v18.0.0 or later
* **npm**: v9.0.0 or later

### Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run Vitest behavior & calculation unit tests
npm test

# Run code linter
npm run lint

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## ⚠️ Demo Limitations & Disclaimer

* **Fictional Brand**: SONARA is a creative conceptual brand and frontend design demonstration.
* **No Real Orders**: The checkout button simulates an order locally in your browser. No payment credentials or addresses are collected.
* **Audio Synthesizer**: The harmonic audio player is an in-browser Web Audio API demonstration of frequency concepts, not a physical headphone sound test.

---

## 📜 License & Attribution

* Original code and architecture are released under the [MIT License](LICENSE).
* Fonts: Inter & JetBrains Mono ([SIL Open Font License](ATTRIBUTION.md)).
* Icons: Lucide React ([ISC License](ATTRIBUTION.md)).
* For full attribution of assets, see [ATTRIBUTION.md](ATTRIBUTION.md).