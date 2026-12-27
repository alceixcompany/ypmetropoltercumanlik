import JsonLd from '@/components/JsonLd';
import AllNewsLinks from '@/components/AllNewsLinks';
import NewsListClient from './NewsListClient';
import { absoluteUrl, breadcrumbJsonLd } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';
import { createNewsSlug, getAllNews } from '@/lib/news-server';

export const revalidate = 600;

// SEO: blog listesi tarayıcıda yükleniyor; yazı adresleri ham HTML'de de görünsün diye
// görünmez CollectionPage + ItemList + BreadcrumbList şeması eklendi (ALCEIX).
// Sayfanın görünümü değişmedi: arayüz aynen NewsListClient'ta.
export default async function NewsPage() {
  const [site, all] = await Promise.all([getRequestSiteConfig(), getAllNews()]);
  const posts = all
    .filter((h) => h.isActive && h.title)
    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  const jsonLd = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/' },
      { name: 'Blog', path: '/haberler' },
    ], site),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${site.locationName} Tercüme Haberleri`,
      url: absoluteUrl('/haberler', site),
      inLanguage: 'tr-TR',
      isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: posts.length,
        itemListElement: posts.map((h, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: absoluteUrl(`/haberler/${createNewsSlug(h.title)}`, site),
          name: h.title,
        })),
      },
    },
  ];

  return (
    <>
      {posts.length > 0 && <JsonLd data={jsonLd} />}
      <NewsListClient
        initialNews={all
          .filter((h) => h.isActive)
          .sort((a, b) => (a.order || 0) - (b.order || 0))
          .map((h) => ({ ...h, content: '' }))}
      />
      <AllNewsLinks news={posts} />
    </>
  );
}
