import type { Metadata } from "next";
import { defaultSiteConfig, type SiteConfig } from "@/lib/domain-seo";

export const siteConfig = defaultSiteConfig;

export const serviceKeywords = [
  "tercume burosu",
  "yeminli tercume",
  "noter onayli tercume",
  "pasaport tercumesi",
  "vize evrak tercumesi",
  "resmi belge tercumesi",
  "arapca tercume",
  "ingilizce tercume",
  "rusca tercume",
  "farsca tercume",
  "fransizca tercume",
  "istanbul tercume burosu",
  "mecidiyekoy tercume burosu",
  "sisli tercume burosu",
  "akademik tercume",
  "teknik tercume",
  "hukuki tercume",
  "tibbi tercume",
  "sozlu tercume",
  "simultane tercume",
  "apostil onayi",
];

type SeoMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  site?: SiteConfig;
  /** Bu sayfanın diğer dillerdeki karşılıkları (hreflang), ör. { en: '/en/sworn-translator-istanbul' } */
  alternateLanguages?: Record<string, string>;
  /** Sayfanın kendi dili (varsayılan tr-TR) */
  locale?: 'tr-TR' | 'en' | 'de' | 'ru' | 'ar' | 'fa' | 'fr';
};

export function absoluteUrl(path = "/", site: SiteConfig = siteConfig) {
  if (path.startsWith("http")) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

// SEO: arama sonucunda kesilmemesi için <title> ~65 karakteri aşmasın (ALCEIX).
// Şablonla (" | Marka") birlikte uzun kalan başlıklarda marka eki atlanır; başlığın kendisi
// de uzunsa ilk ayraçta (":" / "?" / " – ") ya da kelime sınırında kısaltılır.
const TITLE_MAX = 65;
const TITLE_STOPWORDS = new Set(['ve', 'ile', 'için', 'bir', 'da', 'de', 'ne', 'mi', 'veya', 'ya']);

function shortenTitle(title: string): string {
  const t = title.trim();
  if (t.length <= TITLE_MAX) return t;
  for (const sep of [': ', '? ', ' – ', ' - ', ' | ']) {
    const i = t.indexOf(sep);
    if (i >= 35 && i < TITLE_MAX) return t.slice(0, sep.startsWith('?') ? i + 1 : i).trim();
  }
  const words = t.slice(0, 61).split(/\s+/);
  if (t.charAt(61) !== ' ' && t.length > 61) words.pop();
  while (words.length > 3 && TITLE_STOPWORDS.has(words[words.length - 1].toLocaleLowerCase('tr-TR'))) words.pop();
  return words.join(' ').replace(/[,:;–-]+$/, '').trim();
}

// Meta açıklamayı ~160 karakterde cümle ya da kelime sınırında keser (görünen metne dokunmaz)
export function fitDescription(text: string, max = 160): string {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (sentenceEnd >= 100) return cut.slice(0, sentenceEnd + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,:;–-]+$/, '').trim() + '…';
}

// SEO: Türkçe sayfalarda 120 karakterden kısa meta açıklamaları, sitede zaten yazan bilgilerle
// (Mecidiyeköy ofisi, online belge gönderimi, hızlı teklif) ~155'e tamamlar; görünen metne dokunmaz (ALCEIX).
const DESCRIPTION_SUFFIX = ' Mecidiyeköy ofisi, online belge gönderimi ve hızlı teklif.';
function padShortDescription(text: string): string {
  const t = (text || '').replace(/\s+/g, ' ').trim();
  if (!t || t.length >= 120 || /teklif/i.test(t)) return t;
  const base = /[.!?…]$/.test(t) ? t : `${t}.`;
  return base.length + DESCRIPTION_SUFFIX.length <= 160 ? base + DESCRIPTION_SUFFIX : t;
}

// İngilizce başlık: uzunsa önce " | YP Metropol Translation" eki, sonra ayraç/kelime sınırı
function fitEnglishTitle(title: string): string {
  const t = title.trim();
  if (t.length <= TITLE_MAX) return t;
  const pipe = t.lastIndexOf(' | ');
  const base = pipe > 0 ? t.slice(0, pipe).trim() : t;
  if (base.length <= TITLE_MAX) return base;
  for (const sep of [' – ', ' - ', ': ', ' | ']) {
    const i = base.indexOf(sep);
    if (i >= 30 && i < TITLE_MAX) return base.slice(0, i).trim();
  }
  const words = base.slice(0, 61).split(/\s+/);
  if (base.charAt(61) !== ' ') words.pop();
  return words.join(' ').replace(/[,:;–&-]+$/, '').trim();
}

function fitTitle(title: string, site: SiteConfig): Metadata['title'] {
  const suffixLength = (site.titleTemplate || '%s').replace('%s', '').length;
  if (title.length + suffixLength <= TITLE_MAX) return title;
  return { absolute: shortenTitle(title) };
}

export function createSeoMetadata({
  title,
  description,
  path = "/",
  image,
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
  site = siteConfig,
  alternateLanguages,
  locale = 'tr-TR',
}: SeoMetadataOptions): Metadata {
  const url = absoluteUrl(path, site);
  if (locale !== 'tr-TR') title = fitEnglishTitle(title);
  description = fitDescription(locale !== 'tr-TR' ? description : padShortDescription(description));
  const imageUrl = absoluteUrl(image || site.defaultImage, site);
  const languages: Record<string, string> = { [locale]: url };
  for (const [lang, altPath] of Object.entries(alternateLanguages ?? {})) {
    languages[lang] = absoluteUrl(altPath, site);
  }
  if (Object.keys(languages).length > 1) {
    languages['x-default'] = languages['tr-TR'] ?? url;
  }

  return {
    // İngilizce sayfalarda Türkçe başlık şablonu (" | YP Metropol Tercüme") eklenmesin
    title: locale !== 'tr-TR' ? { absolute: title } : fitTitle(title, site),
    description,
    keywords: locale !== 'tr-TR' ? [site.name, ...keywords] : [site.name, site.shortName, ...serviceKeywords, ...site.keywords, ...keywords],
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: locale === 'tr-TR' ? site.locale : ({ en: 'en_US', de: 'de_DE', ru: 'ru_RU', ar: 'ar_AR', fa: 'fa_IR', fr: 'fr_FR' } as Record<string, string>)[locale],
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function localBusinessJsonLd(site: SiteConfig = siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: site.url,
    logo: absoluteUrl(site.logo, site),
    image: absoluteUrl(site.defaultImage, site),
    telephone: site.phone,
    email: site.email,
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.addressLocality,
      addressRegion: site.address.addressRegion,
      postalCode: site.address.postalCode,
      addressCountry: site.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    areaServed: site.areaServed,
    sameAs: site.instagram ? [site.instagram] : undefined,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "19:00",
      },
    ],
  };
}

export function websiteJsonLd(site: SiteConfig = siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "tr-TR",
    publisher: {
      "@id": `${site.url}/#business`,
    },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>, site: SiteConfig = siteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, site),
    })),
  };
}
