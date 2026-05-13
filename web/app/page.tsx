import { ToastProvider } from "@/components/toast-context";
import { HomeView } from "@/components/home-view";
import { apiGet } from "@/lib/api";
import type { Banner, StoreCard } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let stores: StoreCard[] = [];
  let banners: Banner[] = [];
  try {
    const [s, b] = await Promise.all([
      apiGet<{ stores: StoreCard[] }>("/v1/stores"),
      apiGet<{ banners: Banner[] }>("/v1/banners"),
    ]);
    stores = s.stores;
    banners = b.banners;
  } catch {
    /* backend may be down during first paint */
  }

  return (
    <ToastProvider>
      <HomeView initialStores={stores} initialBanners={banners} />
    </ToastProvider>
  );
}
