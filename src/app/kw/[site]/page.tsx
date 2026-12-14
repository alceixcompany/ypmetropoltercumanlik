import Link from "next/link";
import { notFound } from "next/navigation";
import { getKwSite, getPosts, YP } from "@/lib/kw/sites";
import { kwMeta } from "@/lib/kw/meta";
import { Cta, Faq, Sections } from "@/components/kw/blocks";

export async function generateMetadata({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) return {};
  return kwMeta(site, "/", site.home.title, site.home.description);
}

export default async function KwHome({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) notFound();
  const h = site.home;
  const posts = getPosts(site.id).slice(0, 3);
  return (
    <>
      <section className="kw-hero">
        <div className="kw-wrap kw-hero-in">
          <div className="kw-hero-text">
            <p className="kw-eyebrow">{site.tagline}</p>
            <h1>{h.h1}</h1>
            <p className="kw-lead">{h.lead}</p>
            <Cta site={site} where="hero" />
          </div>
          <div className="kw-hero-card">
            <strong>Neden bizimle?</strong>
            <ul>
              {h.highlights.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="kw-hero-note">
              {YP.name} güvencesiyle · {YP.address}
            </p>
          </div>
        </div>
      </section>

      <section className="kw-steps">
        <div className="kw-wrap">
          <h2>Süreç 4 adımda ilerler</h2>
          <ol className="kw-steps-grid">
            {h.steps.map((s, i) => (
              <li key={s.title}>
                <span className="kw-step-n">{i + 1}</span>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="kw-wrap kw-content">
        <Sections sections={h.intro} />

        <section className="kw-section">
          <h2>Rehberler</h2>
          <div className="kw-card-grid">
            {site.pages.map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="kw-card">
                <strong>{p.h1}</strong>
                <span>{p.description}</span>
              </Link>
            ))}
          </div>
        </section>

        {posts.length > 0 && (
          <section className="kw-section">
            <h2>Son yazılar</h2>
            <div className="kw-card-grid">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="kw-card">
                  <strong>{p.title}</strong>
                  <span>{p.description}</span>
                </Link>
              ))}
            </div>
            <p>
              <Link href="/blog">Tüm yazılar →</Link>
            </p>
          </section>
        )}

        <Faq items={h.faq} />

        <section className="kw-bigcta">
          <h2>Belgenizi bugün gönderin</h2>
          <p>Fotoğraf veya PDF yeterli. Belgenize özel süreyi ve izlenecek yolu kısa sürede paylaşalım.</p>
          <Cta site={site} where="bottom" />
        </section>
      </div>
    </>
  );
}
