import { db } from "./db";
import { affiliateLinks } from "./db/schema";
import { eq } from "drizzle-orm";

export async function getGeoMatchedLink(
  productId: string,
  visitorCountry: string | null
): Promise<string | null> {
  const links = await db
    .select()
    .from(affiliateLinks)
    .where(eq(affiliateLinks.productId, productId));

  if (links.length === 0) return null;

  // Try to find a link matching the visitor's country
  if (visitorCountry) {
    const regionMatch = links.find(
      (l) => l.region.toUpperCase() === visitorCountry.toUpperCase()
    );
    if (regionMatch) return regionMatch.url;
  }

  // Fall back to "default" region
  const defaultLink = links.find(
    (l) => l.region.toLowerCase() === "default"
  );
  if (defaultLink) return defaultLink.url;

  // Fall back to first available link
  return links[0].url;
}
