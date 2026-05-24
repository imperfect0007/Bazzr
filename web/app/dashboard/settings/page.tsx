"use client";

import { TEAM_MEMBERS } from "@/data/dashboard-mock";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold [font-family:var(--font-fraunces)]">Settings</h1>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Account, team, and integrations.</p>
      </div>

      <section className="dash-card p-6">
        <h2 className="font-semibold">Business profile</h2>
        <div className="mt-6 space-y-4">
          <div><label className="text-xs uppercase text-[var(--dash-mid)]">Legal name</label><input defaultValue="Bacha Pride Pvt Ltd" className="mt-2 w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] px-4 py-2.5 text-sm" /></div>
          <div><label className="text-xs uppercase text-[var(--dash-mid)]">GST / Trade name</label><input defaultValue="Bacha Pride" className="mt-2 w-full rounded-xl border border-[var(--dash-border)] bg-[var(--dash-surface-elevated)] px-4 py-2.5 text-sm" /></div>
        </div>
      </section>

      <section className="dash-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Team members</h2>
          <button type="button" className="text-xs font-bold text-[var(--dash-accent)]">Invite</button>
        </div>
        <div className="mt-6 space-y-3">
          {TEAM_MEMBERS.map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-xl border border-[var(--dash-border)] px-4 py-3">
              <div>
                <p className="font-semibold">{m.name}</p>
                <p className="text-xs text-[var(--dash-mid)]">{m.email}</p>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold">{m.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card p-6">
        <h2 className="font-semibold">Integrations</h2>
        <div className="mt-4 space-y-3">
          {["WhatsApp Business", "Google Analytics", "Stripe Billing"].map((name) => (
            <div key={name} className="flex items-center justify-between rounded-xl border border-[var(--dash-border)] px-4 py-3">
              <span className="text-sm font-medium">{name}</span>
              <button type="button" className="rounded-lg border border-[var(--dash-border)] px-3 py-1 text-xs font-semibold">Connect</button>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card border-[var(--dash-danger)]/30 p-6">
        <h2 className="font-semibold text-[var(--dash-danger)]">Danger zone</h2>
        <p className="mt-2 text-sm text-[var(--dash-mid)]">Permanently delete your store and all data.</p>
        <button type="button" className="mt-4 rounded-xl border border-[var(--dash-danger)]/50 px-4 py-2 text-sm font-semibold text-[var(--dash-danger)] hover:bg-[var(--dash-danger)]/10">Delete account</button>
      </section>
    </div>
  );
}
