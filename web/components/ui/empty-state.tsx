"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function EmptyState({ icon: Icon, title, description, action, className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-8 py-16 text-center",
        className
      )}
    >
      {Icon && (
        <div className="flex size-16 items-center justify-center rounded-2xl bg-white/5">
          <Icon className="size-8 text-white/40" strokeWidth={1.25} />
        </div>
      )}
      <p className="mt-6 text-lg font-semibold text-white/90">{title}</p>
      {description && <p className="mt-2 max-w-sm text-sm text-white/50">{description}</p>}
      {action && <div className="mt-8">{action}</div>}
    </motion.div>
  );
}
