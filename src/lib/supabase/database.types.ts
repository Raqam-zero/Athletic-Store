import type {
  ProductAccordion,
  ProductCategory,
  ProductImage,
  ProductOptionGroup,
} from "@/data/products";
import type {
  CategoryCardTranslationFields,
  FaqTranslationFields,
  HeroSlideTranslationFields,
  JournalTranslationFields,
  PhotoBlockTranslationFields,
  ProductTranslationFields,
  ReviewTranslationFields,
  StandardCardTranslationFields,
} from "@/data/translations";
import type { LocalizedMap } from "@/i18n/localized";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface JournalSectionJson {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export type SiteNamespaceTranslations = LocalizedMap<Record<string, string>>;

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string;
          slug: string;
          name: string;
          subtitle: string;
          category: ProductCategory;
          category_label: string;
          subcategory: string;
          price: number;
          badge: "BEST SELLER" | "NEW" | null;
          is_best_seller: boolean;
          is_new_arrival: boolean;
          rating: number;
          review_count: number;
          description: string;
          highlights: string[];
          images: ProductImage[];
          options: ProductOptionGroup[];
          accordions: ProductAccordion[];
          translations: LocalizedMap<ProductTranslationFields>;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          subtitle: string;
          category: ProductCategory;
          category_label: string;
          subcategory: string;
          price: number;
          badge?: "BEST SELLER" | "NEW" | null;
          is_best_seller?: boolean;
          is_new_arrival?: boolean;
          rating?: number;
          review_count?: number;
          description: string;
          highlights?: string[];
          images?: ProductImage[];
          options?: ProductOptionGroup[];
          accordions?: ProductAccordion[];
          translations?: LocalizedMap<ProductTranslationFields>;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          handle: string;
          role: string;
          quote: string;
          portrait_image: string;
          portrait_alt: string;
          portrait_width: number;
          portrait_height: number;
          product_slug: string;
          product_name: string;
          product_price: string;
          product_image: string;
          translations: LocalizedMap<ReviewTranslationFields>;
          sort_order: number;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["reviews"]["Row"],
          "created_at" | "sort_order" | "translations"
        > & {
          translations?: LocalizedMap<ReviewTranslationFields>;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["reviews"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "reviews_product_slug_fkey";
            columns: ["product_slug"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["slug"];
          },
        ];
      };
      journal_articles: {
        Row: {
          slug: string;
          title: string;
          category: string;
          read_time: string;
          published_date: string;
          author: string;
          cover_image: string;
          cover_width: number;
          cover_height: number;
          hero_image: string;
          hero_width: number;
          hero_height: number;
          inline_image: string;
          inline_width: number;
          inline_height: number;
          inline_caption: string;
          excerpt: string;
          in_short: string[];
          intro: string;
          sections: JournalSectionJson[];
          pull_quote: string;
          short_version: string;
          sources: string[];
          translations: LocalizedMap<JournalTranslationFields>;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["journal_articles"]["Row"],
          "created_at" | "updated_at" | "sort_order" | "translations"
        > & {
          translations?: LocalizedMap<JournalTranslationFields>;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["journal_articles"]["Insert"]
        >;
        Relationships: [];
      };
      faqs: {
        Row: {
          id: number;
          category: "fuel" | "train" | "lift" | "orders";
          question: string;
          answer: string;
          translations: LocalizedMap<FaqTranslationFields>;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: number;
          category: "fuel" | "train" | "lift" | "orders";
          question: string;
          answer: string;
          translations?: LocalizedMap<FaqTranslationFields>;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["faqs"]["Insert"]>;
        Relationships: [];
      };
      home_hero_slides: {
        Row: {
          id: string;
          eyebrow: string;
          headline: string;
          subtitle: string;
          cta_label: string;
          cta_href: string;
          secondary_cta_label: string;
          secondary_cta_href: string;
          image: string;
          alt: string;
          width: number;
          height: number;
          translations: LocalizedMap<HeroSlideTranslationFields>;
          sort_order: number;
        };
        Insert: Omit<
          Database["public"]["Tables"]["home_hero_slides"]["Row"],
          "translations"
        > & {
          translations?: LocalizedMap<HeroSlideTranslationFields>;
        };
        Update: Partial<
          Database["public"]["Tables"]["home_hero_slides"]["Insert"]
        >;
        Relationships: [];
      };
      home_category_cards: {
        Row: {
          slug: ProductCategory;
          title: string;
          count: number;
          description: string;
          primary_image: string;
          hover_image: string;
          alt: string;
          width: number;
          height: number;
          translations: LocalizedMap<CategoryCardTranslationFields>;
          sort_order: number;
        };
        Insert: Omit<
          Database["public"]["Tables"]["home_category_cards"]["Row"],
          "translations"
        > & {
          translations?: LocalizedMap<CategoryCardTranslationFields>;
        };
        Update: Partial<
          Database["public"]["Tables"]["home_category_cards"]["Insert"]
        >;
        Relationships: [];
      };
      home_standard_cards: {
        Row: {
          card_index: string;
          metric: string;
          caption: string;
          image: string;
          alt: string;
          width: number;
          height: number;
          open_title: string;
          open_description: string;
          open_tag: string;
          translations: LocalizedMap<StandardCardTranslationFields>;
          sort_order: number;
        };
        Insert: Omit<
          Database["public"]["Tables"]["home_standard_cards"]["Row"],
          "translations"
        > & {
          translations?: LocalizedMap<StandardCardTranslationFields>;
        };
        Update: Partial<
          Database["public"]["Tables"]["home_standard_cards"]["Insert"]
        >;
        Relationships: [];
      };
      home_photo_blocks: {
        Row: {
          id: string;
          headline: string;
          cta_label: string;
          cta_href: string;
          image: string;
          alt: string;
          width: number;
          height: number;
          counter: string;
          translations: LocalizedMap<PhotoBlockTranslationFields>;
          sort_order: number;
        };
        Insert: Omit<
          Database["public"]["Tables"]["home_photo_blocks"]["Row"],
          "translations"
        > & {
          translations?: LocalizedMap<PhotoBlockTranslationFields>;
        };
        Update: Partial<
          Database["public"]["Tables"]["home_photo_blocks"]["Insert"]
        >;
        Relationships: [];
      };
      site_translations: {
        Row: {
          namespace: string;
          translations: SiteNamespaceTranslations;
          updated_at: string;
        };
        Insert: {
          namespace: string;
          translations: SiteNamespaceTranslations;
          updated_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["site_translations"]["Insert"]
        >;
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          promo_code: string;
          subscribed_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          promo_code?: string;
          subscribed_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["newsletter_subscribers"]["Insert"]
        >;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          topic: string;
          message: string;
          status: "new" | "read" | "replied";
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          topic: string;
          message: string;
          status?: "new" | "read" | "replied";
          created_at?: string;
        };
        Update: Partial<
          Database["public"]["Tables"]["contact_messages"]["Insert"]
        >;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          order_number: string;
          subtotal: number;
          discount: number;
          total: number;
          promo_code: string | null;
          order_note: string | null;
          payment_method: string;
          status: "pending" | "confirmed" | "shipped" | "cancelled";
          created_at: string;
        };
        Insert: {
          id?: string;
          order_number: string;
          subtotal: number;
          discount?: number;
          total: number;
          promo_code?: string | null;
          order_note?: string | null;
          payment_method?: string;
          status?: "pending" | "confirmed" | "shipped" | "cancelled";
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
        Relationships: [];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_slug: string;
          product_name: string;
          variant_label: string;
          unit_price: number;
          quantity: number;
        };
        Insert: {
          id?: string;
          order_id: string;
          product_slug: string;
          product_name: string;
          variant_label: string;
          unit_price: number;
          quantity: number;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_slug_fkey";
            columns: ["product_slug"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["slug"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      get_localized_text: {
        Args: {
          p_translations: Json;
          p_locale: string;
          p_field: string;
          p_fallback?: string;
        };
        Returns: string;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
