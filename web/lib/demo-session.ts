export type DemoRole = "guest" | "shopper" | "store_owner" | "admin" | "super_admin";

const STORAGE = "bazzr_demo_session";

export type DemoSession =
  | { role: "guest" }
  | { role: "shopper"; userId: string }
  | { role: "store_owner"; userId: string; storeId: string }
  | { role: "admin"; userId: string }
  | { role: "super_admin"; userId: string };

export function loadDemoSession(): DemoSession {
  if (typeof window === "undefined") return { role: "guest" };
  try {
    const raw = localStorage.getItem(STORAGE);
    if (!raw) return { role: "guest" };
    return JSON.parse(raw) as DemoSession;
  } catch {
    return { role: "guest" };
  }
}

export function saveDemoSession(s: DemoSession) {
  localStorage.setItem(STORAGE, JSON.stringify(s));
}

export function clearDemoSession() {
  localStorage.removeItem(STORAGE);
}

export function demoHeaders(): HeadersInit {
  const s = loadDemoSession();
  const h: Record<string, string> = {};
  if (s.role === "shopper") {
    h["x-demo-role"] = "shopper";
    h["x-demo-user"] = s.userId;
  }
  if (s.role === "store_owner") {
    h["x-demo-role"] = "store_owner";
    h["x-demo-user"] = s.userId;
    h["x-demo-store"] = s.storeId;
  }
  if (s.role === "admin") {
    h["x-demo-role"] = "admin";
    h["x-demo-user"] = s.userId;
  }
  if (s.role === "super_admin") {
    h["x-demo-role"] = "super_admin";
    h["x-demo-user"] = s.userId;
  }
  return h;
}
