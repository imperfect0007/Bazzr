"use client";

import { ToastProvider } from "@/components/toast-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ToastProvider>{children}</ToastProvider>;
}
