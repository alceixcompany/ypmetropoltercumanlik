import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiCheckCircle } from 'react-icons/fi';
import { IntlPostCards } from '@/components/IntlHubPage';
import JsonLd from '@/components/JsonLd';
import PageHero from '@/components/PageHero';
import HtmlLang from '@/components/en/HtmlLang';
import { intlHubs } from '@/lib/intl-hubs';
import { intlDir, intlLabels, type IntlLocale } from '@/lib/intl-pages';
import { getIntlPost, intlPostPath, intlPostsFor } from '@/lib/intl-posts';
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';

export const intlPostParams = (locale: IntlLocale) => intlPostsFor(locale).map(({ slug }) => ({ slug }));

export async function intlPostMetadata(locale: IntlLocale, slug: string) {
  const post = getIntlPost(locale, slug);
  if (!post) return {};
  return createSeoMetadata({
    title: post.seoTitle,
    description: post.description,
    path: intlPostPath(post),
    image: post.image,
    keywords: [...post.keywords],
    type: 'article',
    publishedTime: post.date,
    modifiedTime: post.date,
    site: await getRequestSiteConfig(),
    locale,
  });
}

const text = 'text-base leading-8 text-[var(--dream-text)]';

export default async function IntlBlogPost({ locale, slug }: { locale: IntlLocale; slug: string }) {
  const post = getIntlPost(locale, slug);
  if (!post) notFound();
  const site = await getRequestSiteConfig();
  const hub = intlHubs[locale];
  const t = intlLabels[locale];
  const path = intlPostPath(post);
  const wa = 'https://wa.me/' + site.whatsapp.replace('+', '') + '?text=' + encodeURIComponent(t.waMessage + post.title);
  const org = { '@type': 'Organization', '@id': site.url + '/#business', name: site.name, url: site.url };
  const jsonLd = [
    breadcrumbJsonLd([{ name: hub.title, path: '/' + locale }, { name: post.title, path }], site),
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      inLanguage: locale,
      datePublished: post.date,
      dateModified: post.date,
      image: absoluteUrl(post.image, site),
      mainEntityOfPage: absoluteUrl(path, site),
      author: org,
      publisher: org,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
    },
  ];

  return (
    <main lang={locale} dir={intlDir(locale)} data-no-translate className="page-flow min-h-screen">
      <HtmlLang lang={locale} />
      <JsonLd data={jsonLd} />
      <PageHero eyebrow={hub.guide} title={<span className="block max-w-[26ch] text-[30px] leading-[1.2] sm:text-[40px] lg:text-[46px] rtl:leading-[1.45]">{post.title}</span>} description={post.description} image={post.image} imageAlt={post.title} />

      <article className="lale-light-section py-16 sm:py-20">
        <div className="relative mx-auto max-w-3xl px-5 sm:px-7">
          <nav aria-label="breadcrumb" className="text-sm text-[var(--dream-text)]">
            <Link href={'/' + locale} className="text-[var(--lale-gold)] underline">{hub.title}</Link>
            <span className="mx-3">·</span>
            {hub.dateLabel}: <time dateTime={post.date} dir="ltr">{post.date.split('-').reverse().join('.')}</time>
          </nav>
          <p className="mt-6 text-lg leading-9 text-[var(--dream-text)]">{post.intro}</p>

          <div className="mt-8 rounded-[18px] border border-[rgba(195,149,58,0.3)] bg-white p-6">
            <h2 className="font-serif text-xl text-[var(--dream-dark)]">{hub.summary}</h2>
            <ul className="mt-4 space-y-3">
              {post.summary.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base leading-7 text-[var(--dream-text)]"><FiCheckCircle className="mt-1 h-5 w-5 shrink-0 text-[var(--lale-gold)]" /> {item}</li>
              ))}
            </ul>
          </div>

          {post.sections.map((section) => (
            <section key={section.title} className="mt-12">
              <h2 className="font-serif text-2xl leading-snug text-[var(--dream-dark)] sm:text-3xl rtl:leading-relaxed">{section.title}</h2>
              {section.paragraphs?.map((p) => <p key={p} className={'mt-4 ' + text}>{p}</p>)}
              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-[14px] border border-[rgba(195,149,58,0.25)] bg-white">
                  <table className="w-full text-start text-sm leading-7 text-[var(--dream-text)] sm:text-base">
                    <thead><tr>{section.table.head.map((h) => <th key={h} scope="col" className="border-b border-[rgba(195,149,58,0.25)] px-4 py-3 text-start font-semibold text-[var(--dream-dark)]">{h}</th>)}</tr></thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-[rgba(195,149,58,0.12)] last:border-0">
                          {row.map((cell, i) => <td key={i} className={'px-4 py-3 align-top' + (i === 0 ? ' font-medium text-[var(--dream-dark)]' : '')}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.bullets && <ul className={'mt-4 list-disc space-y-2 ps-6 marker:text-[var(--lale-gold)] ' + text}>{section.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {section.steps && <ol className={'mt-4 list-decimal space-y-2 ps-6 marker:font-semibold marker:text-[var(--lale-gold)] ' + text}>{section.steps.map((s) => <li key={s}>{s}</li>)}</ol>}
            </section>
          ))}

          <section className="mt-14">
            <h2 className="font-serif text-2xl text-[var(--dream-dark)] sm:text-3xl">{t.faqTitle}</h2>
            <div className="mt-6 space-y-5">
              {post.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="text-lg font-semibold leading-8 text-[var(--dream-dark)]">{faq.question}</h3>
                  <p className={'mt-1 ' + text}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-14 rounded-[20px] border border-[rgba(195,149,58,0.25)] bg-white p-7">
            <h2 className="font-serif text-2xl text-[var(--dream-dark)]">{t.quoteTitle}</h2>
            <p className={'mt-3 ' + text}>{t.quoteText}</p>
            <a href={wa} className="lale-gold-button mt-6 justify-center">{t.waButton}</a>
          </div>

          <div className="mt-10">
            <h2 className="font-serif text-xl text-[var(--dream-dark)]">{hub.related}</h2>
            <ul className="mt-4 space-y-3">
              {post.links.map((link) => <li key={link.href}><Link href={link.href} className="text-base text-[var(--lale-gold)] underline">{link.label}</Link></li>)}
            </ul>
          </div>
          <p className="mt-10 text-sm leading-7 text-[var(--dream-text)]">{hub.note}</p>
        </div>
      </article>
      <IntlPostCards locale={locale} exclude={post.slug} />
    </main>
  );
}
