import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, isLocale, LOCALES, dir as dirOf } from "@/lib/i18n";
import { freebuff } from "@/lib/freebuff";

const AUTH_PREFIX = "/auth/freebuff";

function resolveLocale(req: NextRequest): { locale: string; dir: "rtl" | "ltr" } {
  const path = req.nextUrl.pathname;
  if (path.startsWith("/admin") || path.startsWith("/api")) return { locale: "", dir: "ltr" };
  const seg = path.split("/")[1] ?? "";
  const locale = isLocale(seg)
    ? seg
    : ((req.cookies.get("locale")?.value &&
        isLocale(req.cookies.get("locale")!.value) &&
        req.cookies.get("locale")!.value) ||
      DEFAULT_LOCALE);
  return { locale, dir: dirOf(locale as (typeof LOCALES)[number]) };
}

/**
 * Next 16 proxy (before Next 16: middleware.ts).
 * 1) Resolves the active locale into request headers for the root layout.
 * 2) Refreshes Freebuff sessions before rendering (freebuff.proxy behavior).
 */
export async function proxy(req: NextRequest) {
  const { locale, dir } = resolveLocale(req);
  const isAuthRoute = req.nextUrl.pathname.startsWith(AUTH_PREFIX);

  if (isAuthRoute) {
    const headers = new Headers(req.headers);
    headers.set("x-locale", locale);
    headers.set("x-dir", dir);
    return NextResponse.next({ request: { headers } });
  }

  // ── freebuff.proxy internals, extended with locale headers ──
  const { cookies: setCookies } = await freebuff.auth.authenticate(req);
  if (setCookies.length === 0) {
    const headers = new Headers(req.headers);
    headers.set("x-locale", locale);
    headers.set("x-dir", dir);
    return NextResponse.next({ request: { headers } });
  }

  const refreshed = setCookies.map((line) => {
    const pair = line.split(";")[0];
    const index = pair.indexOf("=");
    const value = pair.slice(index + 1).trim();
    return {
      name: pair.slice(0, index).trim(),
      value: /;\s*max-age=0(?:;|$)/i.test(line) ? "" : value,
    };
  });
  const refreshNames = new Set(refreshed.map((u) => u.name));
  const keptHeaders = (req.headers.get("cookie") ?? "")
    .split(";")
    .map((p) => p.trim())
    .filter((p) => p && !refreshNames.has(p.slice(0, p.indexOf("="))));
  for (const u of refreshed) if (u.value) keptHeaders.push(`${u.name}=${u.value}`);

  const headers = new Headers(req.headers);
  headers.set("x-locale", locale);
  headers.set("x-dir", dir);
  headers.set("cookie", keptHeaders.join("; "));

  const response = NextResponse.next({ request: { headers } });
  for (const cookie of setCookies) response.headers.append("Set-Cookie", cookie);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
