import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users, clicks, collections, products } from "@/lib/db/schema";
import { eq, sql, desc } from "drizzle-orm";
import { Card, CardTitle, CardContent } from "@/components/ui/card";
import { AnalyticsCharts } from "@/components/dashboard/analytics-charts";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [totalClicks] = await db
    .select({ count: sql<number>`count(*)` })
    .from(clicks)
    .where(eq(clicks.userId, user.id));

  const [totalCollections] = await db
    .select({ count: sql<number>`count(*)` })
    .from(collections)
    .where(eq(collections.userId, user.id));

  const [totalProducts] = await db
    .select({ count: sql<number>`count(*)` })
    .from(products)
    .where(eq(products.userId, user.id));

  const clicksByDay = await db
    .select({
      date: sql<string>`to_char(clicked_at, 'YYYY-MM-DD')`,
      clicks: sql<number>`count(*)`,
    })
    .from(clicks)
    .where(eq(clicks.userId, user.id))
    .groupBy(sql`to_char(clicked_at, 'YYYY-MM-DD')`)
    .orderBy(sql`to_char(clicked_at, 'YYYY-MM-DD')`)
    .limit(30);

  const topProducts = await db
    .select({
      productId: clicks.productId,
      title: products.title,
      clicks: sql<number>`count(*)`,
    })
    .from(clicks)
    .innerJoin(products, eq(clicks.productId, products.id))
    .where(eq(clicks.userId, user.id))
    .groupBy(clicks.productId, products.title)
    .orderBy(desc(sql`count(*)`))
    .limit(5);

  const topCountries = await db
    .select({
      country: clicks.visitorCountry,
      clicks: sql<number>`count(*)`,
    })
    .from(clicks)
    .where(eq(clicks.userId, user.id))
    .groupBy(clicks.visitorCountry)
    .orderBy(desc(sql`count(*)`))
    .limit(10);

  const topReferrers = await db
    .select({
      referrer: clicks.referrer,
      clicks: sql<number>`count(*)`,
    })
    .from(clicks)
    .where(eq(clicks.userId, user.id))
    .groupBy(clicks.referrer)
    .orderBy(desc(sql`count(*)`))
    .limit(10);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent>
            <p className="text-sm text-slate-500">Total Clicks</p>
            <p className="mt-1 text-3xl font-bold">{totalClicks.count}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-slate-500">Collections</p>
            <p className="mt-1 text-3xl font-bold">{totalCollections.count}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-slate-500">Products</p>
            <p className="mt-1 text-3xl font-bold">{totalProducts.count}</p>
          </CardContent>
        </Card>
      </div>

      <AnalyticsCharts
        clicksByDay={clicksByDay}
        topProducts={topProducts}
        topCountries={topCountries}
        topReferrers={topReferrers}
      />
    </div>
  );
}
