import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowRight, FiCheckCircle, FiMail, FiMapPin, FiMessageCircle, FiPhone } from 'react-icons/fi';
import { IntlPostCards } from '@/components/IntlHubPage';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import HtmlLang from '@/components/en/HtmlLang';
import { getIntlPage, intlDir, intlLabels, intlPagesFor, type IntlLocale, type IntlPage } from '@/lib/intl-pages';
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';

export function intlStaticParams(locale: IntlLocale) {
  return intlPagesFor(locale).map(({ slug }) => ({ slug }));
}

function alternatesFor(page: IntlPage): Record<string, string> | undefined {
  const result: Record<string, string> = {};
  if (page.trPath) result['tr-TR'] = page.trPath;
  if (page.enPath) result.en = page.enPath;
  return Object.keys(result).length ? result : undefined;
}

export async function intlMetadata(locale: IntlLocale, slug: string) {
  const page = getIntlPage(locale, slug);
  const site = await getRequestSiteConfig();
  if (!page) return {};
  return createSeoMetadata({
    title: page.title,
    description: page.description,
    path: '/' + locale + '/' + page.slug,
    image: page.image,
    keywords: [...page.keywords],
    site,
    locale,
    alternateLanguages: alternatesFor(page),
  });
}

export default async function IntlLandingPage({ locale, slug }: { locale: IntlLocale; slug: string }) {
  const page = getIntlPage(locale, slug);
  if (!page) notFound();
  const site = await getRequestSiteConfig();
  const t = intlLabels[locale];
  const path = '/' + locale + '/' + page.slug;
  const wa = 'https://wa.me/' + site.whatsapp.replace('+', '') + '?text=' + encodeURIComponent(t.waMessage + page.title);

  const jsonLd = [
    breadcrumbJsonLd([{ name: t.home, path: '/' + locale }, { name: page.title, path }], site),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.title,
      description: page.description,
      url: absoluteUrl(path, site),
      inLanguage: locale,
      areaServed: { '@type': 'Place', name: 'Worldwide' },
      provider: { '@type': 'ProfessionalService', '@id': site.url + '/#business', name: site.name, url: site.url, telephone: site.phone },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
  ];

  const others = intlPagesFor(locale).filter((p) => p.slug !== page.slug);

  return (
    <main lang={locale} dir={intlDir(locale)} data-no-translate className="page-flow min-h-screen">
      <HtmlLang lang={locale} />
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.description} image={page.image} imageAlt={page.title} />

      <section className="lale-light-section py-20 sm:py-24">
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-7 lg:grid-cols-[1fr_0.72fr] lg:px-10">
          <div>
            <div className="lale-kicker">{t.kicker}</div>
            <p className="mt-6 text-lg leading-8 text-[var(--dream-text)]">{page.intro}</p>
            <ul className="mt-8 space-y-3">
              {page.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[var(--dream-text)]">
                  <FiCheckCircle className="mt-1 h-5 w-5 shrink-0 text-[var(--lale-gold)]" /> {item}
                </li>
              ))}
            </ul>
            {(page.trPath || page.enPath) && (
              <p className="mt-8 text-sm text-[var(--dream-text)]">
                {t.trLabel}{' '}
                {page.trPath && (
                  <Link href={page.trPath} hrefLang="tr" className="text-[var(--lale-gold)] underline">{t.trLink}</Link>
                )}
                {page.trPath && page.enPath && ' · '}
                {page.enPath && (
                  <Link href={page.enPath} hrefLang="en" className="text-[var(--lale-gold)] underline">{t.enLink}</Link>
                )}
              </p>
            )}
          </div>
          <aside className="rounded-[20px] border border-[rgba(195,149,58,0.18)] bg-white/88 p-7 shadow-[0_18px_50px_rgba(17,17,17,0.07)]">
            <h2 className="font-serif text-2xl text-[var(--dream-dark)]">{t.quoteTitle}</h2>
            <p className="mt-3 text-sm leading-7 text-[var(--dream-text)]">{t.quoteText}</p>
            <div className="mt-6 space-y-4 text-sm text-[var(--dream-text)]">
              <a href={wa} className="flex items-center gap-3 hover:text-[var(--lale-gold)]">
                <FiMessageCircle className="h-5 w-5 text-[var(--lale-gold)]" /> WhatsApp <span dir="ltr">{site.whatsappDisplay}</span>
              </a>
              <a href={'tel:' + site.phone} className="flex items-center gap-3 hover:text-[var(--lale-gold)]">
                <FiPhone className="h-5 w-5 text-[var(--lale-gold)]" /> <span dir="ltr">{site.phoneDisplay}</span>
              </a>
              <a href={'mailto:' + site.email} className="flex items-center gap-3 hover:text-[var(--lale-gold)]">
                <FiMail className="h-5 w-5 text-[var(--lale-gold)]" /> {site.email}
              </a>
              <p className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--lale-gold)]" /> <span dir="ltr">{site.address.display}</span>
              </p>
            </div>
            <a href={wa} className="lale-gold-button mt-8 w-full justify-center">{t.waButton}</a>
          </aside>
        </div>
      </section>

      <section className="lale-light-section pb-20 sm:pb-24">
        <div className="relative mx-auto grid max-w-6xl gap-6 px-5 sm:px-7 lg:grid-cols-2 lg:px-10">
          {page.sections.map((section) => (
            <article key={section.title} className="rounded-[20px] border border-[rgba(195,149,58,0.16)] bg-white/86 p-6 shadow-[0_18px_50px_rgba(17,17,17,0.06)] sm:p-8">
              <h2 className="font-serif text-2xl leading-tight text-[var(--dream-dark)] sm:text-3xl">{section.title}</h2>
              <div className="mt-5 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-[var(--dream-text)] sm:text-base sm:leading-8">{paragraph}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-6 grid gap-3">
                  {section.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-6 text-[var(--dream-text)]">
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lale-gold)]" /> {item}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="lale-light-section pb-20 sm:pb-24">
        <div className="relative mx-auto max-w-4xl px-5 sm:px-7 lg:px-10">
          <h2 className="text-center font-serif text-3xl text-[var(--dream-dark)] sm:text-4xl">{t.faqTitle}</h2>
          <div className="mt-10 space-y-4">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="rounded-[18px] border border-[rgba(195,149,58,0.18)] bg-white/88 p-5 sm:p-6">
                <summary className="cursor-pointer list-none text-base font-medium text-[var(--dream-dark)]">{faq.question}</summary>
                <p className="mt-4 border-t border-[rgba(195,149,58,0.12)] pt-4 text-sm leading-7 text-[var(--dream-text)]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <IntlPostCards locale={locale} />

      {others.length > 0 && (
        <section className="lale-light-section pb-24">
          <div className="relative mx-auto max-w-6xl px-5 sm:px-7 lg:px-10">
            <h2 className="font-serif text-2xl text-[var(--dream-dark)]">{t.more}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other) => (
                <Link key={other.slug} href={'/' + locale + '/' + other.slug} className="group flex items-center justify-between rounded-[16px] border border-[rgba(195,149,58,0.16)] bg-white/88 p-5 text-sm font-medium text-[var(--dream-dark)] hover:border-[rgba(195,149,58,0.4)]">
                  {other.title} <FiArrowRight className="text-[var(--lale-gold)] shrink-0 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
