-- BAZZR production schema (extends 001_init.sql)
-- Run after 001_init.sql in Supabase SQL editor

-- ---------------------------------------------------------------------------
-- Cities
-- ---------------------------------------------------------------------------
create table if not exists public.cities (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  state text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.cities (name, slug, state) values
  ('Mysore', 'mysore', 'Karnataka')
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Subscription records (billing placeholder)
-- ---------------------------------------------------------------------------
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  tier public.subscription_tier not null default 'free',
  status text not null default 'active' check (status in ('active', 'past_due', 'cancelled', 'trialing')),
  trial_ends_at timestamptz,
  current_period_end timestamptz,
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (store_id)
);

-- ---------------------------------------------------------------------------
-- Scheduled drops
-- ---------------------------------------------------------------------------
create table if not exists public.drops (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  name text not null,
  description text,
  starts_at timestamptz not null,
  notify_subscribers boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_drops_store_starts on public.drops (store_id, starts_at);

-- ---------------------------------------------------------------------------
-- Unified shopper events (intent system)
-- ---------------------------------------------------------------------------
create type public.shopper_event_type as enum (
  'planning_to_visit',
  'wishlist_save',
  'offer_view',
  'catalog_click',
  'alert_subscribe'
);

create table if not exists public.shopper_events (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  shopper_id uuid references public.profiles(id) on delete set null,
  event_type public.shopper_event_type not null,
  offer_id uuid references public.offers(id) on delete set null,
  catalog_id uuid references public.catalog_items(id) on delete set null,
  metadata jsonb default '{}',
  created_at timestamptz not null default now()
);

create index if not exists idx_shopper_events_store_created on public.shopper_events (store_id, created_at desc);
create index if not exists idx_shopper_events_type on public.shopper_events (store_id, event_type, created_at desc);

-- ---------------------------------------------------------------------------
-- Notifications (store → shopper, WhatsApp placeholder)
-- ---------------------------------------------------------------------------
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  message text not null,
  channel text not null default 'in_app' check (channel in ('in_app', 'whatsapp', 'push')),
  recipient_count int default 0,
  status text not null default 'sent' check (status in ('draft', 'queued', 'sent', 'failed')),
  sent_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Admin audit log
-- ---------------------------------------------------------------------------
create table if not exists public.admin_actions (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid not null references public.profiles(id) on delete cascade,
  action text not null,
  target_type text not null,
  target_id uuid,
  payload jsonb default '{}',
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_actions_created on public.admin_actions (created_at desc);

-- ---------------------------------------------------------------------------
-- Store onboarding fields
-- ---------------------------------------------------------------------------
alter table public.stores add column if not exists city_id uuid references public.cities(id);
alter table public.stores add column if not exists gst_or_trade_name text;
alter table public.profiles add column if not exists avatar_url text;
alter table public.profiles add column if not exists alert_preferences jsonb default '{"email": true, "whatsapp": false}';
alter table public.profiles add column if not exists updated_at timestamptz default now();

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists idx_stores_status on public.stores (status) where status = 'approved';
create index if not exists idx_stores_slug on public.stores (slug);
create index if not exists idx_stores_city on public.stores (city_id);
create index if not exists idx_offers_store_active on public.offers (store_id, active, expires_at);
create index if not exists idx_catalog_store on public.catalog_items (store_id, sort_order);
create index if not exists idx_visit_intents_store on public.visit_intents (store_id, created_at desc);
create index if not exists idx_wishlist_shopper on public.wishlist_stores (shopper_id);

-- ---------------------------------------------------------------------------
-- Auto-create profile on signup
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'shopper')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists stores_updated_at on public.stores;
create trigger stores_updated_at before update on public.stores
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Tier limits (used by RLS / app layer)
-- ---------------------------------------------------------------------------
create or replace function public.tier_offer_limit(t public.subscription_tier)
returns int language sql immutable as $$
  select case t when 'free' then 3 when 'spotlight' then 10 else 999999 end;
$$;

create or replace function public.tier_catalog_limit(t public.subscription_tier)
returns int language sql immutable as $$
  select case t when 'free' then 20 when 'spotlight' then 100 else 999999 end;
$$;

-- ---------------------------------------------------------------------------
-- RLS: new tables
-- ---------------------------------------------------------------------------
alter table public.cities enable row level security;
alter table public.subscriptions enable row level security;
alter table public.drops enable row level security;
alter table public.shopper_events enable row level security;
alter table public.notifications enable row level security;
alter table public.admin_actions enable row level security;

create policy "cities_public_read" on public.cities for select using (active = true);

create policy "subscriptions_owner_read" on public.subscriptions
  for select using (
    exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
  );

create policy "drops_public_read" on public.drops for select using (
  exists (select 1 from public.stores s where s.id = store_id and s.status = 'approved')
);

create policy "drops_owner_all" on public.drops for all using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
) with check (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
);

create policy "shopper_events_insert" on public.shopper_events
  for insert with check (
    shopper_id is null or shopper_id = auth.uid()
  );

create policy "shopper_events_store_owner_read" on public.shopper_events
  for select using (
    exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
  );

create policy "notifications_owner_all" on public.notifications for all using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
) with check (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
);

-- Admin policies (role check via profiles)
create policy "admin_stores_all" on public.stores for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'super_admin'))
);

create policy "admin_actions_insert" on public.admin_actions
  for insert with check (
    exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'super_admin'))
  );

create policy "admin_actions_read" on public.admin_actions for select using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'super_admin'))
);

-- Store owner write policies
create policy "stores_owner_update" on public.stores for update using (owner_id = auth.uid());

create policy "offers_owner_all" on public.offers for all using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
) with check (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
);

create policy "catalog_owner_all" on public.catalog_items for all using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
) with check (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
);

create policy "wishlist_self_all" on public.wishlist_stores for all using (shopper_id = auth.uid());
create policy "alerts_self_all" on public.alert_subscriptions for all using (shopper_id = auth.uid());
create policy "visit_self_read" on public.visit_intents for select using (shopper_id = auth.uid());

-- Storage bucket (run in dashboard or via API): catalog-images, store-assets
-- insert into storage.buckets (id, name, public) values ('catalog-images', 'catalog-images', true);
