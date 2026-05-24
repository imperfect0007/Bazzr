"use client";

import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  BadgePercent,
  ImageIcon,
  LayoutDashboard,
  Menu,
  PanelsTopLeft,
  Settings,
  Shield,
  Sparkles,
  Store,
  Timer,
  Megaphone,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { springSoft, useReducedMotionFlag } from "@/lib/motion-pref";

type NavDef = { href: string; label: string; icon: LucideIcon };

const storeNav: NavDef[] = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard#offers", label: "Offers", icon: BadgePercent },
  { href: "/dashboard#catalog", label: "Catalog", icon: ImageIcon },
  { href: "/dashboard#drops", label: "Drop calendar", icon: Timer },
  { href: "/dashboard#alerts", label: "Notifications", icon: Megaphone },
  { href: "/dashboard/subscription", label: "Billing", icon: Sparkles },
  { href: "/dashboard#settings", label: "Storefront", icon: Settings },
];

const adminNav: NavDef[] = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin#stores", label: "Stores", icon: Store },
  { href: "/admin#banners", label: "Banners", icon: PanelsTopLeft },
];

const superNav: NavDef[] = [
  { href: "/super-admin", label: "Overview", icon: Shield },
  { href: "/super-admin#stores", label: "Stores", icon: Store },
  { href: "/super-admin#banners", label: "Banners", icon: PanelsTopLeft },
  { href: "/super-admin#tier", label: "Tiers & trials", icon: Sparkles },
  { href: "/super-admin#audit", label: "Audit log", icon: PanelsTopLeft },
];

export function ConsoleShell({
  kind,
  children,
}: {
  kind: "store" | "admin" | "super";
  children: ReactNode;
}) {
  const path = usePathname();
  const reduce = useReducedMotionFlag();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = kind === "store" ? storeNav : kind === "admin" ? adminNav : superNav;

  useEffect(() => {
    setMobileOpen(false);
  }, [path]);

  const title =
    kind === "store"
      ? "Store console"
      : kind === "admin"
        ? "Platform admin"
        : "Super admin";

  return (
    <div className="flex min-h-screen text-[14px] [font-family:var(--font-jakarta),system-ui,sans-serif]">
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation"
            className="fixed inset-0 z-[60] bg-[#14120f]/40 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-[70] flex w-[274px] flex-col border-[var(--dash-border)] bg-[var(--dash-surface)] shadow-[var(--shadow-lift)] transition-transform duration-300 md:static md:inset-auto md:z-0 md:h-screen md:translate-x-0 md:border-r md:shadow-none",
          !mobileOpen ? "-translate-x-full" : "translate-x-0",
          kind === "super" && "border-r-0 md:bg-gradient-to-b md:from-[#f8faf8] md:to-[#eef3ef]"
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--dash-border)] px-5 py-7">
          <div>
            <div className="font-[family-name:var(--font-fraunces)] text-[1.42rem] font-bold tracking-tight text-[var(--dash-accent)]">
              BAZZR
            </div>
            <div className="mt-2 text-[0.68rem] font-medium uppercase tracking-[0.09em] text-[var(--dash-mid)]">
              {title}
            </div>
            {kind === "super" && (
              <div className="mt-5 rounded-[var(--radius-md)] border border-amber-200/90 bg-[#fffbeb] px-4 py-2 text-[0.66rem] font-bold uppercase tracking-[0.08em] text-amber-900">
                Elevated access
              </div>
            )}
          </div>
          <button
            type="button"
            className="rounded-full p-2 text-[var(--dash-mid)] hover:bg-black/[0.04] md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-6">
          <p className="px-5 pb-3 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-[var(--dash-mid)]">
            Navigate
          </p>
          {nav.map((item) => {
            const basePath = item.href.split("#")[0];
            const active = path === basePath;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} scroll={false}>
                <motion.span
                  layout
                  className={cn(
                    "relative flex cursor-pointer items-center gap-3 rounded-xl px-[0.95rem] py-[0.72rem] text-[0.86rem] font-medium transition-colors",
                    active
                      ? "bg-[var(--dash-accent-soft)] font-semibold text-[var(--dash-accent)] shadow-[var(--shadow-soft)]"
                      : "text-[var(--dash-mid)] hover:bg-[var(--dash-bg)] hover:text-[var(--dash-ink)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="console-nav-indicator"
                      className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-[var(--dash-accent)]"
                      transition={reduce ? { duration: 0 } : springSoft}
                    />
                  )}
                  <Icon className="size-[18px] shrink-0 opacity-90" strokeWidth={1.75} />
                  {item.label}
                </motion.span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[var(--dash-border)] px-5 py-8 text-[0.78rem] text-[var(--dash-mid)]">
          <Link
            href="/login"
            className="flex items-center justify-center rounded-[var(--radius-pill)] border border-[var(--dash-border)] bg-white px-4 py-2.5 text-center font-semibold text-[var(--dash-accent)] shadow-sm hover:bg-[var(--dash-accent-soft)]"
          >
            Switch persona
          </Link>
          <Link className="mt-6 block font-medium hover:text-[var(--dash-ink)]" href="/">
            ← Public site
          </Link>
        </div>
      </aside>

      <div className="flex min-h-screen flex-1 flex-col md:w-[calc(100%-274px)]">
        <header className="sticky top-0 z-50 flex items-center gap-4 border-b border-[var(--dash-border)] bg-[var(--dash-surface)]/85 px-6 py-[1rem] backdrop-blur-xl md:hidden">
          <button
            type="button"
            className="-ml-2 rounded-xl p-2 text-[var(--dash-ink)] hover:bg-black/[0.04]"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-7" strokeWidth={1.5} />
          </button>
          <div>
            <p className="font-[family-name:var(--font-fraunces)] text-[1rem] font-semibold tracking-tight text-[var(--dash-ink)]">
              Workspace
            </p>
            <p className="text-[0.73rem] text-[var(--dash-mid)]">{title}</p>
          </div>
        </header>

        <header className="sticky top-0 z-40 hidden flex-wrap items-end justify-between gap-6 border-b border-[var(--dash-border)] bg-[var(--dash-surface)]/88 px-[2.35rem] py-[1.35rem] backdrop-blur-xl md:flex">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[var(--dash-mid)]">
              {title}
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-fraunces)] text-[1.6rem] font-semibold tracking-tight text-[var(--dash-ink)] md:text-[1.72rem]">
              Workspace overview
            </h1>
            <p className="mt-2 max-w-xl text-[0.86rem] leading-relaxed text-[var(--dash-mid)]">
              Signals, storefront health, and growth levers — same flow, sharper pixels.
            </p>
          </div>
          <motion.div whileHover={{ scale: 1.01 }} className="console-card px-8 py-4 text-[0.8rem] text-[var(--dash-mid)]">
            Mysore pilots · Tier-aware limits active in demo API
          </motion.div>
        </header>

        <main className="flex-1 bg-[linear-gradient(180deg,var(--dash-bg)_0%,#ebe8e1_260px,transparent_320px)] px-5 pb-16 pt-8 md:bg-[linear-gradient(180deg,var(--dash-bg)_0%,transparent_520px)] md:px-[2.35rem] md:pb-28 md:pt-10">
          {children}
        </main>
      </div>
    </div>
  );
}
