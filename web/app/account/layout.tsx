import type { ReactNode } from "react";
import { ShopperShell } from "@/components/shopper-shell";

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <ShopperShell>{children}</ShopperShell>;
}
