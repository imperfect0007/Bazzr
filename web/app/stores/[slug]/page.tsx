import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ToastProvider } from "@/components/toast-context";
import { StoreDetailView } from "@/components/store-detail-view";
import { apiGet } from "@/lib/api";
import type { StoreDetail } from "@/lib/types";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const { store } = await apiGet<{ store: StoreDetail }>(`/v1/stores/${slug}`);
    return {
      title: `${store.name} · BAZZR`,
      description: store.bio || store.categories?.join(", "),
    };
  } catch {
    return { title: "Store · BAZZR" };
  }
}

export const dynamic = "force-dynamic";

export default async function StorePage({ params }: Props) {
  const { slug } = await params;
  let data: StoreDetail | null = null;
  try {
    const json = await apiGet<{ store: StoreDetail }>(`/v1/stores/${slug}`);
    data = json.store;
  } catch {
    notFound();
  }

  return (
    <ToastProvider>
      <StoreDetailView store={data!} />
    </ToastProvider>
  );
}
