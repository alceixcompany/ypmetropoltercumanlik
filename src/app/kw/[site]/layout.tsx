import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { getKwSite, kwSiteForHost, YP, telLink } from "@/lib/kw/sites";
import { Header, MobileBar } from "@/components/kw/ui";
import { Footer, JsonLd, contactOf, orgJsonLd } from "@/components/kw/blocks";
import "../kw.css";

export default async function KwLayout({ children, params }: { children: React.ReactNode; params: Promise<{ site: string }> }) {
  const { site: id } = await params;
  const site = getKwSite(id);
  if (!site) notFound();
  // The tree is only reachable through the site's own domain (or a preview flag).
  const h = await headers();
  const hostSite = kwSiteForHost(h.get("x-forwarded-host") || h.get("host"));
  if (hostSite?.id !== site.id && process.env.KW_PREVIEW !== "1") notFound();

  const t = site.theme;
  const style = {
    "--kw-primary": t.primary,
    "--kw-primary-dark": t.primaryDark,
    "--kw-accent": t.accent,
    "--kw-bg": t.bg,
    "--kw-surface": t.surface,
    "--kw-text": t.text,
    "--kw-radius": `${t.radius}px`,
    "--kw-heading": t.heading === "serif" ? "var(--font-marcellus), Georgia, serif" : "var(--font-dm-sans), system-ui, sans-serif",
  } as React.CSSProperties;
  const nav = [
    ...site.pages.slice(0, 4).map((p) => ({ href: `/${p.slug}`, label: p.nav })),
    { href: "/blog", label: "Blog" },
    { href: "/iletisim", label: "İletişim" },
  ];
  const c = contactOf(site);
  void telLink;
  void YP;
  return (
    <div className={`kw-root kw-hero-${t.hero}`} style={style} data-site={site.id}>
      <Header site={site.id} brand={site.brand} tagline={site.tagline} nav={nav} c={c} />
      <main>{children}</main>
      <Footer site={site} />
      <MobileBar site={site.id} c={c} />
      <JsonLd data={orgJsonLd(site)} />
    </div>
  );
}
