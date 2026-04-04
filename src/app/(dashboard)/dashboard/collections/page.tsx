import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { collections } from "@/lib/db/schema";
import { eq, asc } from "drizzle-orm";
import { CollectionsList } from "@/components/dashboard/collections-list";

export default async function CollectionsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const userCollections = await db
    .select()
    .from(collections)
    .where(eq(collections.userId, user.id))
    .orderBy(asc(collections.sortOrder));

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Collections</h1>
      <CollectionsList
        collections={userCollections}
        userId={user.id}
      />
    </div>
  );
}
