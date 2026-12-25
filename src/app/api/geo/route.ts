import { NextResponse, type NextRequest } from "next/server";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const ipCountryCache = new Map<string, { country: string | null; expiresAt: number }>();
const CACHE_TTL_MS = 60 * 60 * 1000;

function extractClientIp(request: NextRequest): string | null {
  const candidates = [
    request.headers.get("cf-connecting-ip"),
    request.headers.get("x-real-ip"),
    request.headers.get("x-forwarded-for")?.split(",")[0],
  ];
  for (const raw of candidates) {
    const ip = (raw || "").trim();
    if (!ip) continue;
    // Skip private/loopback ranges
    if (
      ip === "::1" ||
      ip.startsWith("127.") ||
      ip.startsWith("10.") ||
      ip.startsWith("192.168.") ||
      ip.startsWith("172.16.") ||
      ip.startsWith("172.17.") ||
      ip.startsWith("172.18.") ||
      ip.startsWith("172.19.") ||
      ip.startsWith("172.2") ||
      ip.startsWith("172.30.") ||
      ip.startsWith("172.31.")
    ) {
      continue;
    }
    return ip;
  }
  return null;
}

async function lookupCountryByIp(ip: string): Promise<string | null> {
  const now = Date.now();
  const cached = ipCountryCache.get(ip);
  if (cached && cached.expiresAt > now) {
    return cached.country;
  }
  try {
    const res = await fetch(`https://get.geojs.io/v1/ip/country/${encodeURIComponent(ip)}.json`, {
      signal: AbortSignal.timeout(1500),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { country?: string };
    const code = (data?.country || "").trim().toUpperCase();
    const valid = /^[A-Z]{2}$/.test(code) && code !== "XX" ? code : null;
    if (ipCountryCache.size > 5000) {
      ipCountryCache.clear();
    }
    ipCountryCache.set(ip, { country: valid, expiresAt: now + CACHE_TTL_MS });
    return valid;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const queryCountry = request.nextUrl.searchParams.get("country");
  const headerCountry =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    request.headers.get("x-country-code") ||
    request.headers.get("x-country") ||
    request.headers.get("x-geo-country");

  let country = (queryCountry || headerCountry || "").trim().toUpperCase() || null;

  // Hostinger does not inject x-vercel-ip-country — fall back to a fast cached IP lookup.
  if (!country) {
    const clientIp = extractClientIp(request);
    if (clientIp) {
      country = await lookupCountryByIp(clientIp);
    }
  }

  return NextResponse.json(
    { country },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      },
    },
  );
}
