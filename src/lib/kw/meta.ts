import type { Metadata } from "next";
import type { KwSite } from "./types";
import { siteUrl } from "./sites";

export function kwMeta(site: KwSite, path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  const url = siteUrl(site, path);
  const full = title.includes(site.brand) ? title : `${title} | ${site.brand}`;
  const finalTitle = full.length > 68 ? title : full;
  return {
    metadataBase: new URL(siteUrl(site)),
    title: { absolute: finalTitle },
    description,
    alternates: { canonical: url, languages: { "tr-TR": url } },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title: finalTitle, description, url, siteName: site.brand, locale: "tr_TR", type, images: [{ url: siteUrl(site, "/kw-og/" + site.id + ".png"), width: 1200, height: 630, alt: site.brand }] },
    twitter: { card: "summary_large_image", title: finalTitle, description },
    icons: { icon: [{ url: `/kw-og/${site.id}-icon.svg`, type: "image/svg+xml" }] },
    keywords: [site.keyword],
    other: { "geo.region": "TR-34", "geo.placename": "Mecidiyeköy, İstanbul" },
  };
}
