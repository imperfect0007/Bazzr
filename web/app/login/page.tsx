"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PublicNav } from "@/components/public-nav";
import { saveDemoSession } from "@/lib/demo-session";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="public-shell min-h-screen">
      <PublicNav />
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
        <Link
          href="/"
          className="inline-flex text-[0.85rem] font-medium text-[var(--soft)] transition-colors hover:text-[var(--ink)]"
        >
          ← Back
        </Link>
        <h1 className="mt-10 text-[2.35rem] font-extrabold tracking-tight text-[var(--ink)] [font-family:var(--font-syne)] md:text-[2.75rem]">
          Choose a demo persona
        </h1>
        <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-[var(--muted)]">
          We layer Supabase Auth (Google / OTP) next. Until then pick a seeded session header so REST
          routes and dashboards stay in sync.
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <PersonaCard
            title="Shopper"
            subtitle="Wishlist saves + visit intents hydrate the dashboards."
            action={() => {
              saveDemoSession({ role: "shopper", userId: "demo-shopper-01" });
              router.push("/");
            }}
          />
          <PersonaCard
            title="Store · Bacha Pride"
            subtitle="Ethnic anchor with high-ticket offers."
            action={() => {
              saveDemoSession({
                role: "store_owner",
                userId: "owner-bacha",
                storeId: "bacha-pride",
              });
              router.push("/dashboard");
            }}
          />
          <PersonaCard
            title="Store · WynnTribe"
            subtitle="Streetwear drop cadence demo."
            action={() => {
              saveDemoSession({
                role: "store_owner",
                userId: "owner-wynn",
                storeId: "wynntribe",
              });
              router.push("/dashboard");
            }}
          />
          <PersonaCard
            title="Platform admin"
            subtitle="Approve stores, tame offers, steer homepage placements."
            action={() => {
              saveDemoSession({ role: "admin", userId: "demo-admin-01" });
              router.push("/admin");
            }}
          />
          <PersonaCard
            title="Super admin"
            subtitle="Everything admins see + tiers, trials & audit envelopes."
            action={() => {
              saveDemoSession({ role: "super_admin", userId: "demo-super-01" });
              router.push("/super-admin");
            }}
            highlight
          />
        </div>
      </div>
    </div>
  );
}

function PersonaCard({
  title,
  subtitle,
  action,
  highlight,
}: {
  title: string;
  subtitle: string;
  action: () => void;
  highlight?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={action}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      whileTap={{ scale: 0.99 }}
      className="rounded-[var(--radius-xl)] border border-[var(--hairline)] bg-white p-8 text-left shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]"
      style={
        highlight
          ? {
              borderColor: "rgba(224,99,47,0.45)",
              background: "linear-gradient(135deg, rgba(198,255,0,0.12), #ffffff)",
              boxShadow: "var(--shadow-lift)",
            }
          : undefined
      }
    >
      {highlight && (
        <span className="mb-4 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-neutral-200 bg-white/90 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
          <Shield className="size-3.5 text-[var(--brand-coral)]" strokeWidth={2} />
          Privileged
        </span>
      )}
      <p className="text-xl font-semibold text-[var(--ink)] [font-family:var(--font-syne)]">{title}</p>
      <p className="mt-4 text-[0.92rem] leading-relaxed text-[var(--muted)]">{subtitle}</p>
      <span className="mt-9 inline-flex items-center gap-2 text-[0.85rem] font-semibold text-[var(--brand-coral)]">
        Enter
        <span aria-hidden className="text-lg transition-transform">
          →
        </span>
      </span>
    </motion.button>
  );
}
