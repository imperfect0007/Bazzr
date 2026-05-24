"use client";

import { Bell, Menu, Plus, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import { CURRENT_STORE } from "@/data/dashboard-mock";

type Props = {
  onMenuClick: () => void;
  onCommandOpen: () => void;
};

export function DashboardTopbar({ onMenuClick, onCommandOpen }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-[var(--dash-border)] bg-[var(--dash-bg)]/80 px-4 backdrop-blur-xl md:px-6">
      <button type="button" onClick={onMenuClick} className="rounded-lg p-2 text-[var(--dash-mid)] hover:bg-white/5 md:hidden" aria-label="Open menu">
        <Menu className="size-5" />
      </button>

      <button
        type="button"
        onClick={onCommandOpen}
        className="hidden max-w-md flex-1 items-center gap-3 rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface)] px-4 py-2.5 text-left text-sm text-[var(--dash-muted)] transition-colors hover:border-white/15 md:flex"
      >
        <Search className="size-4" />
        <span>Search or jump to…</span>
        <kbd className="ml-auto rounded border border-[var(--dash-border)] px-1.5 py-0.5 text-[0.65rem]">⌘K</kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/dashboard/subscription"
          className="hidden items-center gap-2 rounded-full bg-[var(--dash-accent)] px-4 py-2 text-xs font-bold text-[#111] shadow-[0_8px_24px_-8px_rgba(198,255,0,0.5)] sm:inline-flex"
        >
          <Sparkles className="size-3.5" /> Upgrade
        </Link>
        <button type="button" className="relative rounded-xl border border-[var(--dash-border)] p-2.5 text-[var(--dash-mid)] hover:bg-white/5" aria-label="Notifications">
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-[var(--dash-accent2)]" />
        </button>
        <Link href="/dashboard/offers" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#111] hover:bg-white/90">
          <Plus className="size-3.5" /> Quick action
        </Link>
        <div className="hidden items-center gap-2 rounded-xl border border-[var(--dash-border)] px-3 py-2 sm:flex">
          <div className="flex size-8 items-center justify-center rounded-lg bg-[var(--dash-accent-soft)] text-xs font-bold text-[var(--dash-accent)]">BP</div>
          <div className="text-left">
            <p className="text-xs font-semibold">{CURRENT_STORE.name}</p>
            <p className="text-[0.65rem] capitalize text-[var(--dash-mid)]">{CURRENT_STORE.tier}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
