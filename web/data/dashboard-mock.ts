export type SignalType = "visit" | "wishlist" | "alert" | "offer_click" | "catalog_tap";

export type DashboardSignal = {
  id: string;
  type: SignalType;
  message: string;
  area?: string;
  score?: number;
  time: string;
  createdAt: string;
};

export type DashboardOffer = {
  id: string;
  title: string;
  description: string;
  discountType: "percent" | "fixed" | "bundle" | "service";
  discountValue: string;
  minSpend?: number;
  expiresAt: string;
  active: boolean;
  views: number;
  clicks: number;
  image?: string;
};

export type CatalogProduct = {
  id: string;
  title: string;
  category: string;
  priceRange: string;
  image: string;
  views: number;
  saves: number;
  folder?: string;
};

export type ScheduledDrop = {
  id: string;
  name: string;
  startsAt: string;
  status: "scheduled" | "live" | "completed";
  subscribers: number;
};

export const CURRENT_STORE = {
  id: "bacha-pride",
  name: "Bacha Pride",
  slug: "bacha-pride",
  tier: "spotlight" as const,
  location: "Saraswathipuram, Mysore",
  logo: null as string | null,
};

export const OVERVIEW_STATS = {
  visitIntentsToday: 12,
  visitIntentsWeek: 47,
  visitChange: 18.4,
  wishlistSaves: 23,
  wishlistChange: 12.1,
  offerViews: 312,
  offerClicks: 89,
  offerCtr: 28.5,
  subscribers: 156,
  subscriberChange: 8.2,
  revenueEstimate: 284000,
};

export const VISIT_TREND = [
  { day: "Mon", visits: 4, wishlists: 2 },
  { day: "Tue", visits: 6, wishlists: 3 },
  { day: "Wed", visits: 5, wishlists: 4 },
  { day: "Thu", visits: 8, wishlists: 5 },
  { day: "Fri", visits: 11, wishlists: 6 },
  { day: "Sat", visits: 14, wishlists: 8 },
  { day: "Sun", visits: 9, wishlists: 5 },
];

export const PEAK_HOURS = [
  { hour: "10a", value: 2 },
  { hour: "11a", value: 4 },
  { hour: "12p", value: 6 },
  { hour: "1p", value: 5 },
  { hour: "2p", value: 3 },
  { hour: "3p", value: 4 },
  { hour: "4p", value: 7 },
  { hour: "5p", value: 9 },
  { hour: "6p", value: 11 },
  { hour: "7p", value: 8 },
  { hour: "8p", value: 5 },
  { hour: "9p", value: 3 },
];

export const TOP_PRODUCTS = [
  { name: "Bridal Lehenga — Ruby", views: 142, saves: 28 },
  { name: "Silk Saree — Temple Border", views: 98, saves: 19 },
  { name: "Anarkali — Festive Gold", views: 76, saves: 14 },
  { name: "Designer Dupatta Set", views: 54, saves: 9 },
];

export const LIVE_ACTIVITY: DashboardSignal[] = [
  { id: "l1", type: "wishlist", message: "Someone saved your Bridal Collection", area: "Jayanagar", time: "2 min ago", createdAt: "2026-05-24T10:02:00Z", score: 82 },
  { id: "l2", type: "visit", message: "New visit intent — planning to visit this weekend", area: "Gokulam", time: "8 min ago", createdAt: "2026-05-24T09:56:00Z", score: 91 },
  { id: "l3", type: "alert", message: "2 users subscribed to drop alerts", time: "15 min ago", createdAt: "2026-05-24T09:49:00Z" },
  { id: "l4", type: "catalog_tap", message: "Catalog tap — Silk Saree collection", area: "VV Mohalla", time: "22 min ago", createdAt: "2026-05-24T09:42:00Z", score: 67 },
  { id: "l5", type: "offer_click", message: "Offer click — 30% off above ₹30,000", time: "34 min ago", createdAt: "2026-05-24T09:30:00Z" },
];

export const SIGNALS: DashboardSignal[] = [
  ...LIVE_ACTIVITY,
  { id: "s6", type: "visit", message: "Planning to visit for Eid shopping", area: "Nazarbad", time: "1 hr ago", createdAt: "2026-05-24T08:30:00Z", score: 88 },
  { id: "s7", type: "wishlist", message: "Saved store to wishlist", area: "Kuvempunagar", time: "2 hr ago", createdAt: "2026-05-24T07:30:00Z", score: 74 },
  { id: "s8", type: "alert", message: "Subscribed to festive drop alerts", time: "3 hr ago", createdAt: "2026-05-24T06:30:00Z" },
  { id: "s9", type: "catalog_tap", message: "Viewed Anarkali catalog", area: "Saraswathipuram", time: "4 hr ago", createdAt: "2026-05-24T05:30:00Z", score: 55 },
  { id: "s10", type: "offer_click", message: "Clicked bridal consultation offer", time: "5 hr ago", createdAt: "2026-05-24T04:30:00Z" },
];

