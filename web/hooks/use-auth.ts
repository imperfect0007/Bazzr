"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth-store";

export function useAuth() {
  const store = useAuthStore();

  useEffect(() => {
    void store.initialize();
  }, [store]);

  return store;
}
