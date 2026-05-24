"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BadgePercent,
  BarChart3,
  ChevronLeft,
  ImageIcon,
  LayoutDashboard,
  Megaphone,
  Settings,
  Sparkles,
  Store,
  Timer,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { CURRENT_STORE } from "@/data/dashboard-mock";

const NAV: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/signals", label: "Shopper Signals", icon: Zap },
  { href: "/dashboard/offers", label: "Offers", icon: BadgePercent },
  { href: "/dashboard/catalog", label: "Catalog", icon: ImageIcon },
  { href: "/dashboard/campaigns", label: "Campaigns", icon: Timer },
  { href: "/dashboard/notifications", label: "Notifications", icon: Megaphone },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/storefront", label: "Storefront", icon: Store },
  { href: "/dashboard/subscription", label: "Subscription", icon: Sparkles },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

type Props = {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
};

export function DashboardSidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: Props) {
  const path = usePathname();

  return (
    <>
      {mobileOpen && <button type="button" aria-label="Close menu" className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={onMobileClose} />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[var(--dash-border)] bg-[var(--dash-surface)] transition-all duration-300 md:static md:z-0",
          collapsed ? "w-[72px]" : "w-[260px]",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className={cn("flex h-16 items-center border-b border-[var(--dash-border)] px-4", collapsed ? "justify-center" : "gap-3")}>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[var(--dash-accent)] [font-family:var(--font-syne)]">BAZZR</p>
              <p className="truncate text-[0.65rem] text-[var(--dash-mid)]">{CURRENT_STORE.name}</p>
            </div>
          )}
          <button type="button" onClick={onToggle} className="hidden rounded-lg p-2 text-[var(--dash-mid)] hover:bg-white/5 md:flex" aria-label="Toggle sidebar">
            <ChevronLeft className={cn("size-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = path === href || (href !== "/dashboard" && path.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={onMobileClose}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                  active ? "bg-[var(--dash-accent-soft)] text-[var(--dash-accent)]" : "text-[var(--dash-mid)] hover:bg-white/[0.04] hover:text-[var(--dash-ink)]",
                  collapsed && "justify-center px-2"
                )}
                title={collapsed ? label : undefined}
              >
                <Icon className="size-[18px] shrink-0" strokeWidth={1.75} />
                {!collapsed && <span>{label}</span>}
                {active && !collapsed && <motion.span layoutId="nav-pill" className="ml-auto size-1.5 rounded-full bg-[var(--dash-accent)]" />}
              </Link>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="border-t border-[var(--dash-border)] p-4">
            <div className="rounded-xl border border-[var(--dash-accent)]/20 bg-[var(--dash-accent-soft)] p-4">
              <p className="text-xs font-semibold text-[var(--dash-accent)]">Spotlight plan</p>
              <p className="mt-1 text-[0.65rem] text-[var(--dash-mid)]">8 offers · 94 catalog slots left</p>
              <Link href="/dashboard/subscription" className="mt-3 block text-center text-xs font-bold text-[var(--dash-accent)] hover:underline">
                Upgrade to Amplify →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
