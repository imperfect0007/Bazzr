"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { getStoreBySlug, WISHLIST_SLUGS } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function AccountWishlistPage() {
  const items = WISHLIST_SLUGS.map((slug) => getStoreBySlug(slug)).filter(Boolean);

  return (
    <div>
      <h1 className="text-3xl font-extrabold tracking-tight text-white [font-family:var(--font-syne)]">Wishlist</h1>
      <p className="mt-2 text-white/50">Stores you saved for later.</p>

      {items.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the heart on any storefront to build your shortlist."
          action={<Button asChild><Link href="/discover">Discover stores</Link></Button>}
          className="mt-12"
        />
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {items.map((store) => store && (
            <motion.div key={store.slug} whileHover={{ y: -4 }}>
              <Link href={`/stores/${store.slug}`} className="block overflow-hidden rounded-2xl border border-white/8 bg-[#141414]">
                <div className="relative aspect-[16/10]">
                  {store.cover_url && <Image src={store.cover_url} alt="" fill className="object-cover" />}
                </div>
                <div className="p-5">
                  <p className="font-bold text-white [font-family:var(--font-syne)]">{store.name}</p>
                  <p className="mt-1 text-sm text-white/50">{store.location}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
