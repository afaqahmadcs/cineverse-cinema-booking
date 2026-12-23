# CineVerse — Cinema Ticket Booking & Management Platform

CineVerse is a dark, cinematic React web application for discovering movies, booking cinema tickets (priced in **PKR / Rs**), and managing screens, showtimes, bookings, and customers through a dedicated admin console.

## Tech Stack

- **React 18** (JavaScript)
- **Vite 6**
- **Tailwind CSS v3.4** + `@tailwindcss/forms`
- **React Router DOM v6**
- **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Environment Variables

Copy `.env.example` to `.env` when backend services are added later:

```bash
cp .env.example .env
```

> Supabase and backend APIs are **not connected** yet.

## Project Structure

```text
cineverse/
├── public/assets/
│   ├── avatars/            # Customer & admin avatar assets
│   ├── branding/           # Original CineVerse brand mark SVG
│   └── movies/             # Verified 16:9 movie artwork
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/         # Logo, Button, Badge, Input, Select, Modal, ConfirmDialog, etc.
│   │   ├── customer/       # HeroBanner, MovieCard, MovieCarousel, MovieQuickViewModal
│   │   └── admin/          # Planned admin components
│   ├── data/               # Static movie catalog (PKR pricing)
│   ├── hooks/
│   ├── context/
│   ├── layouts/            # CustomerLayout, AuthLayout, AdminLayout
│   ├── pages/
│   │   ├── customer/       # 8 customer pages (HomePage implemented; remaining routes stubbed)
│   │   └── admin/          # 6 core admin modules + Add/Edit Movie + Coming Soon Settings
│   ├── routes/             # AppRoutes & routePaths constants
│   ├── services/           # Reserved for future backend integration
│   ├── utils/              # PKR currency, duration, date & className helpers
│   ├── App.jsx
│   └── main.jsx
├── tailwind.config.js      # CineVerse design tokens (#141414, #181818, #E50914, VIP gold)
└── vite.config.js
```

## Current Status

- **Completed:** Foundation setup, design tokens, reusable common components, Customer/Auth/Admin layouts, all planned routes, local verified 16:9 movie assets, and the **Home Page** (`/`).
- **Upcoming:** Movies Listing, Movie Details, Seat Selection, Checkout, Booking Confirmation, Authentication UI, My Bookings, and Admin Suite modules.
- **Note:** `public/assets/movies/desert-mirage.svg` is a temporary 16:9 atmospheric vector placeholder pending a photorealistic still. `trailerUrl` fields remain empty until verified trailer links are provided.
