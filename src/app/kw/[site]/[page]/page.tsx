import Link from "next/link";
import { notFound } from "next/navigation";
import { getKwSite, siteUrl, YP } from "@/lib/kw/sites";
import { kwMeta } from "@/lib/kw/meta";
import { Crumbs, Cta, Faq, JsonLd, Sections, SideCard } from "@/components/kw/blocks";

type P = { params: Promise<{ site: string; page: string }> };

function find(site: string, page: string) {
  const s = getKwSite(site);
  const p = s?.pages.find((x) => x.slug === page);
  return s && p ? { s, p } : null;
}

export async function generateMetadata({ params }: P) {
  const { site, page } = await params;
  const f = find(site, page);
  if (!f) return {};
  return kwMeta(f.s, `/${f.p.slug}`, f.p.title, f.p.description);
}

export default async function KwPage({ params }: P) {
  const { site, page } = await params;
  const f = find(site, page);
  if (!f) notFound();
  const { s, p } = f;
  const others = s.pages.filter((x) => x.slug !== p.slug);
  return (
    <div className="kw-wrap kw-page">
      <Crumbs site={s} items={[{ name: p.h1, href: `/${p.slug}` }]} />
      <div className="kw-page-grid">
        <article className="kw-article">
          <h1>{p.h1}</h1>
          <p className="kw-lead">{p.intro}</p>
          <Cta site={s} where="page_top" />
          <Sections sections={p.sections} />
          <Faq items={p.faq} />
          <section className="kw-section">
            <h2>İlgili rehberler</h2>
            <ul className="kw-bullets">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}`}>{o.h1}</Link>
                </li>
              ))}
              <li>
                <Link href="/">{s.brand}: genel bilgi</Link>
              </li>
            </ul>
          </section>
          <section className="kw-bigcta">
            <h2>Belgeniz için doğru yolu birlikte belirleyelim</h2>
            <Cta site={s} where="page_bottom" />
          </section>
        </article>
        <SideCard site={s} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: p.h1,
          description: p.description,
          url: siteUrl(s, `/${p.slug}`),
          provider: { "@id": `${siteUrl(s)}#business` },
          brand: YP.name,
          areaServed: ["İstanbul", "Türkiye"],
        }}
      />
    </div>
  );
}
