"use client";

import { cn } from "@/lib/utils";

type Step = { id: string; label: string };

type Props = {
  steps: Step[];
  current: number;
  className?: string;
};

export function Stepper({ steps, current, className }: Props) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={step.id} className="flex flex-1 items-center gap-2">
            <div className="flex flex-col items-center gap-2 flex-1">
              <div
                className={cn(
                  "flex size-9 items-center justify-center rounded-full text-xs font-bold transition-all",
                  done && "bg-[var(--brand-lime)] text-[#111]",
                  active && "bg-white text-[#111] ring-2 ring-[var(--brand-lime)] ring-offset-2 ring-offset-[#0a0a0a]",
                  !done && !active && "bg-white/10 text-white/40"
                )}
              >
                {done ? "✓" : i + 1}
              </div>
              <span className={cn("hidden text-[0.65rem] font-semibold uppercase tracking-wider sm:block", active ? "text-white" : "text-white/40")}>
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={cn("mb-6 h-px flex-1", done ? "bg-[var(--brand-lime)]/60" : "bg-white/10")} />
            )}
          </div>
        );
      })}
    </div>
  );
}
