<h1 align="center">LinkVault</h1>

<p align="center">
  <strong>One link for every affiliate. Commission from every region.</strong><br />
  The storefront for influencers — a modern alternative to kit.co.
</p>

---

## Why LinkVault

Creators recommend products all day, but link-in-bio tools leave money on the
table: a single affiliate link only pays out in one country. When a follower in
Germany clicks a US Amazon link, that sale earns the creator **nothing**.

LinkVault fixes this. Add a product once, attach an affiliate link **per
region**, and LinkVault's smart geo-routing sends every visitor to the link that
actually pays commission where they shop. Built as a sibling product to
[InvoiceFlow](https://github.com/gafaraleshe/InvoiceFlow) under the Gaffy
Studios product line.

## Features

| | |
|---|---|
| 🌍 **Commission from every region** | Visitors are matched to a regional affiliate link by country (Vercel/Cloudflare geo headers), falling back to a worldwide default. |
| 🔗 **Any affiliate network** | Amazon Associates, Impact, CJ, ShareASale, Awin, LTK, or a plain direct link — mix any network on any product. |
| 🗂️ **Curated collections** | Group products into shoppable kits, each with its own clean public page and Open Graph image. |
| 📊 **Click analytics** | Per-product and per-collection click tracking, including which countries your audience buys from. |
| 🎨 **Beautiful storefronts** | A fast, responsive public profile at `linkvault.app/<username>`. |
| 🔐 **Passwordless auth** | Magic-link and Google sign-in via Supabase Auth. |

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript, React 19 |
| Styling | Tailwind CSS v4 (violet-accented design system) |
| Auth | Supabase Auth (`@supabase/ssr`) |
| Database | PostgreSQL via Drizzle ORM |
| Geo-routing | Edge middleware + CDN country headers |
| UI | Framer Motion, lucide-react, Recharts, dnd-kit |

## Getting Started

### Prerequisites

- Node.js 20+
- A PostgreSQL database
- A Supabase project (for authentication)

### Setup

```bash
pnpm install

# Create .env.local (see Environment Variables below)

# Push the Drizzle schema to your database
npx drizzle-kit push

# Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment Variables

Create a `.env.local` file in the project root:

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key |
| `NEXT_PUBLIC_APP_URL` | No | Public base URL (defaults to `http://localhost:3000`) |

## How geo-routing works

1. Edge **middleware** (`middleware.ts`) reads the visitor's country from CDN
   headers (`x-vercel-ip-country`, `cf-ipcountry`, …) and stores it in a
   short-lived `visitor-country` cookie.
2. When a visitor clicks a product, `GET /api/click/[productId]` looks up the
   affiliate links for that product and picks the best match:
   **exact region → `default` region → first available** (`src/lib/geo.ts`).
3. The click is logged (country, referrer, user-agent) and the visitor is
   redirected to the matching affiliate URL.

## Data model

`users` → `collections` → `products` → `affiliateLinks` (one per region), with a
`clicks` table for analytics. See `src/lib/db/schema.ts`.

## License

© Gaffy Studios Ltd. Built for creators.
