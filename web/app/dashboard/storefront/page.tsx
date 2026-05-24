"use client";

import Image from "next/image";
import { CURRENT_STORE, CATALOG } from "@/data/dashboard-mock";
import { Eye } from "lucide-react";

export default function StorefrontPage() {
  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Storefront</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Customize how shoppers see Bacha Pride on BAZZR.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="dash-card space-y-5 p-6">
          <h2 className="font-semibold">Editor</h2>
          {[
            ["Store name", CURRENT_STORE.name],
            ["Location", CURRENT_STORE.location],
            ["Bio", "Lehengas, sarees & occasion wear curated for Mysore."],
            ["Open hours", "10:00–20:30 · Tue–Sun"],
            ["WhatsApp", "919876543210"],
          ].map(([label, val]) => (
            <div key={label}>
              <label className="text-xs font-semibold uppercase text-[var(--dash-mid)]">{label}</label>
              <input defaultValue={val} className="mt-2 w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] px-4 py-2.5 text-sm outline-none" />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold uppercase text-[var(--dash-mid)]">Categories</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {["Ethnic", "Occasion", "Bridal"].map((c) => (
                <span key={c} className="rounded-full bg-[var(--dash-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--dash-accent)]">{c}</span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-dashed border-[var(--dash-border)] py-8 text-center text-sm text-[var(--dash-mid)]">Upload logo & cover image</div>
          <button type="button" className="w-full rounded-xl bg-[var(--dash-accent)] py-3 text-sm font-bold text-[#111]">Save changes</button>
        </div>

        <div className="dash-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--dash-border)] px-4 py-3">
            <span className="text-xs font-semibold uppercase text-[var(--dash-mid)]">Live preview</span>
            <span className="flex items-center gap-1 text-xs text-[var(--dash-accent)]"><Eye className="size-3.5" /> Preview mode</span>
          </div>
          <div className="public-shell scale-[0.85] origin-top">
            <div className="relative aspect-[21/9] bg-neutral-900">
              <Image src={CATALOG[0].image} alt="" fill className="object-cover opacity-80" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white [font-family:var(--font-syne)]">{CURRENT_STORE.name}</h3>
              <p className="mt-2 text-sm text-white/55">{CURRENT_STORE.location}</p>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {CATALOG.slice(0, 3).map((c) => (
                  <div key={c.id} className="relative aspect-square overflow-hidden rounded-lg">
                    <Image src={c.image} alt="" fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
