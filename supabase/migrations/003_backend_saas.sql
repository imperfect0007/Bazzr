-- BAZZR SaaS backend schema (extends 001 + 002)
-- Run after 002_production.sql

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.store_member_role as enum ('owner', 'manager', 'staff');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.offer_status as enum ('draft', 'active', 'paused', 'expired', 'archived');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.alert_channel as enum ('whatsapp', 'email', 'push');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.campaign_status as enum ('draft', 'scheduled', 'sending', 'sent', 'failed', 'cancelled');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.delivery_status as enum ('queued', 'sent', 'delivered', 'failed', 'opened', 'clicked');
exception when duplicate_object then null;
end $$;

-- Extend shopper events
alter type public.shopper_event_type add value if not exists 'storefront_view';
alter type public.shopper_event_type add value if not exists 'offer_click';
alter type public.shopper_event_type add value if not exists 'catalog_view';
alter type public.shopper_event_type add value if not exists 'alert_open';

-- ---------------------------------------------------------------------------
-- Store extensions
-- ---------------------------------------------------------------------------
alter table public.stores add column if not exists email text;
alter table public.stores add column if not exists address text;
alter table public.stores add column if not exists locality text;
alter table public.stores add column if not exists open_hours_json jsonb default '{}';
alter table public.stores add column if not exists is_verified boolean not null default false;
alter table public.stores add column if not exists is_active boolean not null default true;

-- ---------------------------------------------------------------------------
-- Store members (multi-user access)
-- ---------------------------------------------------------------------------
create table if not exists public.store_members (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.store_member_role not null default 'staff',
  invited_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (store_id, user_id)
);

create index if not exists idx_store_members_user on public.store_members (user_id);
create index if not exists idx_store_members_store on public.store_members (store_id);

-- ---------------------------------------------------------------------------
-- Offer extensions
-- ---------------------------------------------------------------------------
alter table public.offers add column if not exists description text;
alter table public.offers add column if not exists discount_value numeric;
alter table public.offers add column if not exists banner_image text;
alter table public.offers add column if not exists start_date timestamptz default now();
alter table public.offers add column if not exists status public.offer_status default 'active';
alter table public.offers add column if not exists created_by uuid references public.profiles(id) on delete set null;
alter table public.offers add column if not exists view_count int not null default 0;
alter table public.offers add column if not exists click_count int not null default 0;
alter table public.offers add column if not exists updated_at timestamptz default now();

-- ---------------------------------------------------------------------------
-- Catalog extensions
-- ---------------------------------------------------------------------------
alter table public.catalog_items add column if not exists title text;
alter table public.catalog_items add column if not exists description text;
alter table public.catalog_items add column if not exists category text;
alter table public.catalog_items add column if not exists price numeric;
alter table public.catalog_items add column if not exists tags text[] default '{}';
alter table public.catalog_items add column if not exists is_featured boolean not null default false;
alter table public.catalog_items add column if not exists view_count int not null default 0;
alter table public.catalog_items add column if not exists updated_at timestamptz default now();

-- ---------------------------------------------------------------------------
-- Visit intent source
-- ---------------------------------------------------------------------------
alter table public.visit_intents add column if not exists source text default 'store_page'
  check (source in ('homepage', 'store_page', 'campaign', 'search'));

