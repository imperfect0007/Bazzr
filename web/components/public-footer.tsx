import Link from "next/link";

export function PublicFooter() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#080808]">
      <div className="mx-auto grid max-w-[1220px] gap-12 px-5 py-16 md:grid-cols-4 md:px-10">
        <div className="md:col-span-2">
          <p className="text-2xl font-extrabold tracking-tight text-[var(--brand-lime)] [font-family:var(--font-syne)]">BAZZR</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
            Mysore&apos;s fashion discovery platform. Every store, one window — browse offers, save favorites, walk in.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">Discover</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li><Link href="/discover" className="hover:text-[var(--brand-lime)]">All stores</Link></li>
            <li><Link href="/discover#offers" className="hover:text-[var(--brand-lime)]">Live offers</Link></li>
            <li><Link href="/search" className="hover:text-[var(--brand-lime)]">Search</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/40">For stores</p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li><Link href="/dashboard" className="hover:text-[var(--brand-lime)]">Store dashboard</Link></li>
            <li><Link href="/onboarding" className="hover:text-[var(--brand-lime)]">List your store</Link></li>
            <li><Link href="/dashboard/subscription" className="hover:text-[var(--brand-lime)]">Pricing</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06] py-8 text-center text-xs text-white/35">
        BAZZR · Mysore · Serenviya Technologies · {new Date().getFullYear()}
      </div>
    </footer>
  );
}
