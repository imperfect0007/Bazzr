import "dotenv/config";
import express from "express";
import cors from "cors";
import { createDemoState, DEMO_CATEGORIES } from "./demoData.js";
import { getSupabase } from "./lib/supabase.js";

const PORT = Number(process.env.PORT) || 4000;
const DEMO = process.env.DEMO_MODE !== "false";

let demo = DEMO ? createDemoState() : null;

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

function demoAuth(req) {
  const role = req.headers["x-demo-role"];
  const userId = req.headers["x-demo-user"] || "anonymous";
  const storeId = req.headers["x-demo-store"];
  return { role, userId, storeId };
}

function ok(res, body) {
  res.json(body);
}

function err(res, status, message) {
  res.status(status).json({ error: message });
}

/* ---------- Public ---------- */
app.get("/health", (_, res) => ok(res, { ok: true, demo: DEMO }));

app.get("/v1/meta/categories", (_, res) => ok(res, { categories: DEMO_CATEGORIES }));

app.get("/v1/banners", async (req, res) => {
  if (DEMO && demo) {
    const enriched = demo.banners.map((b) => {
      const s = demo.stores.find((st) => st.id === b.store_id);
      return {
        ...b,
        store_name: s?.name,
        store_slug: s?.slug,
        category: s?.categories?.[0],
      };
    });
    return ok(res, { banners: enriched });
  }
  const sb = getSupabase();
  if (!sb) return err(res, 503, "Supabase not configured");
  const { data, error } = await sb
    .from("homepage_banners")
    .select("*, stores(name, slug, categories)")
    .eq("active", true);
  if (error) return err(res, 500, error.message);
  ok(res, { banners: data });
});

app.get("/v1/stores", async (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const cat = String(req.query.category || "All");
  if (DEMO && demo) {
    let list = demo.stores.filter((s) => s.status === "approved");
    if (cat && cat !== "All") list = list.filter((s) => s.categories.includes(cat));
    if (q)
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.location.toLowerCase().includes(q) ||
          s.bio?.toLowerCase().includes(q)
      );
    const withOffers = list.map((store) => {
      const active = demo.offers.filter((o) => o.store_id === store.id && o.active);
      return { ...store, offers: active.sort((a, b) => +new Date(a.expires_at) - +new Date(b.expires_at)) };
    });
    return ok(res, { stores: withOffers });
  }
  const sb = getSupabase();
  if (!sb) return err(res, 503, "Supabase not configured");
  let query = sb
    .from("stores")
    .select(
      `*, offers:offers(*)`
    )
    .eq("status", "approved");
  if (cat && cat !== "All") query = query.contains("categories", [cat]);
  if (q) query = query.or(`name.ilike.%${q}%,location.ilike.%${q}%,bio.ilike.%${q}%`);
  const { data, error } = await query;
  if (error) return err(res, 500, error.message);
  ok(res, { stores: data });
});

app.get("/v1/stores/:slug", async (req, res) => {
  const slug = req.params.slug;
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === slug && s.status === "approved");
    if (!store) return err(res, 404, "Store not found");
    const offers = demo.offers
      .filter((o) => o.store_id === store.id && o.active)
      .sort((a, b) => +new Date(a.expires_at) - +new Date(b.expires_at));
    const catalog = demo.catalog.filter((c) => c.store_id === store.id);
    return ok(res, { store: { ...store, offers, catalog } });
  }
  const sb = getSupabase();
  if (!sb) return err(res, 503, "Supabase not configured");
  const { data, error } = await sb
    .from("stores")
    .select(`*, offers:offers(*), catalog:catalog_items(*)`)
    .eq("slug", slug)
    .eq("status", "approved")
    .maybeSingle();
  if (error) return err(res, 500, error.message);
  if (!data) return err(res, 404, "Store not found");
  ok(res, { store: data });
});

/* Shopper intents */
app.post("/v1/stores/:slug/intent/visit", (req, res) => {
  const { role, userId } = demoAuth(req);
  if (!DEMO && !role) return err(res, 401, "Auth required");
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === req.params.slug);
    if (!store) return err(res, 404, "Store not found");
    demo.visit_intents.push({
      id: crypto.randomUUID(),
      store_id: store.id,
      shopper_id: userId,
      created_at: new Date().toISOString(),
    });
    return ok(res, { ok: true });
  }
  ok(res, { ok: true, note: "Wire Supabase insert in production" });
});

app.post("/v1/stores/:slug/wishlist", (req, res) => {
  const { userId } = demoAuth(req);
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === req.params.slug);
    if (!store) return err(res, 404, "Store not found");
    demo.wishlists.push({
      id: crypto.randomUUID(),
      store_id: store.id,
      shopper_id: userId,
      created_at: new Date().toISOString(),
    });
    return ok(res, { ok: true });
  }
  ok(res, { ok: true });
});

app.post("/v1/stores/:slug/alerts", (req, res) => {
  const { userId } = demoAuth(req);
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === req.params.slug);
    if (!store) return err(res, 404, "Store not found");
    demo.alert_subs.push({
      id: crypto.randomUUID(),
      store_id: store.id,
      shopper_id: userId,
      created_at: new Date().toISOString(),
    });
    return ok(res, { ok: true });
  }
  ok(res, { ok: true });
});

