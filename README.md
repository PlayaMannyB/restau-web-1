# Lasa Kitchen — Contemporary Filipino & Wood-Fired Dining

A responsive restaurant showcase and table reservation web application built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Radix UI**, and **Leaflet (MapTiler)**.

## Features

- **Interactive Seasonal Menu**: Category filtering (`Breakfast & Pastry`, `Mains`, `Desserts`), expandable tasting list, Philippine Peso (`₱`) pricing, and an accessible dish-detail modal with key ingredients.
- **Stateful Table Reservations**: Client-side booking validation, past-date blocking, Metro Manila branch selection, dinner seating time slots, and `localStorage` persistence (`LK-XXXX` confirmation codes with modify/cancel actions).
- **Metro Manila Interactive Map**: Leaflet map powered by MapTiler Streets (with CartoDB fallback), floating branch quick-switcher (`Makati`, `Taguig`, `Quezon City`), smooth `flyTo` transitions, and popup booking shortcuts.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

## Environment Variables

- `NEXT_PUBLIC_MAPTILER_KEY` — Optional MapTiler API key for `streets-v2` tiles (falls back to CartoDB light tiles when omitted).
