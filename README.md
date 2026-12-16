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

The `/get-started` route detects Android and iOS browsers and opens the matching app listing. The published Android listing is linked directly. Set this build-time environment variable when the iOS listing is published:

- `NEXT_PUBLIC_FLOODROP_APP_STORE_URL` — exact Apple App Store listing URL

Until then, iOS visitors see a short availability message. Desktop visitors can open the Google Play listing and will also see the App Store option once it is configured.
# floodrop_public_website
