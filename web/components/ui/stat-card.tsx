"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sparkline } from "@/components/ui/sparkline";

type Props = {
  label: string;
  value: number | string;
  hint?: string;
  icon: LucideIcon;
  accent?: boolean;
  trend?: number[];
  className?: string;
};

export function StatCard({ label, value, hint, icon: Icon, accent, trend, className }: Props) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn(
        "console-card relative overflow-hidden px-7 py-7 transition-shadow hover:shadow-[var(--shadow-lift)]",
        accent && "border-[var(--dash-accent)]/40 bg-[linear-gradient(145deg,var(--dash-accent),#1a3d2f)] text-white",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn("text-[0.68rem] font-semibold uppercase tracking-[0.11em]", accent ? "text-white/65" : "text-[var(--dash-mid)]")}>
            {label}
          </p>
          <p className={cn("mt-4 text-4xl font-semibold tracking-tight [font-family:var(--font-fraunces)]", accent ? "text-white" : "text-[var(--dash-ink)]")}>
            {value}
          </p>
          {hint && (
            <p className={cn("mt-3 text-[0.72rem] font-medium", accent ? "text-white/75" : "text-[var(--dash-mid)]")}>
              {hint}
            </p>
          )}
        </div>
        <Icon
          className={cn(
            "size-12 rounded-2xl border p-2.5",
            accent ? "border-white/20 bg-white/10 text-white" : "border-[var(--dash-border)] bg-[var(--dash-bg)] text-[var(--dash-accent)]"
          )}
          strokeWidth={1.5}
        />
      </div>
      {trend && (
        <div className="mt-6 h-9 w-full opacity-90">
          <Sparkline value={typeof value === "number" ? value : 10} className="w-full" />
        </div>
      )}
    </motion.div>
  );
}
