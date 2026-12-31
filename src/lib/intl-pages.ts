/**
 * Almanca, Rusça, Arapça, Farsça ve Fransızca açılış sayfaları (/de/..., /ru/..., /ar/..., /fa/..., /fr/...).
 * Her sayfanın Türkçe (trPath) ve İngilizce (enPath) karşılığı varsa hreflang ile bağlanır.
 */
import { englishAlternateForTrPath } from '@/lib/en-pages';
import { arabicPages } from '@/lib/arabic-pages';
import { abroadIntlPages } from '@/lib/abroad-intl-pages';
import { globalIntlPages } from '@/lib/global-intl-pages';

export type IntlLocale = 'de' | 'ru' | 'ar' | 'fa' | 'fr';
export const intlLocales: readonly IntlLocale[] = ['ar', 'fa', 'ru', 'de', 'fr'];
export const intlDir = (locale: IntlLocale) => (locale === 'ar' || locale === 'fa' ? 'rtl' : 'ltr');
export type IntlSection = { title: string; paragraphs: readonly string[]; bullets?: readonly string[] };
export type IntlFaq = { question: string; answer: string };

export type IntlPage = {
  locale: IntlLocale;
  slug: string;
  trPath?: string;
  enPath?: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  image: string;
  highlights: readonly string[];
  sections: readonly IntlSection[];
  faqs: readonly IntlFaq[];
  keywords: readonly string[];
};

export const intlLabels: Record<IntlLocale, {
  kicker: string;
  quoteTitle: string;
  quoteText: string;
  waButton: string;
  waMessage: string;
  faqTitle: string;
  more: string;
  trLabel: string;
  trLink: string;
  enLink: string;
  home: string;
}> = {
  de: {
    kicker: 'YP METROPOL ÜBERSETZUNGSBÜRO · ISTANBUL',
    quoteTitle: 'Angebot anfordern',
    quoteText: 'Senden Sie ein Foto oder PDF Ihres Dokuments. Wir antworten mit Preis und Lieferzeit.',
    waButton: 'Dokumente per WhatsApp senden',
    waMessage: 'Hallo, ich möchte ein Angebot für: ',
    faqTitle: 'Häufige Fragen',
    more: 'Weitere Seiten auf Deutsch',
    trLabel: 'Andere Sprachen:',
    trLink: 'Türkisch',
    enLink: 'Englisch',
    home: 'Startseite',
  },
  ru: {
    kicker: 'YP METROPOL · БЮРО ПЕРЕВОДОВ · СТАМБУЛ',
    quoteTitle: 'Узнать стоимость',
    quoteText: 'Отправьте фото или PDF документа. Мы ответим с ценой и сроком выполнения.',
    waButton: 'Отправить документы в WhatsApp',
    waMessage: 'Здравствуйте, хочу узнать стоимость: ',
    faqTitle: 'Частые вопросы',
    more: 'Другие страницы на русском',
    trLabel: 'Другие языки:',
    trLink: 'турецкий',
    enLink: 'английский',
    home: 'Главная',
  },
  ar: {
    kicker: 'YP METROPOL · مكتب ترجمة محلفة · إسطنبول',
    quoteTitle: 'اطلب عرض سعر',
    quoteText: 'أرسل صورة أو ملف PDF لوثيقتك، ونرد عليك بالسعر والمدة.',
    waButton: 'أرسل وثائقك عبر واتساب',
    waMessage: 'مرحباً، أريد عرض سعر بخصوص: ',
    faqTitle: 'أسئلة شائعة',
    more: 'صفحات أخرى بالعربية',
    trLabel: 'لغات أخرى:',
    trLink: 'التركية',
    enLink: 'الإنجليزية',
    home: 'الرئيسية',
  },
  fa: {
    kicker: 'YP METROPOL · دفتر ترجمه رسمی · استانبول',
    quoteTitle: 'دریافت قیمت',
    quoteText: 'عکس یا PDF مدرک را بفرستید تا قیمت و زمان را اعلام کنیم.',
    waButton: 'ارسال مدارک در واتساپ',
    waMessage: 'سلام، برای این مورد قیمت می‌خواهم: ',
    faqTitle: 'پرسش‌های متداول',
    more: 'صفحه‌های دیگر',
    trLabel: 'زبان‌های دیگر:',
    trLink: 'ترکی',
    enLink: 'انگلیسی',
    home: 'خانه',
  },
  fr: {
    kicker: 'YP METROPOL · BUREAU DE TRADUCTION · ISTANBUL',
    quoteTitle: 'Demander un devis',
    quoteText: 'Envoyez une photo ou un PDF de votre document. Nous répondons avec le prix et le délai.',
    waButton: 'Envoyer mes documents par WhatsApp',
    waMessage: 'Bonjour, je souhaite un devis pour : ',
    faqTitle: 'Questions fréquentes',
    more: 'Autres pages en français',
    trLabel: 'Autres langues :',
    trLink: 'turc',
    enLink: 'anglais',
    home: 'Accueil',
  },
};