-- ---------------------------------------------------------------------------
-- Wishlist items (catalog-level)
-- ---------------------------------------------------------------------------
create table if not exists public.wishlist_items (
  id uuid primary key default gen_random_uuid(),
  shopper_id uuid not null references public.profiles(id) on delete cascade,
  store_id uuid not null references public.stores(id) on delete cascade,
  catalog_item_id uuid references public.catalog_items(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (shopper_id, store_id, catalog_item_id)
);

create index if not exists idx_wishlist_items_shopper on public.wishlist_items (shopper_id);

-- ---------------------------------------------------------------------------
-- Alert channel
-- ---------------------------------------------------------------------------
alter table public.alert_subscriptions add column if not exists channel public.alert_channel default 'email';
alter table public.alert_subscriptions add column if not exists is_active boolean not null default true;

-- ---------------------------------------------------------------------------
-- Campaigns
-- ---------------------------------------------------------------------------
create table if not exists public.campaigns (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  title text not null,
  message text not null,
  channel public.alert_channel not null default 'whatsapp',
  scheduled_at timestamptz,
  sent_at timestamptz,
  status public.campaign_status not null default 'draft',
  audience_filter_json jsonb not null default '{}',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_campaigns_store_status on public.campaigns (store_id, status, scheduled_at);

-- ---------------------------------------------------------------------------
-- Notification deliveries
-- ---------------------------------------------------------------------------
create table if not exists public.notification_deliveries (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references public.campaigns(id) on delete cascade,
  shopper_id uuid references public.profiles(id) on delete set null,
  channel public.alert_channel not null,
  status public.delivery_status not null default 'queued',
  delivered_at timestamptz,
  opened_at timestamptz,
  clicked_at timestamptz,
  error_message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_notification_deliveries_campaign on public.notification_deliveries (campaign_id, status);

-- ---------------------------------------------------------------------------
-- Event deduplication (rate limit / debounce)
-- ---------------------------------------------------------------------------
create table if not exists public.event_dedup (
  id uuid primary key default gen_random_uuid(),
  dedup_key text not null,
  store_id uuid not null references public.stores(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (dedup_key)
);

create index if not exists idx_event_dedup_created on public.event_dedup (created_at);

-- ---------------------------------------------------------------------------
-- Analytics daily rollup (cached summaries)
-- ---------------------------------------------------------------------------
create table if not exists public.analytics_daily (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  day date not null,
  visit_intents int not null default 0,
  wishlist_saves int not null default 0,
  offer_views int not null default 0,
  offer_clicks int not null default 0,
  catalog_views int not null default 0,
  catalog_clicks int not null default 0,
  alert_subscribes int not null default 0,
  unique (store_id, day)
);

create index if not exists idx_analytics_daily_store_day on public.analytics_daily (store_id, day desc);

-- ---------------------------------------------------------------------------
-- Helper: store access (owner or member)
-- ---------------------------------------------------------------------------
create or replace function public.user_can_access_store(p_store_id uuid, p_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.stores s where s.id = p_store_id and s.owner_id = p_user_id
  ) or exists (
    select 1 from public.store_members m where m.store_id = p_store_id and m.user_id = p_user_id
  ) or exists (
    select 1 from public.profiles p where p.id = p_user_id and p.role in ('admin', 'super_admin')
  );
$$;

create or replace function public.user_can_manage_store(p_store_id uuid, p_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.stores s where s.id = p_store_id and s.owner_id = p_user_id
  ) or exists (
    select 1 from public.store_members m
    where m.store_id = p_store_id and m.user_id = p_user_id and m.role in ('owner', 'manager')
  ) or exists (
    select 1 from public.profiles p where p.id = p_user_id and p.role in ('admin', 'super_admin')
  );
$$;

-- Auto-expire offers
create or replace function public.expire_stale_offers()
returns void language plpgsql security definer set search_path = public as $$
begin
  update public.offers
  set status = 'expired', active = false
  where expires_at < now() and status in ('active', 'paused');
end;
$$;

-- Increment offer metrics
create or replace function public.increment_offer_metric(p_offer_id uuid, p_metric text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_metric = 'view' then
    update public.offers set view_count = view_count + 1 where id = p_offer_id;
  elsif p_metric = 'click' then
    update public.offers set click_count = click_count + 1 where id = p_offer_id;
  end if;
end;
$$;

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------
alter table public.store_members enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.campaigns enable row level security;
alter table public.notification_deliveries enable row level security;
alter table public.analytics_daily enable row level security;

create policy "store_members_read" on public.store_members for select using (
  public.user_can_access_store(store_id, auth.uid())
);

create policy "store_members_owner_manage" on public.store_members for all using (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
) with check (
  exists (select 1 from public.stores s where s.id = store_id and s.owner_id = auth.uid())
);

create policy "wishlist_items_self" on public.wishlist_items for all using (shopper_id = auth.uid());

create policy "campaigns_store_access" on public.campaigns for all using (
  public.user_can_manage_store(store_id, auth.uid())
) with check (
  public.user_can_manage_store(store_id, auth.uid())
);

create policy "deliveries_store_read" on public.notification_deliveries for select using (
  exists (
    select 1 from public.campaigns c
    where c.id = campaign_id and public.user_can_access_store(c.store_id, auth.uid())
  )
);

create policy "analytics_daily_store_read" on public.analytics_daily for select using (
  public.user_can_access_store(store_id, auth.uid())
);

-- Storage buckets (create via Supabase dashboard if SQL fails)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('catalog-images', 'catalog-images', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('store-assets', 'store-assets', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "catalog_images_public_read" on storage.objects for select using (bucket_id = 'catalog-images');
create policy "store_assets_public_read" on storage.objects for select using (bucket_id = 'store-assets');

create policy "catalog_images_store_upload" on storage.objects for insert with check (
  bucket_id = 'catalog-images' and auth.uid() is not null
);

create policy "store_assets_store_upload" on storage.objects for insert with check (
  bucket_id = 'store-assets' and auth.uid() is not null
);
