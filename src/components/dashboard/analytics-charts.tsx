"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardTitle, CardContent } from "@/components/ui/card";

interface AnalyticsChartsProps {
  clicksByDay: { date: string; clicks: number }[];
  topProducts: { productId: string; title: string; clicks: number }[];
  topCountries: { country: string | null; clicks: number }[];
  topReferrers: { referrer: string | null; clicks: number }[];
}

export function AnalyticsCharts({
  clicksByDay,
  topProducts,
  topCountries,
  topReferrers,
}: AnalyticsChartsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="lg:col-span-2">
        <CardTitle className="mb-4">Clicks Over Time</CardTitle>
        <CardContent>
          {clicksByDay.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={clicksByDay}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis dataKey="date" fontSize={12} stroke="#78716c" />
                <YAxis fontSize={12} stroke="#78716c" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="clicks"
                  stroke="#c9a84c"
                  fill="#e8d59a"
                  fillOpacity={0.4}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-12 text-center text-sm text-stone-400">
              No click data yet. Share your storefront to start tracking!
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardTitle className="mb-4">Top Products</CardTitle>
        <CardContent>
          {topProducts.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={topProducts} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
                <XAxis type="number" fontSize={12} stroke="#78716c" />
                <YAxis
                  type="category"
                  dataKey="title"
                  fontSize={12}
                  stroke="#78716c"
                  width={120}
                />
                <Tooltip />
                <Bar dataKey="clicks" fill="#c9a84c" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="py-8 text-center text-sm text-stone-400">
              No product clicks yet.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardTitle className="mb-4">Top Countries</CardTitle>
        <CardContent>
          {topCountries.length > 0 ? (
            <div className="space-y-3">
              {topCountries.map((c) => (
                <div
                  key={c.country}
                  className="flex items-center justify-between"
                >
                  <span className="text-sm text-stone-700">
                    {c.country || "Unknown"}
                  </span>
                  <span className="font-mono text-sm font-medium">
                    {c.clicks}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-stone-400">
              No country data yet.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardTitle className="mb-4">Top Referrers</CardTitle>
        <CardContent>
          {topReferrers.length > 0 ? (
            <div className="space-y-3">
              {topReferrers.map((r) => (
                <div
                  key={r.referrer}
                  className="flex items-center justify-between"
                >
                  <span className="truncate text-sm text-stone-700">
                    {r.referrer || "Direct"}
                  </span>
                  <span className="ml-2 font-mono text-sm font-medium">
                    {r.clicks}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-stone-400">
              No referrer data yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
