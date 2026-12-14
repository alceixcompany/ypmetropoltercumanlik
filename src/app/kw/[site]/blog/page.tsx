import Link from "next/link";
import { notFound } from "next/navigation";
import { getKwSite, getPosts } from "@/lib/kw/sites";
import { kwMeta } from "@/lib/kw/meta";
import { Crumbs, Cta, SideCard } from "@/components/kw/blocks";

export async function generateMetadata({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) return {};
  return kwMeta(site, "/blog", `${site.brand} Blog: Rehber ve Güncel Bilgiler`, `${site.keyword} hakkında rehber yazılar, güncel süreç bilgileri ve sık sorulan sorular.`);
}

export default async function KwBlog({ params }: { params: Promise<{ site: string }> }) {
  const site = getKwSite((await params).site);
  if (!site) notFound();
  const posts = getPosts(site.id);
  return (
    <div className="kw-wrap kw-page">
      <Crumbs site={site} items={[{ name: "Blog", href: "/blog" }]} />
      <div className="kw-page-grid">
        <div>
          <h1>{site.brand} Blog</h1>
          <p className="kw-lead">{site.keyword.charAt(0).toUpperCase() + site.keyword.slice(1)} ve ilgili konularda pratik rehberler.</p>
          {posts.length === 0 ? (
            <p>Yazılar çok yakında burada. Sorunuz varsa hemen yazın.</p>
          ) : (
            <div className="kw-post-list">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="kw-card">
                  <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}</time>
                  <strong>{p.title}</strong>
                  <span>{p.description}</span>
                </Link>
              ))}
            </div>
          )}
          <section className="kw-bigcta">
            <h2>Belgeniz için bilgi alın</h2>
            <Cta site={site} where="blog_list" />
          </section>
        </div>
        <SideCard site={site} />
      </div>
    </div>
  );
}
