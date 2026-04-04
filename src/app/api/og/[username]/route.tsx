import { ImageResponse } from "next/og";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);

  if (!user) {
    return new Response("User not found", { status: 404 });
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#faf8f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          {user.avatarUrl && (
            <img
              src={user.avatarUrl}
              alt=""
              width={100}
              height={100}
              style={{ borderRadius: "50%" }}
            />
          )}
          <div
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: "#1a1a1a",
            }}
          >
            {user.displayName}
          </div>
          {user.bio && (
            <div
              style={{
                fontSize: 24,
                color: "#78716c",
                maxWidth: "600px",
                textAlign: "center",
              }}
            >
              {user.bio}
            </div>
          )}
          <div
            style={{
              fontSize: 20,
              color: "#c9a84c",
              marginTop: "8px",
            }}
          >
            LinkVault
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
