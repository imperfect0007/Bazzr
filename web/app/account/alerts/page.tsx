"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/toast-context";

export default function AccountAlertsPage() {
  const toast = useToast();
  const [email, setEmail] = useState(true);
  const [whatsapp, setWhatsapp] = useState(false);
  const [drops, setDrops] = useState(true);

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-white [font-family:var(--font-syne)]">Alert preferences</h1>
      <p className="mt-2 text-white/50">Choose how stores reach you about drops and offers.</p>

      <div className="mt-10 space-y-4">
        {[
          { label: "Email alerts", desc: "Weekly digest of saved stores", checked: email, set: setEmail },
          { label: "WhatsApp notifications", desc: "Instant drop alerts from subscribed stores", checked: whatsapp, set: setWhatsapp },
          { label: "New drop announcements", desc: "Platform-wide trending collections", checked: drops, set: setDrops },
        ].map((item) => (
          <label key={item.label} className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.03] p-5">
            <div>
              <p className="font-semibold text-white">{item.label}</p>
              <p className="mt-1 text-sm text-white/45">{item.desc}</p>
            </div>
            <input type="checkbox" checked={item.checked} onChange={(e) => item.set(e.target.checked)} className="size-5 accent-[var(--brand-lime)]" />
          </label>
        ))}
      </div>
      <Button className="mt-8" onClick={() => toast.show("Preferences saved.")}>Save preferences</Button>
    </div>
  );
}
