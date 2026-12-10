# Ihtisham Perfumes — Production-Optimized Luxury Fragrance Showroom (v3)

**Brand:** Ihtisham Perfumes  
**Owner / Concierge:** Muhammad Ihtisham  
**WhatsApp:** +923439425487  
**Email:** mihtishamkhan66@gmail.com  

## What Changed in v3 (QA & Performance Audit)
- **55× Faster Image Loading:** All 9 perfume images converted from 15.8 MB raw JPEGs into crisp 800×1000 Retina WebP (`274 KB` total) plus dedicated 160×200 WebP thumbnails (`20 KB` total) for the bottom dock, cart, wishlist, and search.
- **Smart Preloading & Lazy Loading:** Active hero bottle uses `fetchPriority="high"`, adjacent worlds preload silently, and below-the-fold collection cards use `loading="lazy"`.
- **Vercel Production Config:** Added immutable 1-year `Cache-Control` headers for `/images/*` and `/assets/*`, security headers, vendor chunk splitting in `vite.config.js`, SVG favicon, Open Graph metadata, `robots.txt`, and `sitemap.xml`.
- **UX, Accessibility & QA Fixes:** Reduced-motion support (`prefers-reduced-motion`), WebGL particle pausing when offscreen/hidden, keyboard arrow guard while typing or inside modals, Escape/backdrop modal closing, form validation, empty-search states, ErrorBoundary, and Back-to-Top button.

## Local Development & Vercel Deploy
```bash
npm install
npm run dev
npm run build
```
Push to GitHub or import into Vercel—Vercel automatically detects Vite and deploys `dist/`.
