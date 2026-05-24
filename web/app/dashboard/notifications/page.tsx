"use client";

import { useState } from "react";
import { NOTIFICATION_TEMPLATES } from "@/data/dashboard-mock";
import { MessageCircle, Mail, Smartphone } from "lucide-react";

export default function NotificationsPage() {
  const [message, setMessage] = useState(NOTIFICATION_TEMPLATES[0].preview);
  const [channel, setChannel] = useState("whatsapp");

  return (
    <div className="mx-auto max-w-[1400px] space-y-8">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Notifications</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Compose campaigns and reach subscribed shoppers.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="dash-card space-y-6 p-6">
          <h2 className="font-semibold">Compose campaign</h2>
          <div className="flex gap-2">
            {[
              { id: "whatsapp", icon: MessageCircle, label: "WhatsApp" },
              { id: "push", icon: Smartphone, label: "Push" },
              { id: "email", icon: Mail, label: "Email" },
            ].map(({ id, icon: Icon, label }) => (
              <button key={id} type="button" onClick={() => setChannel(id)} className="flex flex-1 flex-col items-center gap-2 rounded-xl border py-4 text-xs font-semibold transition-colors" style={{ borderColor: channel === id ? "var(--dash-accent)" : "var(--dash-border)", background: channel === id ? "var(--dash-accent-soft)" : "transparent" }}>
                <Icon className="size-5" /> {label}
              </button>
            ))}
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-[var(--dash-mid)]">Audience</label>
            <select className="mt-2 w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] px-4 py-2.5 text-sm">
              <option>All alert subscribers (156)</option>
              <option>High intent shoppers (28)</option>
              <option>Wishlist savers (23)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase text-[var(--dash-mid)]">Message</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="mt-2 w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] px-4 py-3 text-sm outline-none" />
          </div>
          <div className="flex gap-3">
            <button type="button" className="flex-1 rounded-xl bg-[var(--dash-accent)] py-3 text-sm font-bold text-[#111]">Send now</button>
            <button type="button" className="rounded-xl border border-[var(--dash-border)] px-6 py-3 text-sm font-semibold">Schedule</button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="dash-card p-6">
            <p className="text-xs font-semibold uppercase text-[var(--dash-mid)]">Live preview</p>
            <div className="mt-4 rounded-2xl border border-[var(--dash-border)] bg-[#075e54] p-4 text-sm text-white">
              <p className="text-[0.65rem] opacity-70">Bacha Pride · WhatsApp</p>
              <p className="mt-3 leading-relaxed">{message}</p>
            </div>
          </div>
          <div className="dash-card p-6">
            <h3 className="font-semibold">Templates</h3>
            <div className="mt-4 space-y-2">
              {NOTIFICATION_TEMPLATES.map((t) => (
                <button key={t.id} type="button" onClick={() => setMessage(t.preview)} className="w-full rounded-xl border border-[var(--dash-border)] px-4 py-3 text-left text-sm hover:bg-white/5">
                  <p className="font-semibold">{t.name}</p>
                  <p className="mt-1 truncate text-xs text-[var(--dash-mid)]">{t.preview}</p>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[["Delivery", "98%"], ["Open rate", "67%"], ["CTR", "12%"]].map(([l, v]) => (
              <div key={l} className="dash-card p-4 text-center">
                <p className="text-xl font-bold [font-family:var(--font-fraunces)]">{v}</p>
                <p className="text-xs text-[var(--dash-mid)]">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
