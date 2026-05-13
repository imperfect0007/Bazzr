import type { ReactNode } from "react";
import { ConsoleShell } from "@/components/console-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-console min-h-screen text-[var(--dash-ink)]">
      <ConsoleShell kind="admin">{children}</ConsoleShell>
    </div>
  );
}
