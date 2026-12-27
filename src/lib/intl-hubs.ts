/** Dil ana sayfaları: /ar, /fa, /ru, /de, /fr (İngilizce: /en). Hepsi hreflang ile birbirine bağlıdır. */
import type { IntlLocale } from '@/lib/intl-pages';

export type IntlHub = {
  name: string; eyebrow: string; title: string; seoTitle: string; description: string; intro: string;
  highlights: readonly string[]; keywords: readonly string[];
  pagesTitle: string; postsTitle: string; readMore: string; guide: string; summary: string; related: string; note: string; dateLabel: string;
};

export const intlHubs: Record<IntlLocale, IntlHub> = {
  ar: {
    name: 'العربية', eyebrow: 'مكتب ترجمة · إسطنبول', title: 'مكتب ترجمة محلفة في إسطنبول', seoTitle: 'مكتب ترجمة محلفة في إسطنبول | عربي – تركي',
    description: 'مكتب ترجمة محلفة عربي تركي في إسطنبول لمن هم داخل تركيا وخارجها. صفحة لكل بلد عربي، وأدلة للعقار والإقامة والزواج والميراث. أرسل وثيقتك عبر واتساب.',
    intro: 'نترجم وثائقك إلى التركية ومنها، ونتابع تصديق الترجمة لدى النوتر، سواء كنت في إسطنبول أو في بلدك. اختر بلدك لتعرف طريقة التصديق المناسبة، أو اقرأ الدليل الخاص بمعاملتك.',
    highlights: ['مترجمون محلفون في تركيا', 'تصديق النوتر', 'إرسال الوثائق عبر واتساب', 'مكتب في مجيدية كوي، شيشلي'],
    keywords: ['مكتب ترجمة في اسطنبول', 'مترجم عربي تركي', 'ترجمة محلفة اسطنبول', 'مكتب ترجمة محلفة'],
    pagesTitle: 'اختر بلدك أو معاملتك', postsTitle: 'أدلة عملية لمعاملات تركيا', readMore: 'اقرأ المزيد', guide: 'دليل', summary: 'الجواب باختصار', related: 'صفحات ذات صلة', dateLabel: 'آخر تحديث',
    note: 'هذه المعلومات عامة وليست استشارة قانونية. القائمة النهائية للوثائق تحددها الجهة التي ستستلم الملف.',
  },
  fa: {
    name: 'فارسی', eyebrow: 'دفتر ترجمه · استانبول', title: 'دفتر ترجمه رسمی در استانبول', seoTitle: 'دفتر ترجمه رسمی در استانبول | فارسی – ترکی',
    description: 'ترجمه رسمی فارسی به ترکی در استانبول با تأیید نوتر، برای کسانی که در ترکیه یا ایران هستند. مدارک را در واتساب بفرستید و قیمت و زمان را دریافت کنید.',
    intro: 'مدارک شما را از فارسی به ترکی و از ترکی به فارسی ترجمه می‌کنیم و تأیید نوتر را پیگیری می‌کنیم. برای شروع لازم نیست در ترکیه باشید؛ یک عکس خوانا کافی است.',
    highlights: ['مترجم رسمی در ترکیه', 'تأیید نوتر', 'ارسال مدارک در واتساپ', 'دفتر در مجیدیه‌کوی، شیشلی'],
    keywords: ['دفتر ترجمه رسمی استانبول', 'ترجمه فارسی به ترکی', 'مترجم رسمی استانبول', 'ترجمه مدارک در ترکیه'],
    pagesTitle: 'خدمات ما', postsTitle: 'راهنماها', readMore: 'ادامه مطلب', guide: 'راهنما', summary: 'خلاصه پاسخ', related: 'صفحه‌های مرتبط', dateLabel: 'آخرین به‌روزرسانی',
    note: 'این مطلب اطلاعات عمومی است و مشاوره حقوقی نیست. فهرست نهایی مدارک را مرجع دریافت‌کننده تعیین می‌کند.',
  },
  ru: {
    name: 'Русский', eyebrow: 'БЮРО ПЕРЕВОДОВ · СТАМБУЛ', title: 'Бюро переводов в Стамбуле', seoTitle: 'Бюро переводов в Стамбуле | Русский – турецкий',
    description: 'Присяжный перевод с русского на турецкий и обратно, нотариальное заверение в Стамбуле. Работаем с документами из других стран: пришлите скан в WhatsApp.',
    intro: 'Переводим документы для Тапу, ВНЖ, брака, учёбы и суда. Можно начать, не приезжая в Турцию: пришлите скан, мы проверим апостиль и назовём стоимость.',
    highlights: ['Присяжные переводчики в Турции', 'Заверение у нотариуса', 'Приём документов в WhatsApp', 'Офис в Меджидиекёй, Шишли'],
    keywords: ['бюро переводов Стамбул', 'присяжный переводчик Стамбул', 'перевод на турецкий', 'нотариальный перевод Стамбул'],
    pagesTitle: 'Услуги', postsTitle: 'Полезные статьи', readMore: 'Читать', guide: 'Статья', summary: 'Коротко', related: 'По теме', dateLabel: 'Обновлено',
    note: 'Это общая информация, а не юридическая консультация. Окончательный список документов определяет принимающее учреждение.',
  },
  de: {
    name: 'Deutsch', eyebrow: 'ÜBERSETZUNGSBÜRO · ISTANBUL', title: 'Übersetzungsbüro in Istanbul', seoTitle: 'Übersetzungsbüro Istanbul | Deutsch – Türkisch',
    description: 'Vereidigte Übersetzer für Deutsch und Türkisch in Istanbul, mit notarieller Beglaubigung. Dokumente aus Deutschland, Österreich und der Schweiz online senden.',
    intro: 'Wir übersetzen Urkunden, Urteile, Vollmachten und Zeugnisse für türkische Behörden. Sie senden einen Scan, wir prüfen Apostille und Reihenfolge und nennen Ihnen Preis und Lieferzeit.',
    highlights: ['In der Türkei vereidigte Übersetzer', 'Notarielle Beglaubigung', 'Dokumente per WhatsApp senden', 'Büro in Mecidiyeköy, Şişli'],
    keywords: ['übersetzungsbüro istanbul', 'übersetzer deutsch türkisch istanbul', 'vereidigter übersetzer türkei', 'dolmetscher istanbul'],
    pagesTitle: 'Leistungen', postsTitle: 'Ratgeber', readMore: 'Weiterlesen', guide: 'Ratgeber', summary: 'Kurz gesagt', related: 'Passende Seiten', dateLabel: 'Aktualisiert',
    note: 'Dies sind allgemeine Informationen und keine Rechtsberatung. Welche Unterlagen nötig sind, entscheidet die zuständige Stelle.',
  },
  fr: {
    name: 'Français', eyebrow: 'BUREAU DE TRADUCTION · ISTANBUL', title: 'Bureau de traduction à Istanbul', seoTitle: 'Bureau de traduction à Istanbul | Français – Turc',
    description: 'Traducteurs assermentés français-turc à Istanbul, avec certification notariale. Envoyez vos documents en ligne depuis la France, la Belgique ou le Maghreb.',
    intro: 'Nous traduisons vos actes, jugements, procurations et diplômes pour les administrations turques. Envoyez un scan : nous vérifions l’apostille et vous donnons un prix et un délai.',
    highlights: ['Traducteurs assermentés en Turquie', 'Certification notariale', 'Envoi des documents par WhatsApp', 'Bureau à Mecidiyeköy, Şişli'],
    keywords: ['bureau de traduction Istanbul', 'traducteur français turc Istanbul', 'traducteur assermenté Istanbul', 'traduction turc'],
    pagesTitle: 'Nos services', postsTitle: 'Guides pratiques', readMore: 'Lire la suite', guide: 'Guide', summary: 'En bref', related: 'Pages utiles', dateLabel: 'Mise à jour',
    note: 'Ces informations sont générales et ne constituent pas un conseil juridique. L’organisme destinataire fixe la liste définitive des documents.',
  },
};

/** hreflang: Türkçe ana sayfa, İngilizce ve diğer dil ana sayfaları */
export const hubAlternates = (current?: IntlLocale): Record<string, string> => {
  const all: Record<string, string> = { 'tr-TR': '/', en: '/en', ar: '/ar', fa: '/fa', ru: '/ru', de: '/de', fr: '/fr' };
  if (current) delete all[current];
  return all;
};
