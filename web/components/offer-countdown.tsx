"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function OfferCountdown({ expiresAt, className }: { expiresAt: string; className?: string }) {
  const [left, setLeft] = useState("");

  useEffect(() => {
    const tick = () => {
      const diff = +new Date(expiresAt) - Date.now();
      if (diff <= 0) {
        setLeft("Expired");
        return;
      }
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      setLeft(d > 0 ? `${d}d ${h}h left` : `${h}h ${m}m left`);
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [expiresAt]);

  return (
    <span className={cn("inline-flex items-center rounded-full bg-[var(--brand-coral)]/15 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--brand-coral)]", className)}>
      {left}
    </span>
  );
}
