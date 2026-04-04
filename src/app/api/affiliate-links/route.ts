import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/lib/db";
import { affiliateLinks } from "@/lib/db/schema";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const [link] = await db
    .insert(affiliateLinks)
    .values({
      productId: body.productId,
      region: body.region,
      url: body.url,
      network: body.network || null,
    })
    .returning();

  return NextResponse.json(link);
}
