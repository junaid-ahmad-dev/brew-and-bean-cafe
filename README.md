# Brew & Bean Cafe

A modern, responsive single-page cafe website concept for Brew & Bean, a fictional neighbourhood cafe in Lucknow. The project was created as part of a web-development portfolio and focuses on warm visual design, accessible navigation and practical customer-facing interactions.

## Features

- Responsive layouts for mobile, tablet and desktop
- Filterable cafe menu with structured product data
- Frontend enquiry UI with transparent non-submission behaviour
- Number-free WhatsApp sharing integration
- Google Maps location and directions for Hazratganj, Lucknow
- Accessible mobile navigation and subtle progressive animations

## Tech Stack

- Astro
- TypeScript
- Tailwind CSS
- Minimal vanilla JavaScript
- Lucide Astro icons

## Setup

```bash
npm install
npm run dev
npm run build
npm run preview
```

The development server prints the local URL after `npm run dev`. The production build is generated in `dist/`, which is intentionally excluded from version control.

## Editing Content

- Menu categories and products live in `src/data/menu.ts`.
- Gallery images live in `src/data/menu.ts`.
- Contact details are in `src/components/VisitUs.astro`, `src/components/Footer.astro` and `src/components/WhatsAppButton.astro`.
- SEO metadata and structured data live in `src/layouts/Layout.astro`.
- Images currently use royalty-free remote URLs and can be replaced with files in `public/images/`.

## Notes

The enquiry interface is intentionally frontend-only. It never claims that a message was delivered to a backend service.
