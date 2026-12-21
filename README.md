# ShopeeFood Redesign — Mobile UI Showcase

[![Live demo](https://img.shields.io/badge/live%20demo-shopeefood--showcase.vercel.app-F15736)](https://shopeefood-showcase.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-ShopeeFood--Redesign-191412?logo=github)](https://github.com/ichsanzakariya/ShopeeFood-Redesign)

A static showcase website for a 30-screen ShopeeFood-style mobile redesign, exported from Figma and built as a fast, dependency-free site.

🔗 **Live demo:** https://shopeefood-showcase.vercel.app

![ShopeeFood UI Showcase preview](og.jpg)

## What's inside

- **30 mobile screens** across **5 flows**, exported from Figma as optimised WebP images
- **Flow cards** for Home & Discovery, Restaurants & Menu, Cart & Checkout, Orders & Support, and Account — each jumps straight into the matching screens
- **Filterable gallery** grouped by flow
- **Full-screen lightbox** with keyboard (←/→/Esc) and swipe navigation
- **Design language** section: palette, typography, reusable patterns
- **Share button** with copy-to-clipboard, Open Graph / Twitter preview image, favicon
- Fully responsive, no build step, no tracking, no external JS dependencies

## The flows

| # | Flow | Screens |
|---|------|---------|
| 01 | Home & Discovery | 14 |
| 02 | Restaurants & Menu | 6 |
| 03 | Cart & Checkout | 2 |
| 04 | Orders, Tracking & Support | 6 |
| 05 | Account & Notifications | 2 |

## Project structure

```
index.html          Markup and sections
styles.css          Design tokens, layout, animations, responsive rules
app.js              Filters, lightbox, reveal animations, share button
screens.js          Screen metadata (title, description, category, dimensions)
assets/screens/     The 30 exported WebP screens
favicon.svg         App icon
og.jpg              1200×630 social preview image
```

## Run locally

It is a pure static site — open `index.html` directly, or serve the folder:

```bash
npx serve .
```

## Deploy

Pushes to the `main` branch auto-deploy to Vercel via the linked GitHub integration.

Manual deploy:

```bash
vercel deploy --prod
```

## Source design

Original Figma file: https://www.figma.com/design/tinasPZQOAZGjm2rfiYyJd/Untitled

## Disclaimer

Independent UI/UX concept study. ShopeeFood and Shopee are trademarks of their respective owners; this showcase is not affiliated with or endorsed by them.
