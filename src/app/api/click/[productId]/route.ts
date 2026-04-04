import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { clicks, products } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { getGeoMatchedLink } from "@/lib/geo";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ productId: string }> }
) {
  const { productId } = await params;
  const visitorCountry = request.cookies.get("visitor-country")?.value || null;
  const referrer = request.headers.get("referer") || null;
  const userAgent = request.headers.get("user-agent") || null;

  // Find the product to get collection and user info
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, productId))
    .limit(1);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  // Get geo-matched affiliate link
  const targetUrl = await getGeoMatchedLink(productId, visitorCountry);
  if (!targetUrl) {
    return NextResponse.json({ error: "No affiliate link found" }, { status: 404 });
  }

  // Log click asynchronously (don't block the redirect)
  db.insert(clicks)
    .values({
      productId,
      collectionId: product.collectionId,
      userId: product.userId,
      visitorCountry,
      referrer,
      userAgent,
    })
    .then(() => {})
    .catch(() => {});

  return NextResponse.redirect(targetUrl, 307);
}
