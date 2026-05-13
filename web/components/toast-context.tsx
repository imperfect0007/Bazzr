"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionFlag } from "@/lib/motion-pref";

type Ctx = { show: (m: string) => void };

const ToastCtx = createContext<Ctx | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotionFlag();
  const [msg, setMsg] = useState<string | null>(null);

  const show = useCallback((m: string) => {
    setMsg(m);
    window.setTimeout(() => setMsg(null), 3200);
  }, []);

  const value = useMemo(() => ({ show }), [show]);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-8 left-0 right-0 z-[999] flex justify-center px-4">
        <AnimatePresence mode="wait">
          {msg ? (
            <motion.div
              key={msg}
              role="status"
              initial={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.96, filter: "blur(8px)" }
              }
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
              }
              exit={
                reduce
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.98, filter: "blur(4px)" }
              }
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="pointer-events-auto rounded-[var(--radius-pill)] border border-black/[0.06] px-8 py-3.5 text-center text-[0.88rem] font-semibold text-[#111] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)]"
              style={{
                background: "var(--brand-lime, #c6ff00)",
                boxShadow:
                  "0 0 0 1px rgba(255,255,255,0.5) inset, 0 20px 50px -20px rgba(198,255,0,0.45)",
              }}
            >
              {msg}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx)
    throw new Error("useToast requires ToastProvider");
  return ctx;
}
