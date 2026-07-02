# AluminAiry — Next.js

A Next.js (App Router) rebuild of the AluminAiry site, preserving the exact 2026 theme design and all animations from the original WordPress theme.

## What's included

- **Pages:** Home, Technology, Mission, Investors, Contact, News (listing + individual posts)
- **Animations (ported 1:1 from the original `theme.js` / `style.css`):**
  - Lightning-bolt intro overlay (runs once per session)
  - Header scroll/blur effect
  - Infinite stats ticker
  - Hero fade-up sequence + pulsing badge dot
  - Scroll-reveal (IntersectionObserver)
  - FAQ accordion
  - Smooth anchor scrolling
  - Counter animation helper (`data-count`)
- **Forms:** Contact and Recycle, submitting to API routes (`/api/contact`, `/api/recycle`) with honeypot spam protection
- All original theme images under `public/images/`

## Requirements

- Node.js 18.17+ (or 20+)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.jsx            Root layout: fonts, header, footer, overlays
  globals.css           Full theme stylesheet (ported from style.css) + fonts
  page.jsx              Home (front-page.php)
  technology/page.jsx
  mission/page.jsx
  investors/page.jsx
  contact/page.jsx
  news/page.jsx         News listing (index.php)
  news/[slug]/page.jsx  Single post (single.php)
  api/contact/route.js  Contact form handler
  api/recycle/route.js  Recycle form handler
components/             Header, Footer, LightningOverlay, ScrollEffects, FaqList, forms, etc.
lib/content.js          All site copy & data (was ACF fields) — edit here
public/images/          Theme images
```

## Editing content

All text and structured data live in `lib/content.js` (the equivalent of the original
ACF fields). News posts are an array there as well — add objects to `posts` to publish.

## Wiring up the forms

The API routes currently log submissions to the server console. To actually deliver
them, add an email provider (Resend, SendGrid, Nodemailer, etc.) or a database write
inside `app/api/contact/route.js` and `app/api/recycle/route.js` where the `TODO`
comments are, and set the relevant credentials as environment variables.

## Notes

- Fonts (Bebas Neue, Rajdhani, DM Sans) are loaded via Google Fonts `@import` in
  `globals.css`, matching the original theme.
- The design CSS is a near-verbatim port of the WordPress theme's `style.css`, so the
  look is identical down to the CSS variables, glows, and breakpoints.
