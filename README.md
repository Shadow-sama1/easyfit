# Eazy Fit

Production-ready Nuxt 3 fitness studio landing page with SSR, SEO, lead capture and WhatsApp CTAs.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Environment

- `RESEND_API_KEY`: Resend API key
- `LEAD_TO_EMAIL`: Recipient address for enquiries
- `NUXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number in digits-only international format
- `NUXT_PUBLIC_SITE_URL`: Canonical site URL

Lead submissions are logged in development when no email provider is configured.

## Build and deploy

```bash
npm run build
npm run preview
npm run generate
```

Deploy with Vercel's Nuxt preset and add the environment variables in the Vercel dashboard.

## Editable placeholders

Replace `/public/logo.svg`, `/public/preloader.png`, `/public/og-image.svg` and the hero image URL.
Update `/app/data/*.ts`, WhatsApp number, address, domain, social links, prices and timetable.