const deOnline: IntlFaq = {
  question: 'Kann ich meine Dokumente online senden?',
  answer: 'Ja. Senden Sie ein gut lesbares Foto oder einen Scan per WhatsApp oder E-Mail. Wir prüfen das Dokument und nennen Preis, Lieferzeit und ob eine vereidigte, notariell beglaubigte Übersetzung oder eine Apostille nötig ist. Originale werden nur verlangt, wenn die Behörde dies fordert.',
};

const ruOnline: IntlFaq = {
  question: 'Можно ли отправить документы онлайн?',
  answer: 'Да. Отправьте чёткое фото или скан документа в WhatsApp или по электронной почте. Мы проверим документ и сообщим стоимость, срок и нужен ли присяжный перевод, нотариальное заверение или апостиль. Оригинал нужен только если его требует принимающее ведомство.',
};

export const intlPages: readonly IntlPage[] = [
  {
    locale: 'de',
    slug: 'beglaubigte-uebersetzung-tuerkisch',
    trPath: '/yurt-disindan-noter-onayli-tercume',
    enPath: '/en/translation-from-abroad-turkey',
    eyebrow: 'ÜBERSETZUNG INS TÜRKISCHE',
    title: 'Beglaubigte Übersetzung Türkisch für Behörden in der Türkei',
    description: 'Notariell beglaubigte Übersetzung ins Türkische für Behörden in der Türkei. Dokumente online senden, vereidigte Übersetzer in Istanbul, ohne Anreise.',
    intro: 'Sie leben in Deutschland, Österreich oder der Schweiz und brauchen für eine Behörde in der Türkei eine Übersetzung ins Türkische? YP Metropol Tercüme in Istanbul lässt Ihre Dokumente von in der Türkei vereidigten Übersetzern übersetzen und bei einem türkischen Notar beglaubigen, ohne dass Sie anreisen müssen.',
    image: '/yp-metropol/document.webp',
    highlights: ['Dokumente online per WhatsApp oder E-Mail senden', 'In der Türkei vereidigte Übersetzer (yeminli tercüman)', 'Notarielle Beglaubigung in Istanbul', 'Vorab-Prüfung von Apostille und Reihenfolge'],
    keywords: ['beglaubigte übersetzung türkisch', 'übersetzung ins türkische beglaubigt', 'notariell beglaubigte übersetzung türkei', 'urkunden übersetzen türkisch', 'übersetzungsbüro istanbul deutsch'],
    sections: [
      {
        title: 'So funktioniert es',
        paragraphs: [
          'Sie senden uns einen Scan oder ein Foto Ihres Dokuments und nennen die Behörde in der Türkei, bei der es eingereicht wird. Wir prüfen Sprache, Dokumentart und Zweck und senden Ihnen ein Angebot.',
          'Nach Ihrer Zusage übersetzt ein vereidigter Übersetzer das Dokument, anschließend wird die Übersetzung bei einem türkischen Notar beglaubigt. Eine digitale Kopie erhalten Sie per E-Mail; die Übergabe des Originals planen wir gemeinsam.',
        ],
        bullets: ['Dokument online senden', 'Behörde und Zweck nennen', 'Angebot bestätigen', 'Vereidigte Übersetzung und Notar', 'Digitale Kopie und Übergabe'],
      },
      {
        title: 'Für welche Vorgänge in der Türkei?',
        paragraphs: ['Deutsche, österreichische und Schweizer Urkunden müssen für türkische Behörden meist ins Türkische übersetzt und notariell beglaubigt werden. Klären Sie die genauen Anforderungen immer mit der zuständigen Stelle.'],
        bullets: ['Immobilienkauf und -verkauf (Grundbuch / Tapu)', 'Erbschaft und Erbschein (Veraset)', 'Eintragung von Ehe, Geburt oder Scheidung in türkische Register', 'Anerkennung ausländischer Scheidungsurteile (Tanıma-Tenfiz)', 'Anerkennung von Diplomen (Denklik)', 'Bank- und Notarangelegenheiten'],
      },
      {
        title: 'Apostille: die richtige Reihenfolge',
        paragraphs: [
          'Deutschland, Österreich, die Schweiz und die Türkei sind Mitglieder des Haager Apostille-Übereinkommens. Eine Urkunde, die in der Türkei verwendet werden soll, erhält in der Regel zuerst im Ausstellungsland eine Apostille.',
          'Danach werden Urkunde und Apostille gemeinsam ins Türkische übersetzt und in der Türkei notariell beglaubigt. Wir prüfen vor Beginn, ob Ihr Dokument bereits eine Apostille trägt.',
        ],
      },
      {
        title: 'Häufig übersetzte Dokumente',
        paragraphs: ['Diese Dokumente übersetzen wir besonders oft. Andere Dokumente können Sie ebenfalls senden.'],
        bullets: ['Geburtsurkunde und Eheurkunde', 'Scheidungsurteil', 'Führungszeugnis', 'Meldebescheinigung / Meldezettel', 'Führerschein', 'Zeugnisse, Diplome und Notenspiegel', 'Vollmachten von deutschen Notaren'],
      },
      {
        title: 'Wichtig: Verwendung in Deutschland',
        paragraphs: ['Dieses Angebot richtet sich an Dokumente für türkische Behörden. Deutsche, österreichische und Schweizer Behörden verlangen für türkische Urkunden oft eine Übersetzung durch einen im eigenen Land vereidigten Übersetzer. Fragen Sie dort vorab nach, ob eine in der Türkei beglaubigte Übersetzung akzeptiert wird.'],
      },
    ],
    faqs: [
      { question: 'Muss ich in die Türkei reisen?', answer: 'In den meisten Fällen nicht. Übersetzung und notarielle Beglaubigung erfolgen in Istanbul. Falls ein Original benötigt wird, teilen wir Ihnen das nach der Prüfung mit; die Übergabe kann auch über Angehörige in der Türkei erfolgen.' },
      { question: 'Wird die Apostille mitübersetzt?', answer: 'Ja. Die Apostille ist Teil der Urkunde und wird zusammen mit ihr ins Türkische übersetzt.' },
      { question: 'Was kostet die Übersetzung?', answer: 'Der Preis hängt von Sprache, Umfang, notarieller Beglaubigung und Übergabeart ab. Nach Prüfung Ihres Dokuments erhalten Sie ein konkretes Angebot.' },
      deOnline,
    ],
  },
  {
    locale: 'de',
    slug: 'apostille-tuerkei',
    trPath: '/apostil-onayi',
    enPath: '/en/apostille-istanbul',
    eyebrow: 'APOSTILLE',
    title: 'Apostille Türkei – Urkunden für und aus der Türkei',
    description: 'Apostille und Übersetzung für Urkunden aus der Türkei und für die Türkei: richtige Reihenfolge, vereidigte Übersetzung, Notar. Beratung in Istanbul, online.',
    intro: 'Ob Sie eine türkische Urkunde in Deutschland verwenden oder eine deutsche Urkunde in der Türkei einreichen möchten: Apostille, Übersetzung und Beglaubigung müssen in der richtigen Reihenfolge erfolgen. Wir prüfen Ihr Dokument und planen die Schritte mit Ihnen.',
    image: '/yp-metropol/document.webp',
    highlights: ['Prüfung der richtigen Reihenfolge', 'Vereidigte Übersetzung inklusive Apostille', 'Notarielle Beglaubigung in Istanbul', 'Beratung per WhatsApp und E-Mail'],
    keywords: ['apostille türkei', 'apostille türkische urkunde', 'türkische geburtsurkunde apostille', 'apostille übersetzung türkisch', 'urkunde für türkei beglaubigen'],
    sections: [
      {
        title: 'Deutsche Urkunde für die Türkei',
        paragraphs: ['Zuerst wird die Apostille im Ausstellungsland bei der dort zuständigen Stelle eingeholt. Danach werden Urkunde und Apostille ins Türkische übersetzt und in der Türkei notariell beglaubigt.'],
        bullets: ['Apostille im Ausstellungsland', 'Übersetzung ins Türkische', 'Notarielle Beglaubigung in der Türkei'],
      },
      {
        title: 'Türkische Urkunde für Deutschland',
        paragraphs: [
          'Türkische Urkunden erhalten die Apostille bei der in der Türkei zuständigen Stelle, je nach Dokument zum Beispiel beim Gouverneursamt, beim Landratsamt (Kaymakamlık) oder bei Gerichten.',
          'Ob anschließend eine in der Türkei beglaubigte Übersetzung genügt oder eine Übersetzung durch einen in Deutschland vereidigten Übersetzer verlangt wird, entscheidet die deutsche Behörde. Bitte klären Sie das vorab.',
        ],
      },
      {
        title: 'Typische Dokumente',
        paragraphs: ['Apostille und Übersetzung werden besonders häufig für diese Dokumente benötigt.'],
        bullets: ['Personenstandsregisterauszug (Nüfus kayıt örneği)', 'Geburts- und Heiratsurkunden', 'Diplome und Zeugnisse', 'Führungszeugnis (Adli sicil kaydı)', 'Vollmachten', 'Gerichtsurteile'],
      },
    ],
    faqs: [
      { question: 'Brauche ich das Original für die Apostille?', answer: 'Ja, die Apostille wird in der Regel auf dem Original oder einer amtlich ausgestellten Urkunde angebracht. Wie Sie das Original übergeben, besprechen wir nach der Prüfung.' },
      { question: 'Gilt die Apostille in allen Ländern?', answer: 'Nur in Mitgliedstaaten des Haager Übereinkommens. Für andere Länder ist meist eine konsularische Legalisation nötig.' },
      deOnline,
    ],
  },
  {
    locale: 'de',
    slug: 'dolmetscher-istanbul',
    trPath: '/sozlu-tercume',
    enPath: '/en/interpreter-istanbul',
    eyebrow: 'DOLMETSCHER',
    title: 'Dolmetscher Istanbul – Deutsch-Türkisch vor Ort und online',
    description: 'Deutsch-türkische Dolmetscher in Istanbul für Notar, Grundbuchamt (Tapu), Geschäftstermine und Krankenhaus – auch online per Zoom, Teams oder Google Meet.',
    intro: 'Wir vermitteln deutsch-türkische Dolmetscher für Termine in Istanbul und für Online-Besprechungen. Der Dolmetscher wird nach Thema und Anlass ausgewählt, damit Fachbegriffe sicher übertragen werden.',
    image: '/yp-metropol/interpreting.webp',
    highlights: ['Deutsch-Türkisch und weitere Sprachen', 'Notar- und Grundbuchtermine', 'Online-Meetings per Zoom, Teams, Meet', 'Konsekutiv- und Simultandolmetschen'],
    keywords: ['dolmetscher istanbul', 'deutsch türkisch dolmetscher istanbul', 'dolmetscher notar türkei', 'online dolmetscher türkisch', 'dolmetscher tapu istanbul'],
    sections: [
      {
        title: 'Wo wir dolmetschen',
        paragraphs: ['Unsere Dolmetscher begleiten Sie bei privaten und geschäftlichen Terminen.'],
        bullets: ['Notartermine und Vollmachten', 'Termine beim Grundbuchamt (Tapu)', 'Geschäftsbesprechungen und Verhandlungen', 'Krankenhaus- und Arztbesuche', 'Online-Meetings mit Partnern in der Türkei'],
      },
      {
        title: 'Online dolmetschen',
        paragraphs: ['Für Besprechungen per Zoom, Microsoft Teams oder Google Meet nimmt der Dolmetscher online teil. Teilen Sie uns Datum, Uhrzeit (mit Zeitzone), Sprachen, Thema und Plattform mit.'],
      },
      {
        title: 'Buchung',
        paragraphs: ['Senden Sie uns Datum, Ort oder Plattform, Dauer und Thema. Bei Notarterminen prüfen wir, ob der Dolmetscher beim jeweiligen Notar vereidigt ist. Unterlagen vorab erleichtern die Vorbereitung.'],
      },
    ],
    faqs: [
      { question: 'Wie früh sollte ich buchen?', answer: 'Für Deutsch-Türkisch genügen oft wenige Tage. Bei Konferenzen oder Simultandolmetschen bitte so früh wie möglich anfragen.' },
      { question: 'Kann der Dolmetscher online teilnehmen?', answer: 'Ja, bei Online-Besprechungen nimmt der Dolmetscher über den Meeting-Link teil.' },
      deOnline,
    ],
  },
  {
    locale: 'de',
    slug: 'immobilienkauf-tuerkei-uebersetzer',
    trPath: '/tapu-tercumani',
    enPath: '/en/title-deed-translator-istanbul',
    eyebrow: 'IMMOBILIEN IN DER TÜRKEI',
    title: 'Übersetzer für Immobilienkauf in der Türkei (Tapu)',
    description: 'Vereidigter Dolmetscher für den Tapu-Termin, Übersetzung von Reisepass und Vollmacht: Unterstützung beim Immobilienkauf in Istanbul für Deutschsprachige.',
    intro: 'Beim Kauf oder Verkauf einer Immobilie in der Türkei verlangt das Grundbuchamt (Tapu) von Ausländern, die kein Türkisch sprechen, in der Regel einen vereidigten Dolmetscher. Wir stellen Dolmetscher für den Termin und übersetzen die nötigen Unterlagen.',
    image: '/yp-metropol/interpreting.webp',
    highlights: ['Vereidigte Dolmetscher für den Tapu-Termin', 'Übersetzung von Reisepass und Vollmacht', 'Vollmachten aus dem Ausland mit Apostille', 'Deutsch-Türkisch und weitere Sprachen'],
    keywords: ['immobilienkauf türkei übersetzer', 'tapu dolmetscher', 'dolmetscher grundbuchamt türkei', 'vollmacht türkei immobilie übersetzen', 'reisepass übersetzung türkei'],
    sections: [
      {
        title: 'Dolmetscher beim Grundbuchamt',
        paragraphs: ['Spricht der Käufer oder Verkäufer kein Türkisch, wird beim Tapu-Termin in der Regel ein vereidigter Dolmetscher benötigt, der sich ausweisen kann. Die genauen Anforderungen des jeweiligen Grundbuchamts klären wir vorab mit Ihnen oder Ihrem Makler.'],
      },
      {
        title: 'Vollmacht statt persönlicher Anwesenheit',
        paragraphs: [
          'Wenn Sie nicht selbst anreisen, kann eine bevollmächtigte Person den Termin wahrnehmen. Die Vollmacht kann bei einem türkischen Notar mit Dolmetscher erstellt werden.',
          'Eine im Ausland bei einem Notar erstellte Vollmacht benötigt in der Regel eine Apostille und wird anschließend ins Türkische übersetzt und in der Türkei notariell beglaubigt. Vollmachten beim türkischen Konsulat werden direkt auf Türkisch ausgestellt.',
        ],
      },
      {
        title: 'Häufig benötigte Unterlagen',
        paragraphs: ['Welche Unterlagen verlangt werden, hängt vom Vorgang ab. Häufig übersetzt werden:'],
        bullets: ['Reisepass (notariell beglaubigte Übersetzung)', 'Vollmacht', 'Heiratsurkunde bei gemeinsamem Eigentum', 'Erbunterlagen bei Erbschaftsfällen'],
      },
    ],
    faqs: [
      { question: 'Brauche ich beim Tapu-Termin immer einen Dolmetscher?', answer: 'Wenn Sie kein Türkisch sprechen, ist das in der Regel erforderlich. Die Anforderungen können je nach Grundbuchamt variieren; wir klären das vorab.' },
      { question: 'Arbeiten Sie mit Maklern zusammen?', answer: 'Ja. Makler und Anwälte können Termine und Übersetzungen direkt mit uns abstimmen.' },
      deOnline,
    ],
  },
  {
    locale: 'ru',
    slug: 'perevod-dokumentov-stambul',
    trPath: '/rusca-tercume',
    enPath: '/en/sworn-translator-istanbul',
    eyebrow: 'ПЕРЕВОД ДОКУМЕНТОВ',
    title: 'Перевод документов в Стамбуле – присяжный и нотариальный',
    description: 'Присяжный и нотариальный перевод документов с русского на турецкий в Стамбуле: паспорт, свидетельства, дипломы, доверенности. Отправьте документы онлайн.',
    intro: 'YP Metropol Tercüme – бюро переводов в районе Меджидиекёй (Шишли), Стамбул. Мы переводим документы с русского и других языков на турецкий для турецких ведомств, нотариусов, университетов и банков. Перевод выполняет присяжный переводчик, при необходимости организуется нотариальное заверение.',
    image: '/yp-metropol/document.webp',
    highlights: ['Присяжные переводчики (yeminli tercüman)', 'Нотариальное заверение в Стамбуле', 'Отправка документов онлайн', 'Офис в Меджидиекёй, Шишли'],
    keywords: ['перевод документов стамбул', 'перевод с русского на турецкий', 'присяжный переводчик стамбул', 'нотариальный перевод стамбул', 'бюро переводов стамбул'],
    sections: [
      {
        title: 'Какие документы мы переводим',
        paragraphs: ['Чаще всего к нам обращаются с личными и официальными документами.'],
        bullets: ['Паспорт', 'Свидетельство о рождении и о браке', 'Свидетельство о расторжении брака', 'Справка о несудимости', 'Диплом и приложение', 'Доверенность', 'Водительское удостоверение'],
      },
      {
        title: 'Присяжный и нотариальный перевод',
        paragraphs: [
          'В Турции присяжный перевод (yeminli tercüme) подписывает переводчик, принёсший присягу у нотариуса. Многие ведомства дополнительно требуют нотариальное заверение подписи переводчика (noter onaylı tercüme).',
          'Документы, выданные за рубежом, для использования в Турции обычно должны иметь апостиль страны выдачи. Апостиль переводится вместе с документом.',
        ],
      },
      {
        title: 'Как заказать перевод',
        paragraphs: ['Отправьте фото или скан документа в WhatsApp или по электронной почте и укажите, в какое ведомство он будет подаваться. Мы сообщим стоимость и срок, после подтверждения выполним перевод и при необходимости заверим его у нотариуса.'],
        bullets: ['Отправьте документ онлайн', 'Укажите ведомство и цель', 'Подтвердите стоимость', 'Перевод и заверение', 'Получение'],
      },
    ],
    faqs: [
      { question: 'Нужно ли приходить в офис?', answer: 'Обычно нет. Документы можно отправить онлайн. Если ведомство требует оригинал, мы сообщим об этом заранее.' },
      { question: 'Сколько стоит перевод?', answer: 'Стоимость зависит от языка, объёма, необходимости нотариального заверения и срока. Точную цену назовём после просмотра документа.' },
      ruOnline,
    ],
  },
  {
    locale: 'ru',
    slug: 'notarialnyy-perevod-v-turcii',
    trPath: '/noter-onayli-tercume',
    enPath: '/en/notarized-translation-istanbul',
    eyebrow: 'НОТАРИАЛЬНЫЙ ПЕРЕВОД',
    title: 'Нотариальный перевод в Турции – Стамбул, онлайн',
    description: 'Нотариальный перевод документов в Турции для ВНЖ, брака, покупки недвижимости, банка и гражданства. Присяжный переводчик и нотариус в Стамбуле.',
    intro: 'Для турецких ведомств иностранные документы обычно нужно перевести на турецкий язык у присяжного переводчика и заверить перевод у нотариуса. Мы организуем весь процесс в Стамбуле – документы можно отправить онлайн.',
    image: '/yp-metropol/document.webp',
    highlights: ['Перевод и заверение в одном месте', 'Проверка апостиля до начала работы', 'Отправка документов онлайн', 'Более 20 языков'],
    keywords: ['нотариальный перевод турция', 'нотариальный перевод стамбул', 'заверенный перевод на турецкий', 'перевод документов для турции', 'перевод с апостилем турция'],
    sections: [
      {
        title: 'Когда нужен нотариальный перевод',
        paragraphs: ['Нотариально заверенный перевод часто требуется в следующих случаях. Точные требования уточняйте в принимающем ведомстве.'],
        bullets: ['Вид на жительство (ikamet izni)', 'Заключение брака в Турции', 'Покупка и продажа недвижимости (тапу)', 'Открытие счёта и банковские операции', 'Получение турецкого гражданства', 'Признание дипломов'],
      },
      {
        title: 'Правильный порядок: апостиль, перевод, нотариус',
        paragraphs: ['Документ, выданный за рубежом, обычно сначала получает апостиль в стране выдачи. Затем документ вместе с апостилем переводится на турецкий язык, и перевод заверяется у турецкого нотариуса. Мы проверяем наличие апостиля до начала работы.'],
      },
    ],
    faqs: [
      { question: 'Нужно ли переводить апостиль?', answer: 'Да, апостиль является частью документа и переводится вместе с ним.' },
      { question: 'Можно ли сделать всё без визита в Турцию?', answer: 'Во многих случаях да. Перевод и заверение выполняются в Стамбуле, а оригинал при необходимости можно передать через представителя.' },
      ruOnline,
    ],
  },
  {
    locale: 'ru',
    slug: 'perevodchik-tapu-stambul',
    trPath: '/tapu-tercumani',
    enPath: '/en/title-deed-translator-istanbul',
    eyebrow: 'НЕДВИЖИМОСТЬ В ТУРЦИИ',
    title: 'Переводчик для тапу в Стамбуле – покупка недвижимости',
    description: 'Присяжный переводчик для сделки в тапу (кадастр), перевод паспорта и доверенности при покупке недвижимости в Турции. Стамбул, онлайн-заявка.',
    intro: 'При покупке или продаже недвижимости в Турции иностранцу, который не говорит по-турецки, в управлении тапу обычно требуется присяжный переводчик. Мы предоставляем переводчика на сделку и переводим необходимые документы.',
    image: '/yp-metropol/interpreting.webp',
    highlights: ['Присяжный переводчик на сделку в тапу', 'Перевод паспорта и доверенности', 'Работаем с риелторами и юристами', 'Русский, английский и другие языки'],
    keywords: ['переводчик тапу стамбул', 'переводчик для покупки недвижимости в турции', 'перевод паспорта для тапу', 'доверенность турция недвижимость перевод', 'переводчик у нотариуса стамбул'],
    sections: [
      {
        title: 'Переводчик на сделку',
        paragraphs: ['Если покупатель или продавец не владеет турецким языком, при подписании в тапу, как правило, должен присутствовать присяжный переводчик с документом, удостоверяющим личность. Требования конкретного управления мы уточняем заранее вместе с вами или вашим риелтором.'],
      },
      {
        title: 'Сделка по доверенности',
        paragraphs: [
          'Если вы не можете присутствовать лично, сделку может провести ваш представитель по доверенности. Доверенность можно оформить у турецкого нотариуса с участием переводчика.',
          'Доверенность, оформленная у нотариуса за рубежом, обычно должна иметь апостиль, после чего её переводят на турецкий язык и заверяют у нотариуса в Турции.',
        ],
      },
      {
        title: 'Какие документы переводятся',
        paragraphs: ['Перечень зависит от сделки. Чаще всего переводятся:'],
        bullets: ['Паспорт (нотариально заверенный перевод)', 'Доверенность', 'Свидетельство о браке при совместной собственности', 'Документы о наследстве'],
      },
    ],
    faqs: [
      { question: 'Всегда ли нужен переводчик в тапу?', answer: 'Если вы не говорите по-турецки, как правило, да. Требования могут отличаться в разных управлениях, поэтому мы уточняем их заранее.' },
      { question: 'Работаете ли вы с риелторами?', answer: 'Да. Риелторы и юристы могут согласовывать с нами даты сделок и переводы напрямую.' },
      ruOnline,
    ],
  },
  {
    locale: 'ru',
    slug: 'perevod-dlya-vnzh-turciya',
    enPath: '/en/residence-permit-translation',
    trPath: '/ikamet-izni-belge-tercumesi',
    eyebrow: 'ВНЖ В ТУРЦИИ',
    title: 'Перевод документов для ВНЖ в Турции',
    description: 'Перевод и нотариальное заверение документов для вида на жительство в Турции: семейный, студенческий и другие ВНЖ. Стамбул, документы онлайн.',
    intro: 'Для оформления вида на жительство (ikamet izni) в Турции иностранные документы часто нужно перевести на турецкий язык и заверить у нотариуса. Мы подготовим переводы в нужном формате.',
    image: '/yp-metropol/document.webp',
    highlights: ['Переводы для семейного и студенческого ВНЖ', 'Нотариальное заверение', 'Проверка апостиля', 'Документы онлайн'],
    keywords: ['перевод документов для внж турция', 'внж турция перевод', 'семейный внж турция документы перевод', 'перевод свидетельства о браке на турецкий', 'нотариальный перевод для внж'],
    sections: [
      {
        title: 'Какие документы могут понадобиться',
        paragraphs: ['Перечень зависит от типа ВНЖ и актуальных требований миграционной службы. Чаще всего переводятся:'],
        bullets: ['Свидетельство о браке (семейный ВНЖ)', 'Свидетельство о рождении детей', 'Справка о несудимости', 'Документы об образовании и зачислении', 'Справки о доходах'],
      },
      {
        title: 'Формат перевода',
        paragraphs: ['Обычно требуется перевод присяжного переводчика с нотариальным заверением. Документы, выданные за рубежом, как правило, должны иметь апостиль или консульскую легализацию. Актуальные требования уточняйте в миграционной службе.'],
      },
    ],
    faqs: [
      { question: 'Как быстро можно получить перевод?', answer: 'Срок зависит от объёма и языка. Часто стандартные документы готовы в короткие сроки; точный срок сообщим после просмотра.' },
      ruOnline,
    ],
  },
  ...arabicPages,
  ...abroadIntlPages,
  ...globalIntlPages,
];

export function getIntlPage(locale: IntlLocale, slug: string) {
  return intlPages.find((page) => page.locale === locale && page.slug === slug);
}

export function intlPagesFor(locale: IntlLocale) {
  return intlPages.filter((page) => page.locale === locale);
}

/** Türkçe sayfa yolu → hreflang alternatifleri (en, de, ru, ar, fa, fr) */
export function alternatesForTrPath(trPath: string): Record<string, string> | undefined {
  const result: Record<string, string> = {};
  const en = englishAlternateForTrPath[trPath];
  if (en) result.en = en;
  for (const page of intlPages) {
    if (page.trPath === trPath && !result[page.locale]) result[page.locale] = '/' + page.locale + '/' + page.slug;
  }
  return Object.keys(result).length ? result : undefined;
}
