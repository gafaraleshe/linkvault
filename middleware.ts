import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { detectCountry } from "@/lib/geo-detect";

export async function middleware(request: NextRequest) {
  // Geo detection — resolve the visitor's country from edge headers and
  // stash it in a cookie so /api/click/[productId] can route to the right
  // regional affiliate link. (Next.js removed `request.geo` in v15.)
  const country = detectCountry(request.headers);
  const response = await updateSession(request);
  if (country) {
    response.cookies.set("visitor-country", country, {
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60, // 1 hour
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
