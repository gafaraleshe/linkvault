import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { detectCountry } from "@/lib/geo-detect";

export async function middleware(request: NextRequest) {
  // Geo detection — resolve the visitor's country from edge headers and
  // stash it in a cookie so /api/click/[productId] can route to the right
  // regional affiliate link. (Next.js removed `request.geo` in v15.)
  const country = detectCountry(request.headers);

  // Only the dashboard requires an authenticated session. Public marketing
  // and storefront pages must keep rendering even when Supabase isn't
  // configured, so we never run auth (and never risk a 500) on them.
  const needsAuth = request.nextUrl.pathname.startsWith("/dashboard");
  const response = needsAuth
    ? await updateSession(request)
    : NextResponse.next({ request });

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
