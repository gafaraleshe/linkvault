import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { users, collections } from "@/lib/db/schema";
import { eq, and, asc } from "drizzle-orm";
import type { Metadata } from "next";
import { APP_URL } from "@/lib/constants";
import { StorefrontProfile } from "@/components/storefront/storefront-profile";
import { CollectionCard } from "@/components/storefront/collection-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ username: string }>;
}): Promise<Metadata> {
  const { username } = await params;
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (!user) return {};

  return {
    title: `${user.displayName} — LinkVault`,
    description: user.bio || `Check out ${user.displayName}'s product recommendations`,
    openGraph: {
      title: `${user.displayName} — LinkVault`,
      description: user.bio || `Check out ${user.displayName}'s product recommendations`,
      images: [`${APP_URL}/api/og/${username}`],
    },
  };
}

export default async function StorefrontPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (!user) notFound();

  const userCollections = await db
    .select()
    .from(collections)
    .where(
      and(eq(collections.userId, user.id), eq(collections.isPublished, true))
    )
    .orderBy(asc(collections.sortOrder));

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <StorefrontProfile user={user} />
      <div className="mt-8 space-y-4">
        {userCollections.map((collection) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            username={username}
          />
        ))}
        {userCollections.length === 0 && (
          <p className="text-center text-slate-400">
            No collections to show yet.
          </p>
        )}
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
