export type Offer = {
  id: string;
  title: string;
  discount_type: string;
  min_spend: number | null;
  expires_at: string;
  active: boolean;
};

export type CatalogItem = {
  id: string;
  store_id: string;
  image_url: string;
  product_type: string | null;
  price_range: string | null;
};

export type StoreCard = {
  id: string;
  slug: string;
  name: string;
  location: string;
  categories: string[];
  bio?: string;
  open_hours?: string;
  whatsapp_e164?: string;
  cover_url?: string | null;
  offers?: Offer[];
};

export type StoreDetail = StoreCard & {
  offers: Offer[];
  catalog: CatalogItem[];
};

export type Banner = {
  id: string;
  store_id: string;
  headline: string;
  subline: string;
  gradient: string;
  store_name?: string;
  store_slug?: string;
  category?: string;
};
