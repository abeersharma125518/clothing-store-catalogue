# KAIRO — Uncommon essentials

A complete, original fashion storefront for a fictional Indian streetwear label. Built as a portfolio-grade demo with a premium editorial design, a real product catalogue, and a working cash-on-delivery checkout flow.

## Live demo

**Temporary public link:** https://licence-super-northeast-biol.trycloudflare.com

> This link is served from this computer through a Cloudflare quick tunnel. It works while the local server and tunnel are running. The address changes if the tunnel restarts. To share again later, double-click `share-online.cmd`.

## What's included

- Homepage, shop with filtering/sorting, collections, journal, about and contact pages
- Product cards, quick view, product detail gallery, colour/size variants, size guide, accordions and related products
- Search overlay and search results page
- Cart drawer, full cart page, promo codes, wishlist and a device-local account area
- Checkout with server-side price and stock validation, order confirmation and order history
- Information and legal pages: shipping, returns/refunds, size guide, FAQs, privacy, terms
- Responsive from 320px, accessible focus management, empty/error/loading states and toasts
- SEO metadata, Open Graph tags, JSON-LD, sitemap and robots rules

## Tech stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Zod for request validation
- No heavy state or animation libraries

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

Quality checks:

```bash
npm run lint
npm run typecheck
```

## Share it online

### Quick temporary link (no account)

Double-click `share-online.cmd`. It starts the production server if needed, opens a Cloudflare tunnel, copies the public link to your clipboard and keeps sharing until you close the window.

### Permanent link (Vercel)

1. Create a free account at https://vercel.com
2. Create a deploy token at https://vercel.com/account/tokens
3. From this folder, run:

```bash
npx vercel deploy --prod --yes
```

The site's canonical URL and sitemap resolve automatically from Vercel's environment. No secrets are required for the demo.

## Environment variables

Only optional values are needed. Copy `.env.example` to `.env.local` if you want to override them.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for canonical links and sitemap. Auto-detected on Vercel. |
| `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` | Reserved for a future online-payment integration. Not used today. |

## Demo limitations

- Checkout is **cash on delivery only**. No payment is taken and no real order is sent anywhere.
- Orders, the demo account, cart and wishlist are stored only in the visitor's browser.
- The contact form is validated and acknowledged with a reference, but it is not connected to a live inbox.
- Newsletter signups are validated but not persisted.
- Online payments are intentionally disabled until a real, server-verified provider is configured.

## Project structure

```
src/
  app/            routes, layouts, API handlers, sitemap and robots
  components/     home, product, cart, checkout, layout and UI components
  lib/            catalogue, pricing, schemas, brand and content data
  styles + fonts  Tailwind tokens and next/font setup
```
