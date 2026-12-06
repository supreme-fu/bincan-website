# BINCAN Commercial Refrigeration — Global Official Website

Official global English website for **Guangzhou Bincan Refrigeration Equipment Co., Ltd.** (`BINCAN`), built with **Next.js 15 (App Router)**, **TypeScript**, and **Tailwind CSS v4**, configured for zero-server global static export (`out/`).

## Quick Start

```bash
npm install
npm run dev      # Local development at http://localhost:3000
npm run build    # Type-check & generate static production bundle in ./out
```

## Updating Contact Details, Email, WhatsApp, or Form Webhook

Edit a single file: `src/data/site.ts`

- `contact.email` — Global export sales email (`bincan_ice_maker@163.com`)
- `contact.phone` / `contact.whatsapp` — Direct factory telephone & WhatsApp Business (`+86 131 1276 6692`)
- `social.facebook` — Official Facebook page URL
- `contact.inquiryWebhookUrl` — Optional Formspree / Cloudflare Worker / CRM endpoint for live JSON POST submissions (built-in WhatsApp, Email, and clipboard RFQ dispatch works out of the box without a backend)

## Updating Products & Specifications

All 6 categories and 17 equipment series live in `src/data/products.ts`.  
All 4 turnkey beverage bar systems (`3.0m` – `5.3m`), ice shapes, and store installation cases live in `src/data/solutions.ts`.

## Global Deployment (Cloudflare Pages / Vercel)

1. **Cloudflare Pages (Recommended for global + China access)**:
   - Connect your Git repo (or upload `./out` directly via Wrangler / Dashboard).
   - Build command: `npm run build`
   - Build output directory: `out`
2. **Vercel**:
   - Import the repo; Vercel automatically detects Next.js and deploys globally on its Edge CDN.