export const OFFERS: DashboardOffer[] = [
  {
    id: "o1",
    title: "30% off above ₹30,000",
    description: "Eid collection — lehengas & sarees",
    discountType: "percent",
    discountValue: "30%",
    minSpend: 30000,
    expiresAt: "2026-05-29T23:59:00Z",
    active: true,
    views: 842,
    clicks: 124,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop",
  },
  {
    id: "o2",
    title: "Bridal consultation — complimentary",
    description: "Free styling session with purchase",
    discountType: "service",
    discountValue: "Free",
    expiresAt: "2026-06-05T23:59:00Z",
    active: true,
    views: 456,
    clicks: 67,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=400&fit=crop",
  },
  {
    id: "o3",
    title: "Festive dupatta — ₹999",
    description: "Limited artisan dupatta drop",
    discountType: "fixed",
    discountValue: "₹999",
    expiresAt: "2026-05-20T23:59:00Z",
    active: false,
    views: 1203,
    clicks: 289,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=400&fit=crop",
  },
];

export const CATALOG: CatalogProduct[] = [
  { id: "c1", title: "Bridal Lehenga — Ruby", category: "Lehenga", priceRange: "₹18k–₹45k", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&h=650&fit=crop", views: 142, saves: 28, folder: "Bridal" },
  { id: "c2", title: "Silk Saree — Temple Border", category: "Saree", priceRange: "₹8k–₹22k", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=500&h=650&fit=crop", views: 98, saves: 19, folder: "Ethnic" },
  { id: "c3", title: "Anarkali — Festive Gold", category: "Anarkali", priceRange: "₹12k–₹28k", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=650&fit=crop", views: 76, saves: 14, folder: "Festive" },
  { id: "c4", title: "Designer Dupatta Set", category: "Dupatta", priceRange: "₹2k–₹6k", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500&h=650&fit=crop", views: 54, saves: 9, folder: "Accessories" },
  { id: "c5", title: "Embroidered Kurta Set", category: "Fusion", priceRange: "₹5k–₹12k", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&h=650&fit=crop", views: 43, saves: 7, folder: "Fusion" },
  { id: "c6", title: "Occasion Gown — Emerald", category: "Gown", priceRange: "₹15k–₹35k", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=650&fit=crop", views: 38, saves: 11, folder: "Bridal" },
];

export const DROPS: ScheduledDrop[] = [
  { id: "d1", name: "Eid Festive Preview", startsAt: "2026-05-28T10:00:00Z", status: "scheduled", subscribers: 89 },
  { id: "d2", name: "Monsoon Silk Edit", startsAt: "2026-06-10T10:00:00Z", status: "scheduled", subscribers: 45 },
  { id: "d3", name: "Bridal Week Launch", startsAt: "2026-05-15T10:00:00Z", status: "completed", subscribers: 112 },
];

export const ANALYTICS_TRAFFIC = VISIT_TREND.map((d) => ({ ...d, engagement: d.visits + d.wishlists * 2 }));

export const FUNNEL_DATA = [
  { stage: "Store views", value: 1240 },
  { stage: "Catalog taps", value: 456 },
  { stage: "Offer clicks", value: 189 },
  { stage: "Visit intents", value: 47 },
  { stage: "Wishlist saves", value: 23 },
];

export const CATEGORY_PERF = [
  { name: "Lehenga", value: 38 },
  { name: "Saree", value: 28 },
  { name: "Anarkali", value: 18 },
  { name: "Dupatta", value: 10 },
  { name: "Fusion", value: 6 },
];

export const SUBSCRIPTION_PLANS = [
  { id: "free", name: "Free", price: 0, offers: 3, catalog: 20, drops: false, alerts: false },
  { id: "spotlight", name: "Spotlight", price: 1499, offers: 10, catalog: 100, drops: true, alerts: false },
  { id: "amplify", name: "Amplify", price: 3999, offers: 999, catalog: 999, drops: true, alerts: true },
];

export const SUBSCRIPTION_USAGE = {
  offers: { used: 2, limit: 10 },
  catalog: { used: 6, limit: 100 },
  subscribers: { used: 156, limit: 500 },
};

export const NOTIFICATION_TEMPLATES = [
  { id: "t1", name: "New drop alert", preview: "🎉 New festive collection just dropped at Bacha Pride!" },
  { id: "t2", name: "Offer reminder", preview: "⏰ Last 48 hours — 30% off above ₹30,000" },
  { id: "t3", name: "Visit invite", preview: "We'd love to see you this weekend — new arrivals in store." },
];

export const TEAM_MEMBERS = [
  { id: "m1", name: "Priya Sharma", role: "Owner", email: "priya@bachapride.in" },
  { id: "m2", name: "Raj Kumar", role: "Manager", email: "raj@bachapride.in" },
];

export const COMMAND_ACTIONS = [
  { id: "create-offer", label: "Create offer", shortcut: "O", href: "/dashboard/offers" },
  { id: "upload-product", label: "Upload product", shortcut: "U", href: "/dashboard/catalog" },
  { id: "send-alert", label: "Send alert", shortcut: "A", href: "/dashboard/notifications" },
  { id: "analytics", label: "View analytics", shortcut: "G", href: "/dashboard/analytics" },
  { id: "upgrade", label: "Upgrade plan", shortcut: "P", href: "/dashboard/subscription" },
];
