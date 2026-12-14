import Link from "next/link";
import { notFound } from "next/navigation";
import { getKwSite, getPost, getPosts, siteUrl, YP } from "@/lib/kw/sites";
import { kwMeta } from "@/lib/kw/meta";
import { Crumbs, Cta, JsonLd, SideCard } from "@/components/kw/blocks";

type P = { params: Promise<{ site: string; slug: string }> };

export async function generateMetadata({ params }: P) {
  const { site: id, slug } = await params;
  const site = getKwSite(id);
  const post = site && getPost(site.id, slug);
  if (!site || !post) return {};
  return kwMeta(site, `/blog/${post.slug}`, post.title, post.description, "article");
}

export default async function KwPost({ params }: P) {
  const { site: id, slug } = await params;
  const site = getKwSite(id);
  const post = site && getPost(site.id, slug);
  if (!site || !post) notFound();
  const more = getPosts(site.id).filter((p) => p.slug !== post.slug).slice(0, 4);
  return (
    <div className="kw-wrap kw-page">
      <Crumbs site={site} items={[{ name: "Blog", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />
      <div className="kw-page-grid">
        <article className="kw-article">
          <h1>{post.title}</h1>
          <p className="kw-meta">
            <time dateTime={post.date}>{new Date(post.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</time> · {YP.name}
          </p>
          <div className="kw-prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <section className="kw-bigcta">
            <h2>Belgeniz için hemen bilgi alın</h2>
            <Cta site={site} where="post_bottom" />
          </section>
          {more.length > 0 && (
            <section className="kw-section">
              <h2>Diğer yazılar</h2>
              <ul className="kw-bullets">
                {more.map((m) => (
                  <li key={m.slug}>
                    <Link href={`/blog/${m.slug}`}>{m.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
        <SideCard site={site} />
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: siteUrl(site, `/blog/${post.slug}`),
          author: { "@type": "Organization", name: YP.name, url: YP.url },
          publisher: { "@id": `${siteUrl(site)}#business` },
          inLanguage: "tr-TR",
          keywords: post.keyword,
        }}
      />
    </div>
  );
}
