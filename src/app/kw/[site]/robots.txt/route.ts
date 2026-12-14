import { getKwSite, siteUrl } from "@/lib/kw/sites";

export async function GET(_req: Request, { params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) return new Response("Not found", { status: 404 });
  return new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: ${siteUrl(site, "/sitemap.xml")}\nHost: ${site.host}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
