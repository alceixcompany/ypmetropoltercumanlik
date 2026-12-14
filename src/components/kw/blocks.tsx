import Link from "next/link";
import type { KwFaq, KwSection, KwSite } from "@/lib/kw/types";
import { YP, siteUrl, telLink, waLink } from "@/lib/kw/sites";
import { CallButton, WaButton } from "./ui";

export function contactOf(site: KwSite, text?: string) {
  return { tel: telLink, phoneDisplay: YP.phoneDisplay, wa: waLink(site, text) };
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Cta({ site, where }: { site: KwSite; where: string }) {
  const c = contactOf(site);
  return (
    <div className="kw-cta-row">
      <WaButton site={site.id} where={where} c={c} />
      <CallButton site={site.id} where={where} c={c} />
    </div>
  );
}

export function Sections({ sections }: { sections: KwSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.h2} className="kw-section">
          <h2>{s.h2}</h2>
          {s.p.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {s.bullets && (
            <ul className="kw-bullets">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.steps && (
            <ol className="kw-steps-list">
              {s.steps.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </>
  );
}

export function Faq({ items, title = "Sıkça Sorulan Sorular" }: { items: KwFaq[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="kw-faq" id="sss">
      <h2>{title}</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}

export function Crumbs({ site, items }: { site: KwSite; items: { name: string; href: string }[] }) {
  const all = [{ name: "Ana Sayfa", href: "/" }, ...items];
  return (
    <>
      <nav className="kw-crumbs" aria-label="Sayfa yolu">
        {all.map((c, i) => (
          <span key={c.href}>
            {i < all.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            {i < all.length - 1 && <span aria-hidden> / </span>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: siteUrl(site, c.href) })),
        }}
      />
    </>
  );
}

export function SideCard({ site }: { site: KwSite }) {
  return (
    <aside className="kw-side">
      <div className="kw-side-card">
        <strong>Belgenizi hemen gönderin</strong>
        <p>Fotoğraf ya da PDF yeterli. Belgenize özel süre ve yol haritasını paylaşalım.</p>
        <Cta site={site} where="sidebar" />
        <p className="kw-side-small">{YP.address}</p>
      </div>
      <div className="kw-side-card kw-side-links">
        <strong>Rehberler</strong>
        <ul>
          {site.pages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`}>{p.h1}</Link>
            </li>
          ))}
          <li>
            <Link href="/blog">Blog</Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export function Footer({ site }: { site: KwSite }) {
  const year = new Date().getFullYear();
  return (
    <footer className="kw-footer">
      <div className="kw-wrap kw-footer-grid">
        <div>
          <strong className="kw-footer-brand">{site.brand}</strong>
          <p>
            {site.host}, <a href={YP.url}>{YP.name}</a> tarafından işletilen bilgi ve başvuru sitesidir. Tercüme, noter ve başvuru
            süreçleri {YP.name} ekibi tarafından yürütülür.
          </p>
        </div>
        <div>
          <strong>Sayfalar</strong>
          <ul>
            {site.pages.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`}>{p.nav}</Link>
              </li>
            ))}
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li>
              <Link href="/iletisim">İletişim</Link>
            </li>
          </ul>
        </div>
        <div>
          <strong>İletişim</strong>
          <ul>
            <li>
              <a href={telLink}>Telefon: {YP.phoneDisplay}</a>
            </li>
            <li>
              <a href={waLink(site)} target="_blank" rel="noopener noreferrer">
                WhatsApp: {YP.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${YP.email}`}>{YP.email}</a>
            </li>
            <li>{YP.address}</li>
          </ul>
        </div>
      </div>
      <div className="kw-wrap kw-footer-bottom">
        <span>
          © {year} {site.brand} · {YP.name}
        </span>
        <a href="https://alceix.com" target="_blank" rel="noopener">
          Hakları Alceix tarafından saklıdır
        </a>
      </div>
    </footer>
  );
}

export function orgJsonLd(site: KwSite) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl(site)}#business`,
    name: site.brand,
    alternateName: YP.name,
    url: siteUrl(site),
    telephone: YP.phone,
    email: YP.email,
    parentOrganization: { "@type": "Organization", name: YP.name, url: YP.url },
    address: {
      "@type": "PostalAddress",
      streetAddress: YP.street,
      addressLocality: YP.locality,
      addressRegion: YP.region,
      postalCode: YP.postalCode,
      addressCountry: "TR",
    },
    geo: { "@type": "GeoCoordinates", latitude: YP.geo.lat, longitude: YP.geo.lng },
    areaServed: ["İstanbul", "Türkiye"],
    knowsAbout: [site.keyword, ...site.pages.map((p) => p.h1)],
  };
}
