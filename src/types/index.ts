import type { InferSelectModel } from "drizzle-orm";
import type {
  users,
  collections,
  products,
  affiliateLinks,
  clicks,
} from "@/lib/db/schema";

export type User = InferSelectModel<typeof users>;
export type Collection = InferSelectModel<typeof collections>;
export type Product = InferSelectModel<typeof products>;
export type AffiliateLink = InferSelectModel<typeof affiliateLinks>;
export type Click = InferSelectModel<typeof clicks>;

export type ProductWithLinks = Product & {
  affiliateLinks: AffiliateLink[];
};

export type CollectionWithProducts = Collection & {
  products: ProductWithLinks[];
};

export type UserWithCollections = User & {
  collections: Collection[];
};

export type SocialLinks = {
  instagram?: string;
  youtube?: string;
  tiktok?: string;
  twitter?: string;
  website?: string;
};

export type ClickAnalytics = {
  totalClicks: number;
  clicksByDay: { date: string; clicks: number }[];
  topProducts: { productId: string; title: string; clicks: number }[];
  topCountries: { country: string; clicks: number }[];
  topReferrers: { referrer: string; clicks: number }[];
};
