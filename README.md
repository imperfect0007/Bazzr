# BAZZR

Production-ready fashion discovery platform for independent retail stores. Shoppers discover local stores, browse offers and catalogs, and signal purchase intent. Store owners manage their storefront via a SaaS dashboard.

## Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| State | Zustand |
| Forms | React Hook Form + Zod |
| Backend | Supabase (PostgreSQL, Auth, Storage, Realtime) |
| Legacy API | Express (optional demo fallback) |
| Deploy | Vercel + Supabase |

## Quick start (local)

### 1. Clone & install

```bash
git clone https://github.com/imperfect0007/Bazzr.git
cd Bazzr
npm install
cd web && npm install
cd ../backend && npm install
```

### 2. Supabase project

1. Create a project at [supabase.com](https://supabase.com)
2. In **SQL Editor**, run migrations in order:
   - `supabase/migrations/001_init.sql`
   - `supabase/migrations/002_production.sql`
   - `supabase/migrations/003_backend_saas.sql`
3. Run seed data: `supabase/seed.sql` (optional: `supabase/seed_backend.sql`)
4. Enable **Google** auth provider under Authentication → Providers
5. Create storage bucket `catalog` (public read) for catalog images

### 3. Environment

Copy `web/.env.example` → `web/.env.local` and fill in Supabase keys:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
NEXT_PUBLIC_UI_ONLY=false
NEXT_PUBLIC_APP_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Set `NEXT_PUBLIC_UI_ONLY=true` to run the dashboard with mock data only (no Supabase).

Optional demo API fallback (`backend/.env`):

```env
DEMO_MODE=true
PORT=4000
```

### 4. Run

From repo root:

```bash
npm run dev
```

- Web: http://localhost:3000
- API (demo): http://localhost:4000

## Roles

| Role | Access |
|------|--------|
| `shopper` | Public site, wishlist, profile, alerts |
| `store_owner` | `/dashboard`, `/onboarding` |
| `admin` / `super_admin` | `/admin`, `/super-admin` |

Auth: Google OAuth, phone OTP, email/password.

## Key routes

### Shopper (public)
- `/` — Landing & discovery
- `/stores/[slug]` — Store detail
- `/search` — Advanced search
- `/wishlist`, `/profile`, `/alerts`

### Store owner
- `/auth/login`, `/auth/signup`
- `/onboarding` — Submit store for approval
- `/dashboard` — Analytics, offers, catalog, signals

### Admin
- `/admin` — Approve stores, moderate offers, banners
- `/super-admin` — Audit log

## Subscription tiers

| Plan | Offers | Catalog | Drops | Alerts |
|------|--------|---------|-------|--------|
| Free | 3 | 20 | — | — |
| Spotlight | 10 | 100 | ✓ | — |
| Amplify | Unlimited | Unlimited | ✓ | ✓ |

Feature gating lives in `web/lib/subscriptions/` (server enforcement + `plans.ts`).

## Store dashboard API (Next.js App Router)

All routes under `web/app/api/` — authenticated unless noted.

| Route | Methods | Purpose |
|-------|---------|---------|
| `/api/auth/session` | GET | Current user, profile, store |
| `/api/stores` | GET, PATCH | Public search + storefront update |
| `/api/offers` | GET, POST | List/create offers |
| `/api/offers/[id]` | GET, PATCH, DELETE | Offer CRUD |
| `/api/offers/[id]/[action]` | POST | pause, resume, archive, duplicate |
| `/api/catalog` | GET, POST | List/create/bulk catalog |
| `/api/catalog/[id]` | PATCH, DELETE | Catalog item CRUD |
| `/api/events` | POST | Event ingestion (auth optional) |
| `/api/analytics/overview` | GET | Funnel, CTR, daily series |
| `/api/campaigns` | GET, POST | Campaign list/create |
| `/api/campaigns/[id]/[action]` | POST | send, cancel |
| `/api/notifications` | GET, POST | Delivery log + file upload |
| `/api/subscriptions` | GET, POST | Plan status + Stripe checkout |
| `/api/subscriptions/webhook` | POST | Stripe webhooks |
| `/api/admin/stores` | GET, PATCH | Admin store moderation |
| `/api/dashboard/summary` | GET | Dashboard overview |

### Backend services

```
web/lib/
├── auth/session.ts       # Session + profile
├── rbac/guards.ts        # Store access + RBAC
├── subscriptions/        # Plan limits + Stripe gates
├── events/ingest.ts      # Event tracking + dedup
├── analytics/aggregate.ts
├── notifications/        # WhatsApp + Resend providers
├── storage/upload.ts
└── stripe/client.ts

web/services/             # Business logic layer
```

## Database

Normalized schema with RLS policies:

- `profiles`, `stores`, `store_members`, `offers`, `catalog_items`
- `visit_intents`, `wishlist_stores`, `wishlist_items`, `alert_subscriptions`
- `shopper_events` (unified intent / event logs)
- `campaigns`, `notification_deliveries`
- `subscriptions`, `drops`, `notifications`, `cities`, `admin_actions`
- `event_dedup`, `analytics_daily`

## Deploy (Vercel)

1. Import repo to Vercel, set root to `web/`
2. Add env vars from `web/.env.example`
3. Set **Site URL** in Supabase Auth settings to your Vercel domain
4. Add redirect URL: `https://your-app.vercel.app/auth/callback`

## Project structure

```
web/
├── app/              # Next.js routes
├── components/       # UI + feature components
├── hooks/            # React hooks
├── lib/              # Config, mappers, validations
├── services/         # Supabase data layer
├── store/            # Zustand stores
├── types/            # TypeScript + DB types
supabase/
├── migrations/       # SQL schema
└── seed.sql          # Demo stores (Mysore)
backend/              # Optional Express demo API
```

## WhatsApp integration

Store pages generate WhatsApp deep links from `whatsapp_e164`. A placeholder notification architecture is in `notifications` table for future API wiring.

## License

Proprietary — BAZZR.
