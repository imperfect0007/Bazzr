"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Heart, LayoutGrid, Menu, User, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { PublicNav } from "@/components/public-nav";

const nav = [
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/activity", label: "Activity", icon: LayoutGrid },
  { href: "/account/alerts", label: "Alerts", icon: Bell },
  { href: "/account/profile", label: "Profile", icon: User },
];

export function ShopperShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="public-shell min-h-screen">
      <PublicNav />
      <div className="mx-auto flex max-w-[1200px] gap-10 px-5 py-10 md:px-10">
        <aside className="hidden w-56 shrink-0 md:block">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.15em] text-white/40">Your account</p>
          <nav className="space-y-1">
            {nav.map(({ href, label, icon: Icon }) => {
              const active = path === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                    active ? "bg-[var(--brand-lime)]/15 text-[var(--brand-lime)]" : "text-white/60 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.75} />
                  {label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <button
          type="button"
          className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-[var(--brand-lime)] text-[#111] shadow-xl md:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="size-6" />
        </button>

        <AnimatePresence>
          {open && (
            <>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/60 md:hidden" onClick={() => setOpen(false)} />
              <motion.nav
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                className="fixed right-0 top-0 z-[201] flex h-full w-72 flex-col bg-[#111] p-6 md:hidden"
              >
                <button type="button" className="self-end text-white/60" onClick={() => setOpen(false)} aria-label="Close">
                  <X className="size-6" />
                </button>
                <div className="mt-8 space-y-1">
                  {nav.map(({ href, label, icon: Icon }) => (
                    <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-4 py-3 text-white/80 hover:bg-white/5">
                      <Icon className="size-4" /> {label}
                    </Link>
                  ))}
                </div>
              </motion.nav>
            </>
          )}
        </AnimatePresence>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
