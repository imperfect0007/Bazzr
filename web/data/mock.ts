import type { Banner, CatalogItem, Offer, StoreCard, StoreDetail } from "@/lib/types";

const now = Date.now();
const day = 864e5;

export const CATEGORIES = [
  "All",
  "Ethnic",
  "Streetwear",
  "Fusion",
  "Formals",
  "Accessories",
  "Denim",
  "Occasion",
];

export const LOCALITIES = ["All areas", "Saraswathipuram", "Gokulam", "Nazarbad", "VV Mohalla", "Kuvempunagar"];

export const STORES: StoreDetail[] = [
  {
    id: "bacha-pride",
    slug: "bacha-pride",
    name: "Bacha Pride",
    location: "Saraswathipuram",
    categories: ["Ethnic", "Occasion"],
    bio: "Lehengas, sarees & occasion wear curated for Mysore's celebrations.",
    open_hours: "10:00–20:30 · Tue–Sun",
    whatsapp_e164: "919876543210",
    cover_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&h=640&fit=crop",
    offers: [
      {
        id: "o1",
        title: "30% off above ₹30,000",
        discount_type: "percent",
        min_spend: 30000,
        expires_at: new Date(now + 5 * day).toISOString(),
        active: true,
      },
      {
        id: "o1b",
        title: "Bridal consultation — complimentary",
        discount_type: "service",
        min_spend: null,
        expires_at: new Date(now + 12 * day).toISOString(),
        active: true,
      },
    ],
    catalog: [
      { id: "c1", store_id: "bacha-pride", image_url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=800&fit=crop", product_type: "Lehenga", price_range: "₹18k–₹45k" },
      { id: "c2", store_id: "bacha-pride", image_url: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=800&fit=crop", product_type: "Saree", price_range: "₹8k–₹22k" },
      { id: "c3", store_id: "bacha-pride", image_url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=800&fit=crop", product_type: "Anarkali", price_range: "₹12k–₹28k" },
      { id: "c4", store_id: "bacha-pride", image_url: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop", product_type: "Dupatta", price_range: "₹2k–₹6k" },
    ],
  },
  {
    id: "wynntribe",
    slug: "wynntribe",
    name: "WynnTribe",
    location: "Gokulam",
    categories: ["Streetwear"],
    bio: "Graphic tees & limited drops — DM to grab your size before they're gone.",
    open_hours: "12:00–21:00 · Daily",
    whatsapp_e164: "919812345678",
    cover_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&h=640&fit=crop",
    offers: [
      {
        id: "o2",
        title: "Graphic Tees ₹450",
        discount_type: "fixed_price",
        min_spend: null,
        expires_at: new Date(now + 3 * day).toISOString(),
        active: true,
      },
    ],
    catalog: [
      { id: "c5", store_id: "wynntribe", image_url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop", product_type: "Tee", price_range: "₹450–₹799" },
      { id: "c6", store_id: "wynntribe", image_url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop", product_type: "Hoodie", price_range: "₹1.2k–₹1.8k" },
      { id: "c7", store_id: "wynntribe", image_url: "https://images.unsplash.com/photo-1620799140408-edc6dcb086d8?w=600&h=800&fit=crop", product_type: "Cap", price_range: "₹399–₹599" },
    ],
  },
  {
    id: "nazarbad-atelier",
    slug: "nazarbad-atelier",
    name: "Nazarbad Atelier",
    location: "Nazarbad",
    categories: ["Fusion", "Formals"],
    bio: "Fusion cuts and everyday formals for the modern Mysore wardrobe.",
    open_hours: "11:00–20:00 · Mon–Sat",
    whatsapp_e164: "919700000001",
    cover_url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=640&fit=crop",
    offers: [
      {
        id: "o3",
        title: "2-piece sets from ₹4,999",
        discount_type: "bundle",
        min_spend: 4999,
        expires_at: new Date(now + 9 * day).toISOString(),
        active: true,
      },
    ],
    catalog: [
      { id: "c8", store_id: "nazarbad-atelier", image_url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=800&fit=crop", product_type: "Co-ord", price_range: "₹4k–₹9k" },
      { id: "c9", store_id: "nazarbad-atelier", image_url: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop", product_type: "Blazer", price_range: "₹6k–₹14k" },
    ],
  },
  {
    id: "loom-lane",
    slug: "loom-lane",
    name: "Loom Lane",
    location: "VV Mohalla",
    categories: ["Ethnic", "Accessories"],
    bio: "Handloom sarees, stoles, and artisan accessories from Karnataka weavers.",
    open_hours: "10:30–19:30 · Tue–Sun",
    whatsapp_e164: "919611122233",
    cover_url: "https://images.unsplash.com/photo-1617629632576-98bfc1a64434?w=1200&h=640&fit=crop",
    offers: [],
    catalog: [
      { id: "c10", store_id: "loom-lane", image_url: "https://images.unsplash.com/photo-1617629632576-98bfc1a64434?w=600&h=800&fit=crop", product_type: "Saree", price_range: "₹3k–₹18k" },
      { id: "c11", store_id: "loom-lane", image_url: "https://images.unsplash.com/photo-1601925260368-ae0393032?w=600&h=800&fit=crop", product_type: "Stole", price_range: "₹800–₹2.5k" },
    ],
  },
  {
    id: "denim-district",
    slug: "denim-district",
    name: "Denim District",
    location: "Kuvempunagar",
    categories: ["Denim", "Streetwear"],
    bio: "Premium denim, jackets, and casual essentials for every season.",
    open_hours: "11:00–21:00 · Daily",
    whatsapp_e164: "919744455566",
    cover_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=640&fit=crop",
    offers: [
      {
        id: "o4",
        title: "Buy 2 jeans — 20% off",
        discount_type: "percent",
        min_spend: null,
        expires_at: new Date(now + 6 * day).toISOString(),
        active: true,
      },
    ],
    catalog: [
      { id: "c12", store_id: "denim-district", image_url: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop", product_type: "Jeans", price_range: "₹1.5k–₹3.5k" },
      { id: "c13", store_id: "denim-district", image_url: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&h=800&fit=crop", product_type: "Jacket", price_range: "₹2.5k–₹5k" },
    ],
  },
  {
    id: "silhouette-studio",
    slug: "silhouette-studio",
    name: "Silhouette Studio",
    location: "Gokulam",
    categories: ["Formals", "Occasion"],
    bio: "Tailored formals and occasion wear with in-store fittings.",
    open_hours: "10:00–20:00 · Mon–Sat",
    whatsapp_e164: "919855566677",
    cover_url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&h=640&fit=crop",
    offers: [
      {
        id: "o5",
        title: "Free alterations on suits",
        discount_type: "service",
        min_spend: 15000,
        expires_at: new Date(now + 14 * day).toISOString(),
        active: true,
      },
    ],
    catalog: [
      { id: "c14", store_id: "silhouette-studio", image_url: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop", product_type: "Suit", price_range: "₹15k–₹45k" },
    ],
  },
];

export const BANNERS: Banner[] = [
  { id: "b1", store_id: "bacha-pride", headline: "30% off above ₹30,000", subline: "Eid collection — limited period", gradient: "b1", store_name: "Bacha Pride", store_slug: "bacha-pride", category: "Ethnic" },
  { id: "b2", store_id: "wynntribe", headline: "Graphic Tees ₹450", subline: "Drop 01 — DM to order", gradient: "b2", store_name: "WynnTribe", store_slug: "wynntribe", category: "Streetwear" },
  { id: "b3", store_id: "denim-district", headline: "Buy 2 jeans — 20% off", subline: "Weekend special", gradient: "b3", store_name: "Denim District", store_slug: "denim-district", category: "Denim" },
  { id: "b4", store_id: "nazarbad-atelier", headline: "Sets from ₹4,999", subline: "Fusion formals edit", gradient: "b4", store_name: "Nazarbad Atelier", store_slug: "nazarbad-atelier", category: "Fusion" },
];

export const TESTIMONIALS = [
  { quote: "We saw three visit intents before noon on our first weekend live.", name: "Priya · Bacha Pride" },
  { quote: "Finally a window that feels as considered as our racks.", name: "Ray · WynnTribe" },
  { quote: "Discovery without marketplace clutter — that's the point.", name: "Aisha · Pilot partner" },
];

export const TRENDING_COLLECTIONS = [
  { id: "t1", title: "Festive Ethnic", subtitle: "12 stores · Mysore", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&h=500&fit=crop", count: 48 },
  { id: "t2", title: "Street Drop", subtitle: "Limited runs", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=500&fit=crop", count: 23 },
  { id: "t3", title: "Office Edit", subtitle: "Formals & fusion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=500&fit=crop", count: 31 },
];

export function getStoreCards(): StoreCard[] {
  return STORES.map(({ offers, catalog, ...s }) => ({ ...s, offers }));
}

export function getStoreBySlug(slug: string): StoreDetail | undefined {
  return STORES.find((s) => s.slug === slug);
}

export const WISHLIST_SLUGS = ["bacha-pride", "wynntribe", "silhouette-studio"];

export const SHOPPER_ACTIVITY = [
  { id: "a1", type: "visit", store: "Bacha Pride", time: "2 hours ago" },
  { id: "a2", type: "wishlist", store: "WynnTribe", time: "Yesterday" },
  { id: "a3", type: "alert", store: "Denim District", time: "2 days ago" },
  { id: "a4", type: "catalog", store: "Nazarbad Atelier", time: "3 days ago" },
];

export const DASHBOARD_STATS = {
  visit_intents_7d: 47,
  wishlist_7d: 23,
  offer_views_7d: 312,
  catalog_taps_7d: 89,
  alert_subscribers_7d: 18,
};

export const DASHBOARD_INTENTS = [
  { id: "i1", type: "visit", label: "Planning to visit", time: "12 min ago" },
  { id: "i2", type: "wishlist", label: "Saved store", time: "34 min ago" },
  { id: "i3", type: "alert", label: "Subscribed to alerts", time: "1 hr ago" },
  { id: "i4", type: "visit", label: "Planning to visit", time: "2 hr ago" },
  { id: "i5", type: "catalog", label: "Catalog tap", time: "3 hr ago" },
];

export const DASHBOARD_DROPS = [
  { id: "d1", name: "Summer Graphic Drop", starts_at: new Date(now + 4 * day).toISOString() },
  { id: "d2", name: "Festive Preview", starts_at: new Date(now + 11 * day).toISOString() },
];

export const ADMIN_OVERVIEW = {
  pending_stores: 3,
  approved_stores: 24,
  shoppers: 1842,
  visit_intents_total: 4291,
  revenue_mrr: 89400,
};

export const ADMIN_STORES = [
  { id: "s1", name: "Nazarbad Atelier", slug: "nazarbad-atelier", location: "Nazarbad", status: "pending", subscription_tier: "free" },
  { id: "s2", name: "Silk Route", slug: "silk-route", location: "VV Mohalla", status: "pending", subscription_tier: "free" },
  { id: "s3", name: "Bacha Pride", slug: "bacha-pride", location: "Saraswathipuram", status: "approved", subscription_tier: "spotlight" },
  { id: "s4", name: "WynnTribe", slug: "wynntribe", location: "Gokulam", status: "approved", subscription_tier: "amplify" },
];

export const ADMIN_USERS = [
  { id: "u1", name: "Ananya Rao", email: "ananya@email.com", role: "shopper", city: "Mysore" },
  { id: "u2", name: "Karthik M", email: "karthik@email.com", role: "store_owner", city: "Mysore" },
  { id: "u3", name: "Admin User", email: "admin@bazzr.in", role: "admin", city: "Mysore" },
];

export const SUBSCRIPTION_PLANS = [
  { id: "free", name: "Free", price: 0, offers: 3, catalog: 20, drops: false, alerts: false },
  { id: "spotlight", name: "Spotlight", price: 1499, offers: 10, catalog: 100, drops: true, alerts: false },
  { id: "amplify", name: "Amplify", price: 3999, offers: 999, catalog: 999, drops: true, alerts: true },
];
