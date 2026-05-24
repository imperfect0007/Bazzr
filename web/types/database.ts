export type UserRole = "shopper" | "store_owner" | "admin" | "super_admin";
export type StoreStatus = "pending" | "approved" | "rejected" | "inactive";
export type SubscriptionTier = "free" | "spotlight" | "amplify";
export type ShopperEventType =
  | "planning_to_visit"
  | "wishlist_save"
  | "offer_view"
  | "offer_click"
  | "catalog_view"
  | "catalog_click"
  | "alert_subscribe"
  | "alert_open"
  | "storefront_view";

export type OfferStatus = "draft" | "active" | "paused" | "expired" | "archived";
export type StoreMemberRole = "owner" | "manager" | "staff";
export type AlertChannel = "whatsapp" | "email" | "push";
export type CampaignStatus = "draft" | "scheduled" | "sending" | "sent" | "failed" | "cancelled";
export type DeliveryStatus = "queued" | "sent" | "delivered" | "failed" | "opened" | "clicked";

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: UserRole;
          full_name: string | null;
          phone: string | null;
          city: string | null;
          area: string | null;
          avatar_url: string | null;
          alert_preferences: Json | null;
          created_at: string;
          updated_at: string | null;
        };
        Insert: { id: string; role?: UserRole; full_name?: string | null; phone?: string | null; city?: string | null; area?: string | null; avatar_url?: string | null; alert_preferences?: Json | null };
        Update: {
          role?: UserRole;
          full_name?: string | null;
          phone?: string | null;
          city?: string | null;
          area?: string | null;
          avatar_url?: string | null;
          alert_preferences?: Json | null;
        };
        Relationships: [];
      };
      stores: {
        Row: {
          id: string;
          owner_id: string | null;
          slug: string;
          name: string;
          location: string;
          categories: string[];
          bio: string | null;
          open_hours: string | null;
          whatsapp_e164: string | null;
          status: StoreStatus;
          subscription_tier: SubscriptionTier;
          trial_ends_at: string | null;
          logo_url: string | null;
          cover_url: string | null;
          city_id: string | null;
          gst_or_trade_name: string | null;
          flagged_inactive: boolean | null;
          email: string | null;
          address: string | null;
          locality: string | null;
          open_hours_json: Json | null;
          is_verified: boolean | null;
          is_active: boolean | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          slug: string;
          name: string;
          location: string;
          owner_id?: string | null;
          categories?: string[];
          bio?: string | null;
          open_hours?: string | null;
          whatsapp_e164?: string | null;
          status?: StoreStatus;
          subscription_tier?: SubscriptionTier;
          trial_ends_at?: string | null;
          logo_url?: string | null;
          cover_url?: string | null;
          city_id?: string | null;
          gst_or_trade_name?: string | null;
          flagged_inactive?: boolean | null;
        };
        Update: {
          owner_id?: string | null;
          slug?: string;
          name?: string;
          location?: string;
          categories?: string[];
          bio?: string | null;
          open_hours?: string | null;
          whatsapp_e164?: string | null;
          status?: StoreStatus;
          subscription_tier?: SubscriptionTier;
          trial_ends_at?: string | null;
          logo_url?: string | null;
          cover_url?: string | null;
          city_id?: string | null;
          gst_or_trade_name?: string | null;
          flagged_inactive?: boolean | null;
          email?: string | null;
          address?: string | null;
          locality?: string | null;
          open_hours_json?: Json | null;
          is_verified?: boolean | null;
          is_active?: boolean | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      offers: {
        Row: {
          id: string;
          store_id: string;
          title: string;
          discount_type: string;
          min_spend: number | null;
          expires_at: string;
          active: boolean;
          description: string | null;
          discount_value: number | null;
          banner_image: string | null;
          start_date: string | null;
          status: OfferStatus | null;
          created_by: string | null;
          view_count: number | null;
          click_count: number | null;
          updated_at: string | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          title: string;
          discount_type: string;
          expires_at: string;
          active?: boolean;
          min_spend?: number | null;
          description?: string | null;
          discount_value?: number | null;
          banner_image?: string | null;
          start_date?: string | null;
          status?: OfferStatus | null;
          created_by?: string | null;
        };
        Update: {
          store_id?: string;
          title?: string;
          discount_type?: string;
          expires_at?: string;
          active?: boolean;
          min_spend?: number | null;
          description?: string | null;
          discount_value?: number | null;
          banner_image?: string | null;
          start_date?: string | null;
          status?: OfferStatus | null;
          view_count?: number | null;
          click_count?: number | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      catalog_items: {
        Row: {
          id: string;
          store_id: string;
          image_url: string;
          product_type: string | null;
          price_range: string | null;
          sort_order: number | null;
          title: string | null;
          description: string | null;
          category: string | null;
          price: number | null;
          tags: string[] | null;
          is_featured: boolean | null;
          view_count: number | null;
          updated_at: string | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          image_url: string;
          product_type?: string | null;
          price_range?: string | null;
          sort_order?: number | null;
          title?: string | null;
          description?: string | null;
          category?: string | null;
          price?: number | null;
          tags?: string[] | null;
          is_featured?: boolean | null;
        };
        Update: {
          store_id?: string;
          image_url?: string;
          product_type?: string | null;
          price_range?: string | null;
          sort_order?: number | null;
          title?: string | null;
          description?: string | null;
          category?: string | null;
          price?: number | null;
          tags?: string[] | null;
          is_featured?: boolean | null;
          view_count?: number | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      homepage_banners: {
        Row: {
          id: string;
          store_id: string | null;
          headline: string;
          subline: string | null;
          gradient_key: string | null;
          active: boolean | null;
          sort_order: number | null;
          created_at: string;
        };
        Insert: {
          headline: string;
          store_id?: string | null;
          subline?: string | null;
          gradient_key?: string | null;
          active?: boolean | null;
          sort_order?: number | null;
        };
        Update: {
          store_id?: string | null;
          headline?: string;
          subline?: string | null;
          gradient_key?: string | null;
          active?: boolean | null;
          sort_order?: number | null;
        };
        Relationships: [];
      };
      visit_intents: {
        Row: {
          id: string;
          store_id: string;
          shopper_id: string;
          source: string | null;
          created_at: string;
        };
        Insert: { store_id: string; shopper_id: string; source?: string | null };
        Update: { store_id?: string; shopper_id?: string; source?: string | null };
        Relationships: [];
      };
      wishlist_stores: {
        Row: { id: string; store_id: string; shopper_id: string; created_at: string };
        Insert: { store_id: string; shopper_id: string };
        Update: { store_id?: string; shopper_id?: string };
        Relationships: [];
      };
      alert_subscriptions: {
        Row: {
          id: string;
          store_id: string;
          shopper_id: string;
          channel: AlertChannel | null;
          is_active: boolean | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          shopper_id: string;
          channel?: AlertChannel | null;
          is_active?: boolean | null;
        };
        Update: {
          store_id?: string;
          shopper_id?: string;
          channel?: AlertChannel | null;
          is_active?: boolean | null;
        };
        Relationships: [];
      };
      shopper_events: {
        Row: {
          id: string;
          store_id: string;
          shopper_id: string | null;
          event_type: ShopperEventType;
          offer_id: string | null;
          catalog_id: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          shopper_id?: string | null;
          event_type: ShopperEventType;
          offer_id?: string | null;
          catalog_id?: string | null;
          metadata?: Json | null;
        };
        Update: {
          store_id?: string;
          shopper_id?: string | null;
          event_type?: ShopperEventType;
          offer_id?: string | null;
          catalog_id?: string | null;
          metadata?: Json | null;
        };
        Relationships: [];
      };
      drops: {
        Row: {
          id: string;
          store_id: string;
          name: string;
          description: string | null;
          starts_at: string;
          notify_subscribers: boolean;
          created_at: string;
        };
        Insert: {
          store_id: string;
          name: string;
          starts_at: string;
          description?: string | null;
          notify_subscribers?: boolean;
        };
        Update: {
          store_id?: string;
          name?: string;
          starts_at?: string;
          description?: string | null;
          notify_subscribers?: boolean;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          id: string;
          store_id: string;
          message: string;
          channel: string;
          recipient_count: number | null;
          status: string;
          sent_at: string | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          message: string;
          channel?: string;
          recipient_count?: number;
          status?: string;
          sent_at?: string;
        };
        Update: {
          store_id?: string;
          message?: string;
          channel?: string;
          recipient_count?: number;
          status?: string;
          sent_at?: string;
        };
        Relationships: [];
      };
      cities: {
        Row: { id: string; name: string; slug: string; state: string | null; active: boolean };
        Insert: { name: string; slug: string; state?: string | null; active?: boolean };
        Update: { name?: string; slug?: string; state?: string | null; active?: boolean };
        Relationships: [];
      };
      admin_actions: {
        Row: {
          id: string;
          admin_id: string;
          action: string;
          target_type: string;
          target_id: string | null;
          payload: Json | null;
          created_at: string;
        };
        Insert: {
          admin_id: string;
          action: string;
          target_type: string;
          target_id?: string | null;
          payload?: Json | null;
        };
        Update: {
          admin_id?: string;
          action?: string;
          target_type?: string;
          target_id?: string | null;
          payload?: Json | null;
        };
        Relationships: [];
      };
      subscriptions: {
        Row: {
          id: string;
          store_id: string;
          tier: SubscriptionTier;
          status: string;
          trial_ends_at: string | null;
          current_period_end: string | null;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          store_id: string;
          tier?: SubscriptionTier;
          status?: string;
          trial_ends_at?: string | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
        };
        Update: {
          tier?: SubscriptionTier;
          status?: string;
          trial_ends_at?: string | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
        };
        Relationships: [];
      };
      store_members: {
        Row: {
          id: string;
          store_id: string;
          user_id: string;
          role: StoreMemberRole;
          invited_by: string | null;
          created_at: string;
        };
        Insert: {
          store_id: string;
          user_id: string;
          role?: StoreMemberRole;
          invited_by?: string | null;
        };
        Update: {
          role?: StoreMemberRole;
        };
        Relationships: [];
      };
      campaigns: {
        Row: {
          id: string;
          store_id: string;
          title: string;
          message: string;
          channel: AlertChannel;
          scheduled_at: string | null;
          sent_at: string | null;
          status: CampaignStatus;
          audience_filter_json: Json;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          store_id: string;
          title: string;
          message: string;
          channel?: AlertChannel;
          scheduled_at?: string | null;
          status?: CampaignStatus;
          audience_filter_json?: Json;
          created_by?: string | null;
        };
        Update: {
          title?: string;
          message?: string;
          channel?: AlertChannel;
          scheduled_at?: string | null;
          sent_at?: string | null;
          status?: CampaignStatus;
          audience_filter_json?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      notification_deliveries: {
        Row: {
          id: string;
          campaign_id: string;
          shopper_id: string | null;
          channel: AlertChannel;
          status: DeliveryStatus;
          delivered_at: string | null;
          opened_at: string | null;
          clicked_at: string | null;
          error_message: string | null;
          created_at: string;
        };
        Insert: {
          campaign_id: string;
          shopper_id?: string | null;
          channel: AlertChannel;
          status?: DeliveryStatus;
        };
        Update: {
          status?: DeliveryStatus;
          delivered_at?: string | null;
          opened_at?: string | null;
          clicked_at?: string | null;
          error_message?: string | null;
        };
        Relationships: [];
      };
      wishlist_items: {
        Row: {
          id: string;
          shopper_id: string;
          store_id: string;
          catalog_item_id: string | null;
          created_at: string;
        };
        Insert: {
          shopper_id: string;
          store_id: string;
          catalog_item_id?: string | null;
        };
        Update: Record<string, never>;
        Relationships: [];
      };
      event_dedup: {
        Row: { id: string; dedup_key: string; store_id: string; created_at: string };
        Insert: { dedup_key: string; store_id: string };
        Update: Record<string, never>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: UserRole;
      store_status: StoreStatus;
      subscription_tier: SubscriptionTier;
      shopper_event_type: ShopperEventType;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Store = Database["public"]["Tables"]["stores"]["Row"];
export type Offer = Database["public"]["Tables"]["offers"]["Row"];
export type CatalogItem = Database["public"]["Tables"]["catalog_items"]["Row"];
export type Drop = Database["public"]["Tables"]["drops"]["Row"];
export type Banner = Database["public"]["Tables"]["homepage_banners"]["Row"] & {
  stores?: Pick<Store, "name" | "slug" | "categories"> | null;
};

export type StoreWithRelations = Store & {
  offers?: Offer[];
  catalog_items?: CatalogItem[];
};
