/**
 * Resolve a visitor's ISO country code from edge/CDN request headers.
 * Works on Vercel (`x-vercel-ip-country`), Cloudflare (`cf-ipcountry`),
 * and other proxies that forward a country header. Returns an uppercase
 * two-letter code, or null when the country can't be determined.
 *
 * Kept dependency-free so it can run inside the edge middleware bundle.
 */
export function detectCountry(headers: Headers): string | null {
  const candidates = [
    headers.get("x-vercel-ip-country"),
    headers.get("cf-ipcountry"),
    headers.get("x-country-code"),
    headers.get("x-geo-country"),
  ];

  for (const value of candidates) {
    if (value && value.length === 2 && value.toUpperCase() !== "XX") {
      return value.toUpperCase();
    }
  }

  return null;
}
