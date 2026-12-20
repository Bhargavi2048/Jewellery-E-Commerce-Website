# Violette — Haute Joaillerie & Quiet Luxury Atelier

A front-end e-commerce showcase for **Violette**, a Parisian fine jewellery maison crafted in pure semantic **HTML5**, modern **CSS3**, and **vanilla JavaScript**—zero frameworks, build tools, or backend required.

> **Live UI Concept:** Quiet luxury, generous whitespace, editorial serif typography, bespoke studio imagery, and GPU-composited motion (`transform` & `opacity`).

---

## Visual Identity & Design Tokens

| Role | Token | Hex |
| :--- | :--- | :--- |
| **Page Background** | Pearl | `#F7F3FB` |
| **Cards & Marquee** | Lilac Mist | `#D9CCF0` |
| **Headings, Body & Dark Sections** | Aubergine | `#2A1745` |
| **Links, Hover States & Badges** | Amethyst | `#6B4BA1` |
| **Metallic Hairlines, Sparkles & Accents** | Rose Gold | `#C9956B` |

- **Typography:** [`Cormorant Garamond`](https://fonts.google.com/specimen/Cormorant+Garamond) (`300` / `400` + italic emphasis, hero display `clamp(56px, 8vw, 112px)`) paired with [`Jost`](https://fonts.google.com/specimen/Jost) (`300` / `400`, uppercase tracked labels at `0.2em`).
- **Accessibility:** WCAG AA aubergine-on-pearl contrast, visible `:focus-visible` rings, skip-to-content navigation, `aria-label` / `aria-live` support, and full `@media (prefers-reduced-motion: reduce)` handling.

---

## Page Architecture (10 Sections)

1. **Announcement Bar** — Insured courier, 30-day atelier returns, and ethical sourcing highlights.
2. **Sticky Glass Navbar** — Centered italic *Violette* mark with faceted gem SVG, desktop/mobile navigation drawer, and live badged **Search**, **Likes**, and **Shopping Bag** dialogs.
3. **Split Hero Stage** — Staggered fade-and-rise headline with a 7s sweeping rose-gold gradient word (*Luminous*), diagonal light-sweep pill buttons, drifting blurred lilac blobs, rotating dotted orbital rings, 4 staggered 4-point sparkles, scroll parallax, and an **Atelier Sketch ↔ Studio Photo** toggle.
4. **Infinite Marquee Strip** — Smoothly scrolling maison signatures separated by `✦` (pauses on hover/focus).
5. **Shop by Category** — Four arch-top cards (*Rings*, *Pendants*, *Earrings*, *Bangles*) displaying studio photography; clicking any category filters the collection grid and scrolls cleanly into view.
6. **Filterable Signature Creations (10 Pieces)** — Interactive category pill bar (*All*, *Rings*, *Pendants*, *Earrings*, *Bangles*, *Liked*) with `document.startViewTransition` filtering, 10px card lift, macro hover crossfade, and direct card Like toggles.
7. **The Four Cs (*Gemmological Guide*)** — Full-width Aubergine section pairing an interactive real round brilliant-cut diamond macro photograph (`gemmology-diamond.jpg`) with plain-language **Cut**, **Colour**, **Clarity**, and **Carat** tabs.
8. **Bespoke Bridal Banner & Stone Studio** — Rounded lilac panel launching an interactive **Bespoke Stone Studio** modal (`#bridalModal`) with live SVG cut/hue/setting customization (*Oval / Pear / Emerald / Cushion* × *Lavender Amethyst / Royal Violet / Aubergine Spinel / D–F Diamond* × *Cathedral / Pavé Halo*) and private appointment confirmation.
9. **La Lettre Violette Newsletter** — Pill-shaped subscription form with client-side email validation and polite status feedback.
10. **Atelier Footer** — Four-column Aubergine footer separated by a rose-gold hairline gradient divider.

---

## Interactive Commerce UI Flows

- **Product Detail Modal (`#productModal`):** Clicking any product card opens full specifications (**Cost**, **Colour**, **Metal**, **Gemstone**, **Cut & Carat**, **Clarity & Origin**), **Studio View / Macro Detail** zoom, **Tone Light** undertone preview swatches, expandable **Atelier Provenance Passport**, size/length selector, **Add to Cart**, **Buy Now**, **Add to Likes**, and **Pair in the Atelier** cross-category suggestions.
- **Atelier Shopping Bag (`#bagDialog`):** Live quantity `− / +` controls, item removal, subtotal calculation, and a simulated private acquisition checkout flow (`localStorage` backed).
- **Saved Likes (`#likesDialog`):** Synced across product cards, the detail modal, and the *Liked* filter tab, with one-click **Add to Cart** and **Details**.
- **Top-Layer Custom Cursor:** Desktop-only fine-pointer rose-gold cursor with a pooled 14-node sparkle trail, promoted via `popover="manual"` so it renders cleanly above open `<dialog>` modals.

---

## Project Structure

```text
violette/
├── index.html                    # Semantic markup, SVG gradients & modals
├── styles.css                    # Design tokens, responsive layout & 60fps animations
├── script.js                     # Catalog, filtering, modals, cart/likes & motion
├── README.md                     # Project documentation
└── images/
    ├── bangle-aurore.jpg         # Aurore Bypass Bangle
    ├── bangle-vendome.jpg        # Vendôme Baguette Bangle
    ├── earrings-celeste.jpg      # Céleste Linear Drops
    ├── earrings-etoile.jpg       # Étoile Huggie Drops
    ├── gemmology-diamond.jpg     # Round Brilliant-Cut Diamond macro (The Four Cs)
    ├── pendant-croissant.jpg     # Croissant Halo Medallion
    ├── pendant-fleur.jpg         # Fleur de Nuit Collar
    ├── pendant-lumiere.jpg       # Lumière Pear Drop
    ├── ring-clemence.jpg         # Clémence Emerald Ring
    ├── ring-serenite.jpg         # Sérénité Solitaire
    └── ring-vesper.jpg           # Vesper Cushion Signet
```

---

## Quick Start

No build step or package installation is needed:

1. Open the `violette/` folder.
2. Double-click `index.html` to launch it in any modern browser (Chrome, Edge, Safari, or Firefox).
   *(Optional: serve locally with `npx serve .` or `python -m http.server` for View Transitions and font caching over `http://localhost`.)*

---

## Developer

Designed & developed by **Bhargavi N**.
