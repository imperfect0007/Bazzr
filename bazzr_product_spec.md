# BAZZR — Product Specification Document
**Serenviya Technologies Pvt Ltd · Confidential**

---

## Stage 1: Prototype (Done — HTML file)
*Purpose: Show to stores before they sign up. Not a real product. No backend.*

What it demonstrates:
- Shopper-facing homepage with category filters, offer banners, store cards
- Store detail drawer with tabs (Offers / Catalog)
- Interactive buttons: "I'm visiting," "Save store," "Alert me on offers," "DM to order"
- Toast feedback on every action (so stores can feel the product during the demo)

What to make clear to stores during demo:
- This is what their page will look like on the real platform
- All buttons are functional in the MVP — data actually flows to them
- Catalog = their photos, not emoji placeholders

---

## Stage 2: MVP (Web App — ~6 months out)

### North Star
A shopper opens BAZZR, discovers a store they didn't know existed, taps "I'm visiting," and shows up. The store receives that signal before the customer walks in. That loop is the product.

---

### Shopper-Facing (Public Web)

**Homepage**
- Rotating offer banners (auto-sourced from active store offers)
- Category filter pills (Ethnic, Streetwear, Fusion, Denim, Accessories, Formals, Occasion)
- Store cards grid with: store name, location, category tag, active offer badge
- Search bar with keyword + filter (category, area of Mysore, occasion, price range)

**Store Page**
- Store header: name, location, category, short bio (max 80 chars), open hours
- Active Offers section (sorted by expiry — most urgent first)
- Catalog grid: minimum 20 photos, each with optional product name and price range
- No cart, no checkout — discovery and intent only
- Action buttons:
  - "I'm planning to visit" → logs store-side as a Visit Intent (with timestamp)
  - "Save to wishlist" → stored in shopper account, triggers re-engagement if offer extended
  - "Alert me on new drops/offers" → email or WhatsApp notification (store triggers it)
  - "DM to order" → opens WhatsApp deep link to store's number (store sets this)

**Shopper Accounts**
- Sign up via Google or phone number + OTP
- Wishlist: saved stores and products
- Alert preferences: by store, by category
- Visit history (stores the shopper has flagged intent to visit)

---

### Store-Facing (Dashboard — Separate Login)

**Onboarding Flow**
- Business info: Store name, GST or trade name, category (multi-select), location, WhatsApp number
- Storefront customisation: logo upload, cover photo, bio, open hours
- Free trial activation: no card required at sign-up (revisit at day 25 of 30-day trial with soft prompt)

**Storefront Management**
- Offer Management: Add offer (title, discount type, min spend, expiry date) — max 5 active offers on Free tier, unlimited on paid
- Catalog Management: Upload photos (drag-and-drop), tag with product type and price range — 20 SKU limit on Free, unlimited on Spotlight/Amplify
- Drop Calendar: Schedule an upcoming drop with a countdown — shoppers who follow get notified
- WhatsApp Link: Set the number shoppers click through to

**Intent Dashboard (the key store value)**
- Live count of "Planning to visit" clicks in last 7 days
- Wishlist saves count
- Alert subscriber count (shoppers who want updates)
- Offer view counts (how many times each offer was seen)
- Catalog item tap counts (which photos get tapped most)

**Notification Sender (Amplify tier)**
- Compose and send a push/WhatsApp alert to all subscribers of that store
- Use case: "New stock just arrived — come in this weekend"

---

### Admin Panel

- Store management: approve/reject onboarding, flag inactive stores
- Shopper management: view sign-up counts, filter by city/area
- Offer moderation: remove offers that violate guidelines
- Banner management: manually promote stores in homepage banners (this is the ad product)
- Subscription status: which stores are on which tier, trial expiry dates
- Analytics overview: daily active shoppers, store page views, intent clicks

---

### Subscription Tiers (as decided)

| Feature | Free | Spotlight ₹1,499/mo | Amplify ₹3,999/mo |
|---|---|---|---|
| Storefront page | ✓ | ✓ | ✓ |
| Active offers | Up to 3 | Up to 10 | Unlimited |
| Catalog photos | 20 | 100 | Unlimited |
| Visit intent dashboard | ✓ | ✓ | ✓ |
| Drop Calendar | — | ✓ | ✓ |
| Subscriber alerts (push/WA) | — | — | ✓ |
| Homepage banner placement | Auction/paid | Priority | Premium |
| Analytics depth | Basic | Standard | Full |

**First month free for first 15 partner stores — no card required.**

---

### Tech Stack Baseline (for the developer)

