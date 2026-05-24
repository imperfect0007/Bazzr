import { Suspense } from "react";

export default function AuthLoginLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div className="public-shell min-h-screen" />}>{children}</Suspense>;
}
