"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { PublicNav } from "@/components/public-nav";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { StoreCard } from "@/lib/types";

function SearchResultsInner({ stores }: { stores: StoreCard[] }) {
  const params = useSearchParams();
  const q = (params.get("q") ?? "").toLowerCase().trim();
  const category = params.get("category") ?? "";
  const area = params.get("area") ?? "";

  const filtered = useMemo(() => {
    return stores.filter((s) => {
      const hay = `${s.name} ${s.location} ${s.categories.join(" ")} ${s.bio ?? ""}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (category && !s.categories.some((c) => c.toLowerCase() === category.toLowerCase())) return false;
      if (area && !s.location.toLowerCase().includes(area.toLowerCase())) return false;
      return true;
    });
  }, [stores, q, category, area]);

  return (
    <>
      <h1 className="text-3xl font-extrabold tracking-tight [font-family:var(--font-syne)]">Search</h1>
      <form className="mt-8 flex flex-col gap-3 sm:flex-row" action="/search">
        <Input name="q" defaultValue={q} placeholder="Store, style, or keyword" className="flex-1" />
        <Input name="category" defaultValue={category} placeholder="Category" className="sm:max-w-[160px]" />
        <Input name="area" defaultValue={area} placeholder="Area" className="sm:max-w-[160px]" />
        <button
          type="submit"
          className="rounded-full bg-[var(--brand-lime)] px-6 py-2 text-sm font-semibold text-[#111]"
        >
          Search
        </button>
      </form>

      <p className="mt-6 text-sm text-[var(--muted)]">
        {filtered.length} store{filtered.length === 1 ? "" : "s"} found
      </p>

      {filtered.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-[var(--hairline)] p-16 text-center">
          <p className="text-lg font-semibold">No matches</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Try a broader keyword or browse all stores.</p>
          <Link href="/" className="mt-6 inline-block text-sm font-semibold text-[var(--brand-coral)]">
            Back to discover →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((store) => (
            <Link
              key={store.id}
              href={`/stores/${store.slug}`}
              className="group overflow-hidden rounded-2xl border border-[var(--hairline)] bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] bg-neutral-900">
                {store.cover_url && (
                  <Image src={store.cover_url} alt="" fill className="object-cover transition group-hover:scale-105" />
                )}
              </div>
              <div className="p-5">
                <p className="font-bold [font-family:var(--font-syne)]">{store.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{store.location}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {store.categories.slice(0, 3).map((c) => (
                    <Badge key={c} variant="secondary">
                      {c}
                    </Badge>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}

export function SearchView({ stores }: { stores: StoreCard[] }) {
  return (
    <div className="public-shell min-h-screen">
      <PublicNav />
      <div className="mx-auto max-w-[1100px] px-6 py-16 md:px-10">
        <Suspense fallback={<p className="text-[var(--muted)]">Loading search…</p>}>
          <SearchResultsInner stores={stores} />
        </Suspense>
      </div>
    </div>
  );
}
