-- BAZZR initial schema — run in Supabase SQL editor or CLI
-- After migrate, set DEMO_MODE=false on API and configure keys.

create type public.user_role as enum ('shopper', 'store_owner', 'admin', 'super_admin');
create type public.store_status as enum ('pending', 'approved', 'rejected', 'inactive');
create type public.subscription_tier as enum ('free', 'spotlight', 'amplify');

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role public.user_role not null default 'shopper',
  full_name text,
  phone text,
  city text default 'Mysore',
  area text,
  created_at timestamptz default now()
);

create table public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  slug text unique not null,
  name text not null,
  location text not null,
  categories text[] not null default '{}',
  bio text,
  open_hours text,
  whatsapp_e164 text,
  status public.store_status not null default 'pending',
  subscription_tier public.subscription_tier not null default 'free',
  trial_ends_at timestamptz,
  logo_url text,
  cover_url text,
  flagged_inactive boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table public.offers (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  title text not null,
  discount_type text not null,
  min_spend numeric,
  expires_at timestamptz not null,
  active boolean not null default true,
  created_at timestamptz default now()
);

create table public.catalog_items (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  image_url text not null,
  product_type text,
  price_range text,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table public.homepage_banners (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references public.stores(id) on delete set null,
  headline text not null,
  subline text,
  gradient_key text default 'b1',
  active boolean default true,
  sort_order int default 0,
  created_at timestamptz default now()
);

create table public.visit_intents (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  shopper_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now()
);

create table public.wishlist_stores (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  shopper_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (store_id, shopper_id)
);

create table public.alert_subscriptions (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  shopper_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz default now(),
  unique (store_id, shopper_id)
);

create table public.analytics_offer_views (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  offer_id uuid references public.offers(id) on delete set null,
  shopper_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

create table public.analytics_catalog_taps (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  catalog_id uuid references public.catalog_items(id) on delete set null,
  shopper_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.stores enable row level security;
alter table public.offers enable row level security;
alter table public.catalog_items enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.visit_intents enable row level security;
alter table public.wishlist_stores enable row level security;
alter table public.alert_subscriptions enable row level security;

-- Public read for approved stores
create policy "stores_public_read" on public.stores
  for select using (status = 'approved');

create policy "offers_public_read" on public.offers
  for select using (
    exists (select 1 from public.stores s where s.id = store_id and s.status = 'approved')
  );

create policy "catalog_public_read" on public.catalog_items
  for select using (
    exists (select 1 from public.stores s where s.id = store_id and s.status = 'approved')
  );

create policy "banners_public_read" on public.homepage_banners
  for select using (active = true);

-- Profiles: users manage own
create policy "profiles_self" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- Intents: insert own
create policy "visit_insert_self" on public.visit_intents
  for insert with check (auth.uid() = shopper_id);

create policy "wishlist_insert_self" on public.wishlist_stores
  for insert with check (auth.uid() = shopper_id);

create policy "alerts_insert_self" on public.alert_subscriptions
  for insert with check (auth.uid() = shopper_id);

-- Store owners: full access to own store rows (simplified; use service role from API for writes in MVP)
create policy "stores_owner_read" on public.stores
  for select using (owner_id = auth.uid());

create policy "offers_owner_read" on public.offers
  for select using (
    exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
  );

comment on table public.stores is 'BAZZR store directory';
