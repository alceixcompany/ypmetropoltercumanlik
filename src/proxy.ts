import { NextResponse, type NextRequest } from "next/server";
import { kwSiteForHost } from "@/lib/kw/sites";

/**
 * Keyword domains (apostilislemleri.net, noteronaylitercume.net, …) are served
 * by their own page tree under /kw/<site>, with their own design and content.
 * ypmetropoltercume.com keeps the main site and cannot reach /kw.
 */
const BASE = "/kw";

function hostOf(req: NextRequest) {
  return (req.headers.get("x-forwarded-host") || req.headers.get("host") || "").split(",")[0].trim().split(":")[0].toLowerCase();
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const host = hostOf(req);
  const site = kwSiteForHost(host);

  if (!site) {
    if (pathname === BASE || pathname.startsWith(`${BASE}/`)) {
      return NextResponse.rewrite(new URL("/404-kw", req.url));
    }
    return NextResponse.next();
  }

  // One canonical host per site (www ↔ apex).
  if (host !== site.host) {
    return NextResponse.redirect(`https://${site.host}${pathname}${search}`, 301);
  }

  // Shared admin panel and API.
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (pathname === BASE || pathname.startsWith(`${BASE}/`)) {
    return NextResponse.redirect(new URL("/", req.url), 301);
  }

  const clean = pathname.replace(/\/+$/, "") || "/";
  const known =
    clean === "/" ||
    clean === "/blog" ||
    clean.startsWith("/blog/") ||
    clean === "/iletisim" ||
    clean === "/sitemap.xml" ||
    clean === "/robots.txt" ||
    site.pages.some((p) => `/${p.slug}` === clean);

  // Old mirrored YP Metropol URLs on this domain → home page of the new site.
  if (!known) {
    return NextResponse.redirect(new URL("/", req.url), 301);
  }

  const url = req.nextUrl.clone();
  url.pathname = clean === "/" ? `${BASE}/${site.id}` : `${BASE}/${site.id}${clean}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next/|favicon\\.ico|kw-og/|yp-metropol/|beyvip/|.*\\.(?:png|jpg|jpeg|webp|svg|gif|ico|css|js|map|woff2?)$).*)"],
};
