"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { COMMAND_ACTIONS } from "@/data/dashboard-mock";
import Link from "next/link";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandPalette({ open, onOpenChange }: Props) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
      if (e.key === "Escape") onOpenChange(false);
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  const filtered = COMMAND_ACTIONS.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            className="fixed left-1/2 top-[20%] z-[201] w-full max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--dash-border)] bg-[var(--dash-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--dash-border)] px-4">
              <Search className="size-4 text-[var(--dash-mid)]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands…"
                className="flex-1 bg-transparent py-4 text-sm text-[var(--dash-ink)] outline-none placeholder:text-[var(--dash-muted)]"
              />
              <kbd className="rounded border border-[var(--dash-border)] px-1.5 py-0.5 text-[0.65rem] text-[var(--dash-mid)]">esc</kbd>
            </div>
            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.map((action) => (
                <Link
                  key={action.id}
                  href={action.href}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-[var(--dash-ink)] transition-colors hover:bg-[var(--dash-surface-elevated)]"
                >
                  {action.label}
                  <kbd className="text-[0.65rem] text-[var(--dash-muted)]">{action.shortcut}</kbd>
                </Link>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
