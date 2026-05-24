import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/layout/dashboard-shell";
import "./dashboard-theme.css";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="theme-dashboard min-h-screen [font-family:var(--font-jakarta),system-ui,sans-serif]">
      <DashboardShell>{children}</DashboardShell>
    </div>
  );
}
