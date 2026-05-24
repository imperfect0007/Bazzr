"use client";

import { motion } from "framer-motion";
import { Bell, Eye, Heart, MapPin } from "lucide-react";
import { SHOPPER_ACTIVITY } from "@/data/mock";

const icons = { visit: MapPin, wishlist: Heart, alert: Bell, catalog: Eye };

export default function AccountActivityPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-white [font-family:var(--font-syne)]">Recent activity</h1>
      <p className="mt-2 text-white/50">Your signals and interactions across stores.</p>

      <div className="mt-10 space-y-3">
        {SHOPPER_ACTIVITY.map((item, i) => {
          const Icon = icons[item.type as keyof typeof icons] ?? Eye;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-4"
            >
              <div className="flex size-10 items-center justify-center rounded-xl bg-[var(--brand-lime)]/15">
                <Icon className="size-4 text-[var(--brand-lime)]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">{item.store}</p>
                <p className="text-xs capitalize text-white/45">{item.type.replace("_", " ")}</p>
              </div>
              <span className="text-xs text-white/35">{item.time}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
