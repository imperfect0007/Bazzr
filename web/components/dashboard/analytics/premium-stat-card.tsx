"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label: string;
  value: string | number;
  change?: number;
  hint?: string;
  icon: LucideIcon;
  accent?: boolean;
  children?: React.ReactNode;
  className?: string;
};

export function PremiumStatCard({ label, value, change, hint, icon: Icon, accent, children, className }: Props) {
  return (
    <motion.div
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={cn(
        "dash-card group relative overflow-hidden p-6",
        accent && "dash-glow-lime border-[var(--dash-accent)]/25 bg-gradient-to-br from-[#1a1a0a] to-[#141414]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-[var(--dash-mid)]">{label}</p>
          <p className={cn("mt-3 text-3xl font-bold tracking-tight [font-family:var(--font-fraunces)]", accent ? "text-[var(--dash-accent)]" : "text-[var(--dash-ink)]")}>
            {value}
          </p>
          {change !== undefined && (
            <p className={cn("mt-2 text-xs font-semibold", change >= 0 ? "text-[var(--dash-success)]" : "text-[var(--dash-danger)]")}>
              {change >= 0 ? "↑" : "↓"} {Math.abs(change)}% vs last week
            </p>
          )}
          {hint && <p className="mt-1 text-xs text-[var(--dash-mid)]">{hint}</p>}
        </div>
        <div className={cn("flex size-11 shrink-0 items-center justify-center rounded-xl border", accent ? "border-[var(--dash-accent)]/30 bg-[var(--dash-accent-soft)] text-[var(--dash-accent)]" : "border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] text-[var(--dash-mid)]")}>
          <Icon className="size-5" strokeWidth={1.5} />
        </div>
      </div>
      {children && <div className="mt-5">{children}</div>}
    </motion.div>
  );
}
