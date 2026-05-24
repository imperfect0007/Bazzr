import { createClient } from "@/lib/supabase/server";
import { getAdminClient } from "@/lib/db/admin";
import { getStripe } from "@/lib/stripe/client";
import { STRIPE_PRICE_IDS } from "@/lib/subscriptions/plans";
import { ApiError } from "@/lib/rbac/guards";
import type { Store, SubscriptionTier } from "@/types/database";

export async function getSubscription(storeId: string) {
  const supabase = await createClient();
  const { data } = await supabase.from("subscriptions").select("*").eq("store_id", storeId).maybeSingle();
  return data;
}

export async function createCheckoutSession(store: Store, tier: Exclude<SubscriptionTier, "free">, returnUrl: string) {
  const priceId = STRIPE_PRICE_IDS[tier];
  if (!priceId) throw new ApiError("Stripe price not configured for this plan", 503);

  const stripe = getStripe();
  const admin = getAdminClient();

  let customerId: string | undefined;
  const { data: sub } = await admin.from("subscriptions").select("stripe_customer_id").eq("store_id", store.id).maybeSingle();
  customerId = sub?.stripe_customer_id ?? undefined;

  if (!customerId) {
    const { data: owner } = await admin.from("profiles").select("full_name").eq("id", store.owner_id!).single();
    const customer = await stripe.customers.create({
      metadata: { store_id: store.id },
      name: owner?.full_name ?? store.name,
    });
    customerId = customer.id;
    await admin.from("subscriptions").upsert({
      store_id: store.id,
      tier: store.subscription_tier,
      stripe_customer_id: customerId,
      status: "active",
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${returnUrl}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: returnUrl,
    metadata: { store_id: store.id, tier },
  });

  return { url: session.url };
}

export async function handleStripeWebhook(rawBody: string, signature: string) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error("STRIPE_WEBHOOK_SECRET not set");

  const event = stripe.webhooks.constructEvent(rawBody, signature, secret);
  const admin = getAdminClient();

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as { metadata?: { store_id?: string; tier?: SubscriptionTier }; subscription?: string };
    const storeId = session.metadata?.store_id;
    const tier = session.metadata?.tier;
    if (storeId && tier) {
      await admin.from("stores").update({ subscription_tier: tier }).eq("id", storeId);
      await admin.from("subscriptions").upsert({
        store_id: storeId,
        tier,
        status: "active",
        stripe_subscription_id: typeof session.subscription === "string" ? session.subscription : undefined,
      });
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as { metadata?: { store_id?: string } };
    const storeId = sub.metadata?.store_id;
    if (storeId) {
      await admin.from("stores").update({ subscription_tier: "free" }).eq("id", storeId);
      await admin.from("subscriptions").update({ status: "cancelled", tier: "free" }).eq("store_id", storeId);
    }
  }

  return { received: true };
}
