"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotionFlag, springSoft } from "@/lib/motion-pref";

export function PublicNav() {
  const reduce = useReducedMotionFlag();

  return (
    <motion.nav
      initial={reduce ? false : { y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={reduce ? { duration: 0 } : springSoft}
      className="nav-glass sticky top-0 z-[100] border-b border-white/[0.08] px-4 py-3 shadow-[var(--shadow-glass)] sm:px-6 md:px-10 md:py-3.5"
    >
      <div className="mx-auto flex max-w-[1220px] items-center gap-4">
        <Link
          href="/"
          className="shrink-0 text-[1.28rem] font-extrabold tracking-[-0.035em] text-[var(--brand-lime)] transition-[filter] hover:brightness-110 [font-family:var(--font-syne),sans-serif] md:text-[1.42rem]"
        >
          BAZZR
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-8 text-[0.88rem] font-medium tracking-tight text-white/[0.92] md:gap-10 md:flex">
          {[
            ["/discover", "Discover"],
            ["/discover#offers", "Offers"],
            ["/account/wishlist", "Wishlist"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[var(--brand-lime)] after:transition-all hover:after:w-full hover:text-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/account/profile"
            className="rounded-full px-3 py-2 text-[0.82rem] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white md:text-[0.86rem]"
          >
            Account
          </Link>
          <Link href="/dashboard">
            <motion.span
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="inline-flex items-center rounded-full bg-[var(--brand-lime)] px-[0.92rem] py-2 text-[0.78rem] font-semibold tracking-tight text-[#111] shadow-[0_8px_24px_-6px_rgba(198,255,0,0.45)] transition-shadow hover:shadow-[0_10px_32px_-4px_rgba(198,255,0,0.55)] sm:px-[1.08rem] sm:text-[0.84rem]"
            >
              For Stores →
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
