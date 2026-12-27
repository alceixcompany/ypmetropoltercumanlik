import type { IntlFaq, IntlLocale } from '@/lib/intl-pages';

export type IntlPostSection = {
  title: string;
  paragraphs?: readonly string[];
  bullets?: readonly string[];
  steps?: readonly string[];
  table?: { head: readonly string[]; rows: readonly (readonly string[])[] };
};

export type IntlPost = {
  locale: IntlLocale;
  slug: string;
  /** Sayfadaki H1 */
  title: string;
  /** <title>; 60 karakteri geçmesin */
  seoTitle: string;
  description: string;
  keywords: readonly string[];
  image: string;
  /** YYYY-MM-DD */
  date: string;
  intro: string;
  /** Yazının başındaki kısa cevap kutusu */
  summary: readonly string[];
  sections: readonly IntlPostSection[];
  faqs: readonly IntlFaq[];
  links: readonly { href: string; label: string }[];
};
