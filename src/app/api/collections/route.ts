import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { collections } from "@/lib/db/schema";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const [collection] = await db
    .insert(collections)
    .values({
      userId: user.id,
      title: body.title,
      description: body.description || null,
      slug: body.slug,
      sortOrder: body.sortOrder || 0,
    })
    .returning();

  return NextResponse.json(collection);
}
