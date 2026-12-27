import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import HtmlLang from '@/components/en/HtmlLang';
import { hubAlternates, intlHubs } from '@/lib/intl-hubs';
import { intlDir, intlLabels, intlPagesFor, type IntlLocale } from '@/lib/intl-pages';
import { intlPostPath, intlPostsFor } from '@/lib/intl-posts';
import { createSeoMetadata, localBusinessJsonLd } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';

export async function intlHubMetadata(locale: IntlLocale) {
  const hub = intlHubs[locale];
  return createSeoMetadata({
    title: hub.seoTitle,
    description: hub.description,
    path: '/' + locale,
    image: '/yp-metropol/home/hero-office-v2.webp',
    keywords: [...hub.keywords],
    site: await getRequestSiteConfig(),
    locale,
    alternateLanguages: hubAlternates(locale),
  });
}

export function IntlPostCards({ locale, exclude }: { locale: IntlLocale; exclude?: string }) {
  const hub = intlHubs[locale];
  const posts = intlPostsFor(locale).filter((post) => post.slug !== exclude);
  if (!posts.length) return null;
  return (
    <section className="lale-light-section pb-20 sm:pb-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-7 lg:px-10">
        <h2 className="font-serif text-3xl leading-tight text-[var(--dream-dark)] sm:text-4xl">{hub.postsTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={intlPostPath(post)} className="group flex flex-col rounded-[18px] border border-[rgba(195,149,58,0.16)] bg-white/88 p-6 shadow-[0_16px_45px_rgba(17,17,17,0.06)] transition hover:border-[rgba(195,149,58,0.4)]">
              <h3 className="font-serif text-xl leading-snug text-[var(--dream-dark)] rtl:leading-relaxed">{post.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-[var(--dream-text)]">{post.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--lale-gold)]">{hub.readMore} <FiArrowRight className="rtl:rotate-180" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function IntlHubPage({ locale }: { locale: IntlLocale }) {
  const site = await getRequestSiteConfig();
  const hub = intlHubs[locale];
  const t = intlLabels[locale];
  const wa = 'https://wa.me/' + site.whatsapp.replace('+', '') + '?text=' + encodeURIComponent(t.waMessage + hub.title);
  return (
    <main lang={locale} dir={intlDir(locale)} data-no-translate className="page-flow min-h-screen">
      <HtmlLang lang={locale} />
      <JsonLd data={[{ ...localBusinessJsonLd(site), description: hub.description }]} />
      <PageHero eyebrow={hub.eyebrow} title={hub.title} description={hub.description} image="/yp-metropol/home/hero-office-v2.webp" imageAlt={hub.title} />
      <section className="lale-light-section py-20 sm:py-24">
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-7 lg:grid-cols-[1fr_0.72fr] lg:px-10">
          <div>
            <p className="text-lg leading-8 text-[var(--dream-text)]">{hub.intro}</p>
            <ul className="mt-8 space-y-3">
              {hub.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--dream-text)]"><FiCheckCircle className="mt-1 h-5 w-5 shrink-0 text-[var(--lale-gold)]" /> {item}</li>
              ))}
            </ul>
          </div>
          <aside className="rounded-[20px] border border-[rgba(195,149,58,0.18)] bg-white/88 p-7 shadow-[0_18px_50px_rgba(17,17,17,0.07)]">
            <h2 className="font-serif text-2xl text-[var(--dream-dark)]">{t.quoteTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--dream-text)]">{t.quoteText}</p>
            <p className="mt-4 text-sm text-[var(--dream-text)]">WhatsApp <span dir="ltr">{site.whatsappDisplay}</span></p>
            <a href={wa} className="lale-gold-button mt-6 w-full justify-center">{t.waButton}</a>
          </aside>
        </div>
      </section>
      <section className="lale-light-section pb-20 sm:pb-24">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-7 lg:px-10">
          <h2 className="font-serif text-3xl leading-tight text-[var(--dream-dark)] sm:text-4xl">{hub.pagesTitle}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {intlPagesFor(locale).map((page) => (
              <Link key={page.slug} href={'/' + locale + '/' + page.slug} className="group flex items-center justify-between gap-3 rounded-[16px] border border-[rgba(195,149,58,0.16)] bg-white/88 p-5 text-sm font-medium leading-6 text-[var(--dream-dark)] hover:border-[rgba(195,149,58,0.4)]">
                {page.title} <FiArrowRight className="shrink-0 text-[var(--lale-gold)] rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <IntlPostCards locale={locale} />
    </main>
  );
}
