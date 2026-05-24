-- BAZZR seed data (run after migrations, with at least one auth user for store owner)
-- Replace OWNER_UUID with a real auth.users id after first signup

do $$
declare
  city_id uuid;
  s1 uuid;
  s2 uuid;
begin
  select id into city_id from public.cities where slug = 'mysore' limit 1;

  insert into public.stores (
    slug, name, location, categories, bio, open_hours, whatsapp_e164,
    status, subscription_tier, trial_ends_at, city_id
  ) values
    (
      'bacha-pride', 'Bacha Pride', 'Saraswathipuram', array['Ethnic'],
      'Lehengas, sarees & occasion wear curated for Mysore.',
      '10:00–20:30 · Tue–Sun', '919876543210',
      'approved', 'free', now() + interval '20 days', city_id
    ),
    (
      'wynntribe', 'WynnTribe', 'Gokulam', array['Streetwear'],
      'Graphic tees & drops — DM to grab your size.',
      '12:00–21:00 · Daily', '919812345678',
      'approved', 'spotlight', null, city_id
    ),
    (
      'nazarbad-atelier', 'Nazarbad Atelier', 'Nazarbad', array['Fusion'],
      'Fusion cuts and everyday formals.',
      '11:00–20:00', '919700000001',
      'pending', 'free', now() + interval '25 days', city_id
    )
  on conflict (slug) do nothing;

  select id into s1 from public.stores where slug = 'bacha-pride';
  select id into s2 from public.stores where slug = 'wynntribe';

  insert into public.offers (store_id, title, discount_type, min_spend, expires_at, active) values
    (s1, '30% off above ₹30,000', 'percent', 30000, now() + interval '7 days', true),
    (s2, 'Graphic Tees ₹450', 'fixed_price', null, now() + interval '14 days', true)
  on conflict do nothing;

  insert into public.catalog_items (store_id, image_url, product_type, price_range, sort_order) values
    (s1, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600', 'Lehenga', '₹18k–₹45k', 1),
    (s1, 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600', 'Saree', '₹8k–₹22k', 2),
    (s2, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600', 'Tee', '₹450–₹799', 1)
  on conflict do nothing;

  insert into public.homepage_banners (store_id, headline, subline, gradient_key, sort_order) values
    (s1, '30% off above ₹30,000', 'Eid collection — limited period', 'b1', 1),
    (s2, 'Graphic Tees ₹450', 'Drop 01 — DM to order', 'b2', 2)
  on conflict do nothing;

  insert into public.drops (store_id, name, description, starts_at) values
    (s2, 'Summer Grid Drop', '10 new graphics, in-store Saturday.', now() + interval '3 days')
  on conflict do nothing;
end $$;
