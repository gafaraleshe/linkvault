import { type NextRequest, NextResponse } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  // Geo detection — set country cookie for click routing
  const country = (request as NextRequest & { geo?: { country?: string } }).geo?.country || "US";
  const response = await updateSession(request);
  response.cookies.set("visitor-country", country, {
    httpOnly: false,
    path: "/",
    maxAge: 60 * 60, // 1 hour
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
