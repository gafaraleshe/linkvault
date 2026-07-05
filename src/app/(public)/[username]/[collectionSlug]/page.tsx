import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import {
  users,
  collections,
  products,
  affiliateLinks,
} from "@/lib/db/schema";
import { eq, and, asc } from "drizzle-orm";
import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import { StorefrontProfile } from "@/components/storefront/storefront-profile";
import { ProductCard } from "@/components/storefront/product-card";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string; collectionSlug: string }>;
}): Promise<Metadata> {
  const { username, collectionSlug } = await params;
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);
  if (!user) return {};

  const [collection] = await db
    .select()
    .from(collections)
    .where(
      and(eq(collections.userId, user.id), eq(collections.slug, collectionSlug))
    )
    .limit(1);
  if (!collection) return {};

  return {
    title: `${collection.title} — ${user.displayName} — LinkVault`,
    description:
      collection.description ||
      `${user.displayName}'s ${collection.title} collection`,
    openGraph: {
      title: `${collection.title} — ${user.displayName}`,
      description:
        collection.description ||
        `${user.displayName}'s ${collection.title} collection`,
      images: [`${APP_URL}/api/og/${username}`],
    },
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ username: string; collectionSlug: string }>;
}) {
  const { username, collectionSlug } = await params;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);
  if (!user) notFound();

  const [collection] = await db
    .select()
    .from(collections)
    .where(
      and(
        eq(collections.userId, user.id),
        eq(collections.slug, collectionSlug),
        eq(collections.isPublished, true)
      )
    )
    .limit(1);
  if (!collection) notFound();

  const collectionProducts = await db
    .select()
    .from(products)
    .where(eq(products.collectionId, collection.id))
    .orderBy(asc(products.sortOrder));

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <Link
        href={`/${username}`}
        className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {user.displayName}
      </Link>

      <StorefrontProfile user={user} />

      <div className="mt-8">
        <h2 className="mb-2 text-xl font-bold text-slate-900">
          {collection.title}
        </h2>
        {collection.description && (
          <p className="mb-6 text-slate-600">{collection.description}</p>
        )}

        <div className="space-y-4">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {collectionProducts.length === 0 && (
            <p className="text-center text-slate-400">
              No products in this collection yet.
            </p>
          )}
        </div>
      </div>

      <footer className="mt-12 text-center">
        <p className="text-xs text-slate-400">
          Powered by{" "}
          <Link href="/" className="text-violet-600 hover:underline">
            LinkVault
          </Link>
        </p>
      </footer>
    </div>
  );
}
