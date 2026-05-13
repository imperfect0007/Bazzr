import type { ReactNode } from "react";
import { ConsoleShell } from "@/components/console-shell";

export default function SuperAdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-console min-h-screen text-[var(--dash-ink)]">
      <ConsoleShell kind="super">{children}</ConsoleShell>
    </div>
  );
}
