-- BAZZR backend seed (run after migrations)
-- Requires at least one auth user; replace UUIDs after signup.

-- Example store owner profile (link to auth.users id after signup)
-- insert into public.profiles (id, role, full_name, phone, city)
-- values ('00000000-0000-0000-0000-000000000001', 'store_owner', 'Demo Owner', '+919876543210', 'Mysore');

-- insert into public.stores (owner_id, slug, name, location, categories, bio, status, subscription_tier, is_verified, is_active)
-- values (
--   '00000000-0000-0000-0000-000000000001',
--   'demo-boutique',
--   'Demo Boutique',
--   'Mysore',
--   array['Ethnic', 'Casual'],
--   'Independent fashion store in Mysore.',
--   'approved',
--   'spotlight',
--   true,
--   true
-- );

-- Plan limits reference (enforced in app layer):
-- free: 3 offers, 20 catalog items
-- spotlight: 10 offers, 100 catalog items, drop calendar
-- amplify: unlimited offers/catalog, campaigns, notifications
