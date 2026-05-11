# Ronsho

A Nigerian bespoke fashion marketplace that connects customers with skilled tailors and fabric sellers across the country.

## What is Ronsho?

Ronsho makes it easy to discover and book local tailors, browse fabric options, and shop ready-made fashion — all in one place. The platform is built around the richness of Nigerian fashion culture, giving artisans a digital storefront and giving customers the confidence to order bespoke clothing online.

### Core features

- **Tailor discovery** — Browse verified tailors by location, specialty, and rating
- **Tailor profiles** — View portfolios, pricing, turnaround times, and customer reviews
- **Fabric marketplace** — Explore fabrics by type, colour, and price per yard
- **Smart search** — Filter across tailors and fabrics simultaneously
- **Bookings** — Request fittings and place orders directly through the platform

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Backend | Node.js + Express + TypeScript |
| Database / Auth | Supabase (PostgreSQL) |

## Project structure

```
ronsho-complete/
├── client/          # Vite + React frontend (port 3000)
│   └── src/
│       ├── pages/       # Home, Search, Tailors, TailorProfile, Fabrics
│       ├── components/  # Layout, cards, search, UI primitives
│       └── lib/         # Supabase client, mock data, utilities
├── server/          # Express API (port 4000)
│   └── src/
│       └── routes/      # products, tailors, fabrics, search, bookings
└── supabase/
    └── schema.sql   # Full PostgreSQL schema
```

## Getting started

### Prerequisites
- Node.js 18+
- A [Supabase](https://supabase.com) project

### 1. Clone the repo

```bash
git clone https://github.com/Dave1604/ronsho.git
cd ronsho
```

### 2. Configure environment variables

**client/.env**
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**server/.env**
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
PORT=4000
```

### 3. Run the database schema

In your Supabase dashboard, open the SQL editor and run `supabase/schema.sql`.

### 4. Start the servers

```bash
# Terminal 1 — API server
cd server && npm install && npm run dev

# Terminal 2 — Frontend
cd client && npm install && npm run dev
```

The app will be available at **http://localhost:3000**.

## Design tokens

| Token | Value |
|-------|-------|
| Primary yellow | `#FFC015` |
| Dark background | `#191917` |
| Dark section | `#0d0d0d` |
| Border | `#e8e8e4` |

## License

MIT
