import { getKwSite, getPosts, siteUrl } from "@/lib/kw/sites";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) return new Response("Not found", { status: 404 });
  const today = new Date().toISOString().slice(0, 10);
  const urls: { loc: string; lastmod: string; pr: string }[] = [
    { loc: siteUrl(site), lastmod: today, pr: "1.0" },
    ...site.pages.map((p) => ({ loc: siteUrl(site, `/${p.slug}`), lastmod: today, pr: "0.9" })),
    { loc: siteUrl(site, "/blog"), lastmod: today, pr: "0.7" },
    { loc: siteUrl(site, "/iletisim"), lastmod: today, pr: "0.6" },
    ...getPosts(site.id).map((p) => ({ loc: siteUrl(site, `/blog/${p.slug}`), lastmod: p.date, pr: "0.7" })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `<url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.pr}</priority></url>`)
    .join("\n")}\n</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
