import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { products } from "@/lib/db/schema";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const [product] = await db
    .insert(products)
    .values({
      collectionId: body.collectionId,
      userId: user.id,
      title: body.title,
      description: body.description || null,
      imageUrl: body.imageUrl || null,
      priceHint: body.priceHint || null,
      sortOrder: body.sortOrder || 0,
    })
    .returning();

  return NextResponse.json(product);
}
