"use client";

import { Globe, MousePointerClick } from "lucide-react";

const collections = [
  { name: "My Camera Gear", items: 12 },
  { name: "Desk Setup 2026", items: 8 },
  { name: "Travel Essentials", items: 15 },
];

const routes = [
  { flag: "🇺🇸", region: "United States", network: "Amazon.com", pay: "+$4.20" },
  { flag: "🇬🇧", region: "United Kingdom", network: "Amazon.co.uk", pay: "+£3.10" },
  { flag: "🇩🇪", region: "Germany", network: "Awin · MediaMarkt", pay: "+€3.80" },
  { flag: "🇯🇵", region: "Japan", network: "Rakuten", pay: "+¥520" },
];

/**
 * The hero protagonist — a storefront + smart geo-routing panel, the
 * LinkVault analogue of InvoiceFlow's product dashboard mock.
 */
export function StorefrontMock() {
  return (
    <div className="mkt-panel overflow-hidden rounded-2xl">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-[var(--mkt-hairline)] bg-[var(--mkt-surface-0)] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 truncate rounded-md bg-[var(--mkt-surface-2)] px-3 py-1 text-center text-[12px] text-[var(--mkt-ink-subtle)]">
          linkvault.app/@creator
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-2">
        {/* storefront preview */}
        <div className="border-b border-[var(--mkt-hairline)] p-6 md:border-b-0 md:border-r">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-[var(--mkt-primary)] to-[#c4b5fd] text-[15px] font-bold text-white">
              C
            </div>
            <div>
              <div className="text-[15px] font-semibold text-[var(--mkt-ink)]">
                @creator
              </div>
              <div className="text-[12px] text-[var(--mkt-ink-subtle)]">
                Tech reviewer & photographer
              </div>
            </div>
          </div>
          <div className="mt-5 space-y-2.5">
            {collections.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-lg border border-[var(--mkt-hairline)] bg-[var(--mkt-surface-2)] px-3.5 py-3"
              >
                <span className="text-[13px] font-medium text-[var(--mkt-ink-muted)]">
                  {c.name}
                </span>
                <span className="text-[11px] text-[var(--mkt-ink-tertiary)]">
                  {c.items} items
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* geo-routing panel */}
        <div className="p-6">
          <div className="flex items-center gap-2 text-[var(--mkt-primary-hover)]">
            <Globe className="h-4 w-4" />
            <span className="mkt-eyebrow">Smart routing</span>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-[var(--mkt-ink-subtle)]">
            One product · one click · routed to the link that pays where each
            visitor shops.
          </p>
          <div className="mt-4 space-y-2">
            {routes.map((r) => (
              <div
                key={r.region}
                className="flex items-center gap-3 rounded-lg border border-[var(--mkt-hairline)] bg-[var(--mkt-surface-2)] px-3 py-2.5"
              >
                <span className="text-[16px]">{r.flag}</span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-medium text-[var(--mkt-ink)]">
                    {r.region}
                  </div>
                  <div className="truncate text-[11px] text-[var(--mkt-ink-tertiary)]">
                    {r.network}
                  </div>
                </div>
                <span className="rounded-md bg-[color-mix(in_oklab,var(--mkt-success)_18%,transparent)] px-2 py-0.5 text-[11px] font-semibold text-[#7fe0a0]">
                  {r.pay}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-[11px] text-[var(--mkt-ink-tertiary)]">
            <MousePointerClick className="h-3.5 w-3.5" />
            Every click tracked by country
          </div>
        </div>
      </div>
    </div>
  );
}