app.post("/v1/stores/:slug/events/offer-view", (req, res) => {
  const { offerId } = req.body || {};
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === req.params.slug);
    if (!store) return err(res, 404, "Store not found");
    demo.offer_views.push({
      id: crypto.randomUUID(),
      store_id: store.id,
      offer_id: offerId || null,
      created_at: new Date().toISOString(),
    });
    return ok(res, { ok: true });
  }
  ok(res, { ok: true });
});

app.post("/v1/stores/:slug/events/catalog-tap", (req, res) => {
  const { catalogId } = req.body || {};
  if (DEMO && demo) {
    const store = demo.stores.find((s) => s.slug === req.params.slug);
    if (!store) return err(res, 404, "Store not found");
    demo.catalog_taps.push({
      id: crypto.randomUUID(),
      store_id: store.id,
      catalog_id: catalogId || null,
      created_at: new Date().toISOString(),
    });
    return ok(res, { ok: true });
  }
  ok(res, { ok: true });
});

/* Store dashboard */
app.get("/v1/dashboard/summary", (req, res) => {
  const { role, storeId } = demoAuth(req);
  if (DEMO && demo) {
    if (role !== "store_owner" || !storeId) {
      return err(res, 403, "Store session required");
    }
    const since = Date.now() - 7 * 864e5;
    const visits = demo.visit_intents.filter(
      (v) => v.store_id === storeId && +new Date(v.created_at) >= since
    );
    const saves = demo.wishlists.filter(
      (w) => w.store_id === storeId && +new Date(w.created_at) >= since
    );
    const alerts = demo.alert_subs.filter(
      (a) => a.store_id === storeId && +new Date(a.created_at) >= since
    );
    const store = demo.stores.find((s) => s.id === storeId);
    const offers = demo.offers.filter((o) => o.store_id === storeId);
    const catalogCount = demo.catalog.filter((c) => c.store_id === storeId).length;
    return ok(res, {
      store,
      stats: {
        visit_intents_7d: visits.length,
        wishlist_7d: saves.length,
        alert_subscribers_7d: alerts.length,
        offer_views_7d: demo.offer_views.filter(
          (e) => e.store_id === storeId && +new Date(e.created_at) >= since
        ).length,
        catalog_taps_7d: demo.catalog_taps.filter(
          (e) => e.store_id === storeId && +new Date(e.created_at) >= since
        ).length,
      },
      recent_intents: [
        ...visits.map((row) => ({ ...row, type: "visit" })),
        ...saves.map((row) => ({ ...row, type: "wishlist" })),
        ...alerts.map((row) => ({ ...row, type: "alert" })),
      ]
        .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
        .slice(0, 15),
      offers,
      catalog_count: catalogCount,
      drops: demo.drops.filter((d) => d.store_id === storeId),
    });
  }
  err(res, 501, "Connect Supabase for dashboard");
});

/* Admin */
app.get("/v1/admin/overview", (req, res) => {
  const { role } = demoAuth(req);
  if (!["admin", "super_admin"].includes(role)) return err(res, 403, "Admin only");
  if (DEMO && demo) {
    const pending = demo.stores.filter((s) => s.status === "pending").length;
    return ok(res, {
      pending_stores: pending,
      approved_stores: demo.stores.filter((s) => s.status === "approved").length,
      shoppers: demo.shoppers.length,
      visit_intents_total: demo.visit_intents.length,
    });
  }
  ok(res, {});
});

app.get("/v1/admin/stores", (req, res) => {
  const { role } = demoAuth(req);
  if (!["admin", "super_admin"].includes(role)) return err(res, 403, "Admin only");
  if (DEMO && demo) return ok(res, { stores: demo.stores });
  ok(res, { stores: [] });
});

app.patch("/v1/admin/stores/:id/status", (req, res) => {
  const { role } = demoAuth(req);
  if (!["admin", "super_admin"].includes(role)) return err(res, 403, "Admin only");
  const { status } = req.body || {};
  if (DEMO && demo) {
    const s = demo.stores.find((x) => x.id === req.params.id);
    if (!s) return err(res, 404, "Not found");
    if (["pending", "approved", "rejected", "inactive"].includes(status)) s.status = status;
    return ok(res, { store: s });
  }
  ok(res, { ok: true });
});

app.patch("/v1/admin/stores/:id/tier", (req, res) => {
  const { role } = demoAuth(req);
  if (role !== "super_admin") return err(res, 403, "Super admin only");
  const { subscription_tier } = req.body || {};
  if (DEMO && demo) {
    const s = demo.stores.find((x) => x.id === req.params.id);
    if (!s) return err(res, 404, "Not found");
    if (subscription_tier) s.subscription_tier = subscription_tier;
    return ok(res, { store: s });
  }
  ok(res, { ok: true });
});

/* Super admin extensions */
app.get("/v1/super/audit", (req, res) => {
  const { role } = demoAuth(req);
  if (role !== "super_admin") return err(res, 403, "Super admin only");
  ok(res, {
    last_actions: DEMO && demo ? demo.visit_intents.slice(-20) : [],
    note: "Extend with real audit log table in Supabase",
  });
});

app.listen(PORT, () => {
  console.log(`BAZZR API http://localhost:${PORT}  (DEMO_MODE=${DEMO})`);
});
