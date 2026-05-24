"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { DashboardSidebar } from "./sidebar";
import { DashboardTopbar } from "./topbar";
import { CommandPalette, useCommandPalette } from "./command-palette";

export function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open, setOpen } = useCommandPalette();

  return (
    <div className="flex min-h-screen">
      <DashboardSidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar onMenuClick={() => setMobileOpen(true)} onCommandOpen={() => setOpen(true)} />
        <motion.main
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-4 md:p-8"
        >
          {children}
        </motion.main>
      </div>
      <CommandPalette open={open} onOpenChange={setOpen} />
    </div>
  );
}
