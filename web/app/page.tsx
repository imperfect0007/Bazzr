import { HomeView } from "@/components/home-view";
import { BANNERS, getStoreCards } from "@/data/mock";

export default function HomePage() {
  return <HomeView initialStores={getStoreCards()} initialBanners={BANNERS} />;
}
