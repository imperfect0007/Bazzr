"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Stepper } from "@/components/ui/stepper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CATEGORIES } from "@/data/mock";

const STEPS = [
  { id: "welcome", label: "Welcome" },
  { id: "business", label: "Business" },
  { id: "category", label: "Category" },
  { id: "customize", label: "Style" },
  { id: "success", label: "Done" },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: "", location: "", whatsapp: "", bio: "", category: "Ethnic" });

  return (
    <div className="public-shell flex min-h-screen flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        <Link href="/" className="text-sm font-semibold text-[var(--brand-lime)]">← BAZZR</Link>
        <Stepper steps={STEPS} current={step} className="mt-10" />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mt-12 rounded-3xl border border-white/10 bg-[#141414] p-8 md:p-10"
          >
            {step === 0 && (
              <>
                <h1 className="text-3xl font-extrabold text-white [font-family:var(--font-syne)]">Welcome to BAZZR</h1>
                <p className="mt-4 text-white/55">List your store on Mysore&apos;s fashion discovery platform. Setup takes about 5 minutes.</p>
                <Button className="mt-8 w-full" onClick={() => setStep(1)}>Get started <ArrowRight className="size-4" /></Button>
              </>
            )}
            {step === 1 && (
              <>
                <h2 className="text-xl font-bold text-white">Business info</h2>
                <div className="mt-6 space-y-4">
                  <div><Label className="text-white/70">Store name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-2 border-white/10 bg-white/5 text-white" /></div>
                  <div><Label className="text-white/70">Location</Label><Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="mt-2 border-white/10 bg-white/5 text-white" /></div>
                  <div><Label className="text-white/70">WhatsApp</Label><Input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} className="mt-2 border-white/10 bg-white/5 text-white" /></div>
                </div>
                <Button className="mt-8 w-full" onClick={() => setStep(2)}>Continue</Button>
              </>
            )}
            {step === 2 && (
              <>
                <h2 className="text-xl font-bold text-white">Primary category</h2>
                <div className="mt-6 flex flex-wrap gap-2">
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <button key={c} type="button" onClick={() => setForm({ ...form, category: c })} className="rounded-full px-4 py-2 text-sm font-semibold" style={{ background: form.category === c ? "var(--brand-lime)" : "rgba(255,255,255,0.08)", color: form.category === c ? "#111" : "white" }}>{c}</button>
                  ))}
                </div>
                <Button className="mt-8 w-full" onClick={() => setStep(3)}>Continue</Button>
              </>
            )}
            {step === 3 && (
              <>
                <h2 className="text-xl font-bold text-white">Storefront copy</h2>
                <div className="mt-6"><Label className="text-white/70">Bio (max 80 chars)</Label><Input value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} maxLength={80} className="mt-2 border-white/10 bg-white/5 text-white" /></div>
                <UploadPlaceholder />
                <Button className="mt-8 w-full" onClick={() => setStep(4)}>Submit for review</Button>
              </>
            )}
            {step === 4 && (
              <div className="text-center">
                <CheckCircle2 className="mx-auto size-16 text-[var(--brand-lime)]" />
                <h2 className="mt-6 text-2xl font-bold text-white [font-family:var(--font-syne)]">You&apos;re in the queue!</h2>
                <p className="mt-4 text-white/55">We&apos;ll review {form.name || "your store"} within 24 hours.</p>
                <Button asChild className="mt-8"><Link href="/dashboard">Go to dashboard</Link></Button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function UploadPlaceholder() {
  return (
    <div className="mt-6 flex flex-col items-center rounded-2xl border-2 border-dashed border-white/15 py-10 text-center">
      <p className="text-sm font-semibold text-white/70">Drop cover image</p>
      <p className="mt-1 text-xs text-white/40">PNG, JPG up to 10MB</p>
    </div>
  );
}