- Frontend: Next.js (React) — server-side rendered for SEO (stores must be searchable on Google)
- Backend: Node.js / Supabase (Postgres + auth)
- Storage: Supabase Storage or Cloudflare R2 for catalog images
- Notifications: WhatsApp Business API (via Interakt or Wati) + optional web push
- Auth: Supabase Auth (Google OAuth + OTP)
- Hosting: Vercel (frontend) + Supabase (backend)
- Admin: Internal Next.js route protected by role-based auth

**Priority build order:**
1. Store onboarding + storefront public page
2. Offer management + catalog upload
3. Shopper sign-up + wishlist + intent buttons (data must flow to store dashboard)
4. Store dashboard with intent analytics
5. Subscription gating
6. Admin panel
7. Notifications

---

### What is NOT in MVP

- No delivery, no cart, no payment processing
- No in-app chat (WhatsApp deep link is sufficient)
- No AI recommendations
- No mobile app
- No national catalogue or multi-city
- No store inventory management (that's Stage 3)

---

## Stage 3: Full-Scale Product

### Vision
BAZZR becomes the operating layer for independent fashion retail in India. Stores don't just list on BAZZR — they run their customer communication, offer strategy, and catalog entirely through it.

---

### Shopper-Facing Additions

**Personalisation Engine**
- Onboarding quiz (style, budget range, brands they like)
- Home feed ranked by: saved categories, past visit intent, location proximity
- "Your Stores" tab: only shows stores the shopper has interacted with
- "New this week" feed: recent catalog additions across followed stores
- Style-based discovery: "Show me stores that do boho ethnic fusion under ₹5,000"

**BAZZR Map**
- Interactive map view of nearby stores, colour-coded by category
- Each pin shows the store's live active offer count
- Filter by open now, by category, by distance

**Social Layer**
- Shoppers can post "What I found at [store]" (UGC loop)
- Stores can repost or feature customer posts
- Community wishlist: tag a product you want stores to carry

**Occasion / Event Shopping**
- "Dressing for Dasara?" — curated store collections by occasion
- Seasonal campaign pages: Eid, Festive, New Year — stores opt in to be featured

---

### Store-Facing Additions

**Inventory & SKU Management**
- Full SKU-level catalog: size, colour variants, stock count
- Low-stock alerts: notify subscribed shoppers when a product is almost sold out
- Sales velocity tracking: which catalog items drive the most visit intent

**CRM for Store Owners**
- Customer profiles: visit history, wishlist items, notification opt-ins
- Segment and message: "Everyone who saved my Eid collection but didn't visit — send offer"
- Repeat customer identification

**BAZZR Ads**
- Self-serve ad product: stores buy homepage banner slots, category page placements
- Performance dashboard: impressions, clicks, visit intents driven by ad
- Pricing: CPM or fixed weekly/monthly slots

**Multi-location support**
- Store chains can manage multiple locations from one dashboard
- Per-location offers and catalogs

---

### Platform Expansion

**City expansion playbook**
- Launch city with 15 anchor stores first (same model as Mysore)
- City-specific home feed with local discovery
- Phase 1 cities: Mysore → Bangalore → Mangalore → Hubli → Coimbatore

**B2B Data Product (long-term)**
- Trend reports for stores: what categories are shoppers searching for but not finding?
- City-level fashion demand heat maps (sold to brand distributors, not stores)
- Category saturation index: "Streetwear is underserved in Nazarbad — opportunity for stores"

**Brand Partnerships**
- National brands pay to be listed alongside local stores in relevant category feeds
- Format: "Also available at [brand] near you" — never replacing local stores
- Revenue: flat monthly fee or performance-based

**BAZZR for Designers**
- Independent designers (not stores) can list their catalog
- Direct-to-shopper discovery without a physical store
- Commission on intent-driven DM orders (tracked via referral link)

---

### Tech at Scale

- React Native mobile app (iOS + Android) — triggered when monthly active users hit 10K
- Elasticsearch for product and store search (replace basic Supabase full-text)
- CDN-served catalog images globally (Cloudflare)
- Redis for real-time intent counters (so store dashboards update live)
- Kafka/event queue for notification delivery at volume
- Multi-tenancy: each city is a logical tenant with isolated data and feed ranking
- Analytics warehouse: BigQuery or ClickHouse for store performance and trend data
- SOC 2 compliance once enterprise / brand clients are onboarded

---

*Document prepared for: Website developer briefing, April 2026*
*Prepared by: Rayyan, Founder — Serenviya Technologies Pvt Ltd*
