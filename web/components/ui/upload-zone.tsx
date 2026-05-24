"use client";

import { motion } from "framer-motion";
import { Upload } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  hint?: string;
  className?: string;
  onClick?: () => void;
};

export function UploadZone({ label = "Drop images here", hint = "PNG, JPG up to 10MB", className, onClick }: Props) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        "flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--dash-border)] bg-[var(--dash-bg)]/50 px-8 py-14 text-center transition-colors hover:border-[var(--dash-accent)]/40 hover:bg-[var(--dash-accent-soft)]/30",
        className
      )}
    >
      <div className="flex size-14 items-center justify-center rounded-2xl bg-white shadow-sm">
        <Upload className="size-6 text-[var(--dash-accent)]" strokeWidth={1.5} />
      </div>
      <p className="mt-5 text-sm font-semibold text-[var(--dash-ink)]">{label}</p>
      <p className="mt-2 text-xs text-[var(--dash-mid)]">{hint}</p>
    </motion.button>
  );
}
