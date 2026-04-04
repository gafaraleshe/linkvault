import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { db } from "@/lib/db";
import { collections, products, affiliateLinks } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";
import { CollectionEditor } from "@/components/dashboard/collection-editor";

export default async function EditCollectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [collection] = await db
    .select()
    .from(collections)
    .where(eq(collections.id, id))
    .limit(1);

  if (!collection || collection.userId !== user.id) notFound();

  const collectionProducts = await db
    .select()
    .from(products)
    .where(eq(products.collectionId, id))
    .orderBy(asc(products.sortOrder));

  const productIds = collectionProducts.map((p) => p.id);
  let links: (typeof affiliateLinks.$inferSelect)[] = [];
  if (productIds.length > 0) {
    links = await db
      .select()
      .from(affiliateLinks)
      .where(
        eq(affiliateLinks.productId, collectionProducts[0]?.id)
      );
    // Fetch all links for all products
    const allLinks = await Promise.all(
      productIds.map((pid) =>
        db
          .select()
          .from(affiliateLinks)
          .where(eq(affiliateLinks.productId, pid))
      )
    );
    links = allLinks.flat();
  }

  const productsWithLinks = collectionProducts.map((product) => ({
    ...product,
    affiliateLinks: links.filter((l) => l.productId === product.id),
  }));

  return (
    <div>
      <CollectionEditor
        collection={collection}
        products={productsWithLinks}
        userId={user.id}
      />
    </div>
  );
}
