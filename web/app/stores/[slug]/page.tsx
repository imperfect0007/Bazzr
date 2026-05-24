import { notFound } from "next/navigation";
import { StoreDetailView } from "@/components/store-detail-view";
import { getStoreBySlug } from "@/data/mock";

export default async function StorePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const store = getStoreBySlug(slug);
  if (!store) notFound();
  return <StoreDetailView store={store} />;
}
