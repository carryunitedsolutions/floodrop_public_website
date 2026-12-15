# Floodrop Public Website

Public-facing product website built with Next.js, TypeScript and Tailwind CSS.
It currently presents Floodrop Parcel. Future-product website cards remain commented out until their public release.

No backend or API is connected. The route preview is a frontend-only interaction.

## Routes and structure

- `/` — public homepage assembled from `components/home/*`
- `/parcel` — dedicated Floodrop Parcel product route
- `components/layout/*` — shared header, footer, logo and navigation
- `components/parcel/*` — Parcel-specific presentation components

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## App store redirect

The `/get-started` route detects Android and iOS browsers and opens the matching app listing when its URL is configured. Set these build-time environment variables when the listings are published:

- `NEXT_PUBLIC_FLOODROP_PLAY_STORE_URL` — exact Google Play listing URL
- `NEXT_PUBLIC_FLOODROP_APP_STORE_URL` — exact Apple App Store listing URL

Until then, the route shows a short availability message instead of sending visitors to an unverified store listing. Desktop visitors can choose either store once the URLs are configured.
# floodrop_public_website
