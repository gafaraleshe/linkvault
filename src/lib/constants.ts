export const APP_NAME = "LinkVault";
export const APP_DESCRIPTION =
  "Create your storefront for product recommendations with smart affiliate link routing.";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const AFFILIATE_NETWORKS = [
  "amazon",
  "impact",
  "cj",
  "shareasale",
  "awin",
  "ltk",
  "direct",
  "other",
] as const;

export const REGIONS = [
  { code: "default", name: "Default (Worldwide)" },
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "JP", name: "Japan" },
  { code: "IT", name: "Italy" },
  { code: "ES", name: "Spain" },
  { code: "NL", name: "Netherlands" },
  { code: "BR", name: "Brazil" },
  { code: "IN", name: "India" },
] as const;
