/** Farsça, Rusça, Almanca ve Fransızca blog yazıları. Kaynak notu: bkz. ar.ts; boşanma tescili: Nüfus Hizmetleri Kanunu 27/A ve yönetmeliği. */
import type { IntlPost } from './types';

const home = '/yp-metropol/home/';
const date = '2026-12-27';

export const otherPosts: readonly IntlPost[] = [
  {
    locale: 'fa',
    slug: 'vekalat-kharid-melk-turkiye',
    title: 'وکالت برای خرید ملک در ترکیه از ایران: مدارک، تأیید و ترجمه',
    seoTitle: 'وکالت خرید ملک در ترکیه از ایران: مدارک و ترجمه رسمی',
    description: 'چطور از ایران برای خرید ملک یا کار اداری در ترکیه وکالت بدهیم؟ شرایط پذیرش در اداره تاپو، عکس، تأیید کنسولگری و ترجمه ترکی با مهر نوتر.',
    keywords: ['وکالت خرید ملک در ترکیه', 'وکالتنامه برای ترکیه', 'ترجمه وکالتنامه به ترکی', 'خرید ملک در ترکیه از ایران', 'ترجمه رسمی ترکی استانبول'],
    image: home + 'legal-review-v2.webp',
    date,
    intro: 'اگر نمی‌توانید برای امضای سند به ترکیه بیایید، می‌توانید به وکیل یا فرد مورد اعتمادتان وکالت بدهید. اما هر وکالتنامه‌ای در اداره تاپو پذیرفته نمی‌شود. در این مطلب شرایط و ترتیب کارها را ساده توضیح می‌دهیم.',
    summary: [
      'ایران عضو کنوانسیون آپوستیل نیست؛ وکالتنامه ایرانی به تأیید مراجع ایران و سپس نمایندگی ترکیه نیاز دارد.',
      'وکالتنامه باید عکس تأییدشده وکالت‌دهنده و اختیار صریح خرید داشته باشد.',
      'ترجمه ترکی باید به تأیید نوتر برسد.',
    ],
    sections: [
      {
        title: 'دو راه برای تنظیم وکالت',
        paragraphs: [
          'راه اول، تنظیم وکالت در سفارت یا کنسولگری ترکیه است. این وکالت به زبان ترکی تنظیم می‌شود و مراحل تأیید بعدی را ندارد. اگر ترکی نمی‌دانید، درباره حضور مترجم از کنسولگری بپرسید.',
          'راه دوم، دفتر اسناد رسمی در ایران است. در این حالت باید سند تأیید و سپس در ترکیه ترجمه شود. قبل از امضا متن را با وکیل خود در ترکیه هماهنگ کنید.',
        ],
      },
      {
        title: 'اداره تاپو به چه چیزهایی نگاه می‌کند؟',
        bullets: [
          'سند به زبان رسمی کشور صادرکننده تنظیم شده باشد.',
          'عکس جدید وکالت‌دهنده روی سند باشد و با مهر مرجع صادرکننده تأیید شود.',
          'امضا و مهر دفترخانه را مرجع ذی‌صلاح کشور و سپس کنسولگری ترکیه تأیید کرده باشد.',
          'اختیار همان کاری که انجام می‌شود، مثلاً خرید و ثبت ملک، صریح نوشته شده باشد.',
          'ترجمه ترکی با تأیید نوتر همراه سند باشد.',
        ],
      },
      {
        title: 'چه اختیاراتی را بنویسیم؟',
        paragraphs: ['وکالت خیلی کلی خطر دارد و وکالت خیلی محدود کار را متوقف می‌کند. این موارد را با وکیل خود مرور کنید:'],
        bullets: ['خرید و ثبت ملک به نام شما', 'درخواست گزارش ارزیابی و شماره مالیاتی', 'انتقال انشعاب آب، برق و گاز', 'امور بانکی، فقط اگر واقعاً لازم است', 'حق توکیل به غیر، فقط با آگاهی کامل'],
      },
      {
        title: 'ترتیب پیشنهادی',
        steps: [
          'پیش‌نویس را از وکیل خود در ترکیه بگیرید.',
          'سند را با عکس در دفترخانه تنظیم کنید.',
          'تأییدهای ایران و نمایندگی ترکیه را بگیرید.',
          'عکس همه صفحه‌ها و مهرها را در واتساپ برای ما بفرستید.',
          'ترجمه رسمی انجام می‌شود و به تأیید نوتر می‌رسد.',
          'وکیل شما نسخه نهایی را در استانبول تحویل می‌گیرد.',
        ],
      },
      {
        title: 'نام‌ها و تاریخ‌ها',
        paragraphs: ['نام لاتین باید دقیقاً مثل گذرنامه باشد. تاریخ‌های شمسی را همراه معادل میلادی می‌آوریم تا کارمند ترک دچار اشتباه نشود. برای همین تصویر صفحه اول گذرنامه را هم بفرستید.'],
      },
      {
        title: 'پیش از پرداخت بیعانه',
        paragraphs: ['محدودیت‌های مالکیت به تابعیت خریدار بستگی دارد و ممکن است تغییر کند. وضعیت تابعیت خود و وضعیت ملک را پیش از پرداخت از اداره تاپو یا وکیل بپرسید. قرارداد نزد نوتر به‌تنهایی مالکیت را منتقل نمی‌کند؛ مالکیت با ثبت در تاپو منتقل می‌شود.'],
      },
    ],
    faqs: [
      { question: 'آیا ترجمه انجام‌شده در ایران پذیرفته می‌شود؟', answer: 'به مرجع دریافت‌کننده بستگی دارد. راه مطمئن‌تر معمولاً ترجمه نزد مترجم رسمی در ترکیه و تأیید نوتر است.' },
      { question: 'با همین وکالت می‌توان اقامت هم گرفت؟', answer: 'فقط اگر اختیار آن در متن آمده باشد. برخی مراحل اقامت به حضور خود شخص نیاز دارد؛ از اداره مهاجرت بپرسید.' },
      { question: 'اصل سند لازم است؟', answer: 'برای قیمت و بررسی، عکس کافی است. برای تأیید نوتر و اداره تاپو معمولاً اصل سند لازم می‌شود.' },
    ],
    links: [{ href: '/fa/tarjome-rasmi-turkiye-iran', label: 'ترجمه رسمی مدارک ایرانی در ترکیه' }],
  },
  {
    locale: 'ru',
    slug: 'doverennost-dlya-turcii-iz-za-rubezha',
    title: 'Доверенность для Турции из-за рубежа: как оформить, чтобы её приняли',
    seoTitle: 'Доверенность для Турции из-за рубежа: апостиль и перевод',
    description: 'Как оформить доверенность для Турции в своей стране: фото доверителя, апостиль, нужные полномочия и нотариальный перевод на турецкий для Тапу и суда.',
    keywords: ['доверенность для Турции', 'доверенность на покупку недвижимости в Турции', 'апостиль для Турции', 'перевод доверенности на турецкий', 'доверенность тапу'],
    image: home + 'legal-review-v2.webp',
    date,
    intro: 'Продать квартиру в Анталье, получить наследство или вести дело в турецком суде можно без личного приезда. Для этого нужна доверенность. Но доверенность, привычная вашему нотариусу, в Турции может не подойти. Разберём, что проверяют и в каком порядке действовать.',
    summary: [
      'Подойдёт доверенность из турецкого консульства или от местного нотариуса.',
      'Для Тапу на доверенности нужна фотография доверителя, заверенная нотариусом.',
      'Доверенность местного нотариуса: апостиль, затем перевод на турецкий с нотариальным заверением.',
    ],
    sections: [
      {
        title: 'Консульство или местный нотариус?',
        paragraphs: [
          'Консульство Турции оформляет доверенность сразу по турецкой форме, апостиль ей не нужен. Минусы: запись на приём и дорога до консульства.',
          'Местный нотариус обычно ближе. Документ составляют на государственном языке вашей страны, затем ставят апостиль и переводят на турецкий. Этот путь выбирают чаще всего.',
        ],
      },
      {
        title: 'Требования земельного кадастра (Тапу)',
        paragraphs: ['Для сделок с недвижимостью управление кадастра Турции проверяет иностранную доверенность по таким пунктам:'],
        bullets: [
          'составлена на официальном языке страны выдачи;',
          'на ней есть свежая фотография доверителя, скреплённая печатью нотариуса;',
          'стоит апостиль, а для стран вне Гаагской конвенции есть консульская легализация;',
          'прямо названо действие: купить, продать, подарить, заложить;',
          'приложен нотариально заверенный перевод на турецкий.',
        ],
      },
      {
        title: 'Нужен ли апостиль: страны',
        table: {
          head: ['Страна выдачи', 'Что нужно'],
          rows: [
            ['Россия, Беларусь, Украина', 'Апостиль'],
            ['Казахстан, Узбекистан', 'Апостиль'],
            ['Кыргызстан, Таджикистан', 'Апостиль'],
            ['Азербайджан', 'Апостиль'],
            ['Германия, Израиль, США', 'Апостиль'],
            ['Туркменистан', 'Нет в списке Гаагской конвенции: уточните легализацию в консульстве Турции'],
          ],
        },
        paragraphs: ['С некоторыми странами у Турции есть двусторонние договоры о правовой помощи. Они могут менять требования, поэтому спросите учреждение, куда подаёте документ.'],
      },
      {
        title: 'Какие полномочия указать',
        bullets: [
          'Недвижимость: покупка или продажа, подпись в Тапу, оценка, получение денег (если вы этого хотите).',
          'Суд: ведение дела, обжалование, мировое соглашение и отказ от иска. Особые полномочия перечисляют отдельно.',
          'Развод: в доверенности должно быть прямо указано право вести дело о разводе; обычно требуется и фотография.',
          'Наследство: получение свидетельства о наследстве, налоговая, банк, регистрация в Тапу.',
          'Право передоверия: только если понимаете последствия.',
        ],
      },
      {
        title: 'Порядок действий',
        steps: [
          'Получите проект текста у турецкого юриста или риелтора.',
          'Попросите нас перевести проект, чтобы понимать, что подписываете.',
          'Подпишите доверенность у нотариуса с фотографией.',
          'Поставьте апостиль.',
          'Пришлите нам скан всех страниц, мы проверим печати до отправки оригинала.',
          'Присяжный переводчик делает перевод, нотариус в Стамбуле его заверяет.',
        ],
      },
      {
        title: 'Частые причины отказа',
        bullets: [
          'нет фотографии или она не скреплена печатью;',
          'перевод сделан до апостиля, и апостиль остался без перевода;',
          'имя написано не так, как в загранпаспорте;',
          'указано «все действия», но не названа продажа или покупка.',
        ],
      },
    ],
    faqs: [
      { question: 'Подойдёт ли перевод, сделанный в моей стране?', answer: 'Такому переводу тоже может понадобиться заверение и апостиль. Обычно проще перевести документ в Турции у присяжного переводчика и заверить у турецкого нотариуса.' },
      { question: 'Сколько действует доверенность?', answer: 'Срок определяют текст документа и закон страны выдачи. Учреждение может попросить свежую доверенность, поэтому уточните это заранее.' },
      { question: 'Можно ли прислать скан?', answer: 'Для проверки и расчёта цены достаточно скана. Для нотариуса и Тапу, как правило, нужен оригинал.' },
    ],
    links: [
      { href: '/ru/perevodchik-tapu-stambul', label: 'Переводчик в Тапу' },
      { href: '/ru/notarialnyy-perevod-v-turcii', label: 'Нотариальный перевод в Турции' },
      { href: '/ru/perevod-dokumentov-kazahstan-uzbekistan', label: 'Документы из Казахстана и Узбекистана' },
    ],
  },
  {
    locale: 'de',
    slug: 'scheidung-in-der-tuerkei-anerkennen',
    title: 'Deutsche Scheidung in der Türkei anerkennen lassen: Unterlagen und Übersetzung',
    seoTitle: 'Scheidung in der Türkei anerkennen lassen: Unterlagen',
    description: 'In Deutschland, Österreich oder der Schweiz geschieden, in der Türkei noch verheiratet? So läuft die Eintragung: Konsulat oder Gericht, Apostille, Übersetzung.',
    keywords: ['scheidung in der türkei anerkennen', 'deutsches scheidungsurteil türkei', 'tanıma tenfiz', 'scheidungsurteil übersetzung türkisch', 'scheidung türkisches konsulat eintragen'],
    image: home + 'document-review-v2.webp',
    date,
    intro: 'Ein deutsches Scheidungsurteil ändert den Eintrag im türkischen Personenstandsregister nicht automatisch. Viele merken das erst bei der nächsten Heirat, bei einer Erbschaft oder beim Hauskauf in der Türkei. Es gibt zwei Wege, die Scheidung eintragen zu lassen.',
    summary: [
      'Weg 1: Eintragung ohne Gerichtsverfahren über Konsulat oder zuständige Registerbehörde.',
      'Weg 2: Anerkennungsverfahren (tanıma) vor einem türkischen Gericht, mit Vollstreckung (tenfiz) für Unterhalt oder andere vollstreckbare Teile.',
      'In beiden Fällen brauchen Sie das rechtskräftige Urteil, die Apostille und eine türkische Übersetzung.',
    ],
    sections: [
      {
        title: 'Weg 1: Eintragung ohne Gericht',
        paragraphs: [
          'Seit einer Gesetzesänderung (Art. 27/A des türkischen Personenstandsgesetzes) kann eine ausländische Scheidung direkt in das Familienregister eingetragen werden. Der Antrag ist auch bei türkischen Konsulaten möglich.',
          'Beide Seiten können gemeinsam oder getrennt beantragen. Bei getrennten Anträgen dürfen höchstens 90 Tage dazwischenliegen. Ist eine Seite verstorben oder ausländische Staatsangehörige, kann die türkische Seite den Antrag allein stellen.',
        ],
        bullets: ['Das Urteil muss rechtskräftig sein.', 'In der Türkei darf dazu kein Verfahren laufen oder abgelehnt worden sein.', 'Anträge sind persönlich oder durch Bevollmächtigte möglich.'],
      },
      {
        title: 'Weg 2: Gerichtliche Anerkennung',
        paragraphs: [
          'Macht die andere Seite nicht mit, bleibt in der Regel das Verfahren vor einem türkischen Gericht. Ihre Anwältin oder Ihr Anwalt in der Türkei kann es mit einer Vollmacht führen, oft ohne dass Sie anreisen.',
          'Wichtig: Die Eintragung nach Weg 1 betrifft nur die Scheidung selbst. Sorgerecht, Unterhalt oder Vermögensteilung werden dadurch nicht geregelt. Dafür kann ein gerichtliches Verfahren nötig sein.',
        ],
      },
      {
        title: 'Diese Unterlagen vorbereiten',
        table: {
          head: ['Dokument', 'Worauf achten'],
          rows: [
            ['Scheidungsurteil / Beschluss', 'Vollständige Ausfertigung mit allen Seiten'],
            ['Rechtskraftvermerk', 'Muss auf dem Urteil stehen oder als eigenes Dokument beiliegen'],
            ['Apostille', 'Wird im Ausstellungsland erteilt'],
            ['Türkische Übersetzung', 'Von Urteil, Rechtskraftvermerk und Apostille'],
            ['Ausweise beider Seiten', 'Schreibweise der Namen vergleichen'],
            ['Vollmacht', 'Bei Vertretung; das Recht zur Anerkennung ausdrücklich nennen'],
          ],
        },
      },
      {
        title: 'Reihenfolge',
        steps: [
          'Ausfertigung mit Rechtskraftvermerk beim Gericht anfordern.',
          'Apostille einholen.',
          'Beim Konsulat oder Anwalt nach der verlangten Form der Übersetzung fragen.',
          'Alle Seiten scannen und per WhatsApp oder E-Mail senden.',
          'Vereidigte Übersetzung und, falls verlangt, notarielle Beglaubigung in Istanbul.',
        ],
      },
      {
        title: 'Konsulat und Übersetzung: vorher fragen',
        paragraphs: ['Konsulate haben eigene Vorgaben: Manche verlangen Übersetzungen von Personen, die bei ihnen registriert sind, oder eine Apostille auch auf der Übersetzung. Für Verfahren in der Türkei ist dagegen die Übersetzung durch einen in der Türkei vereidigten Übersetzer mit notarieller Beglaubigung üblich. Klären Sie zuerst, wo Sie den Antrag stellen.'],
      },
      {
        title: 'Typische Stolpersteine',
        bullets: ['Der Rechtskraftvermerk fehlt oder ist nicht übersetzt.', 'Der Name nach der Heirat ist in der Türkei anders eingetragen.', 'Kinder oder eine zweite Staatsangehörigkeit sind noch nicht im türkischen Register erfasst.', 'Die Apostille wurde erst nach der Übersetzung eingeholt.'],
      },
    ],
    faqs: [
      { question: 'Kann ich in der Türkei wieder heiraten, bevor die Scheidung eingetragen ist?', answer: 'Solange Sie im türkischen Register als verheiratet geführt werden, wird es dort Schwierigkeiten geben. Lassen Sie die Scheidung zuerst eintragen.' },
      { question: 'Muss das ganze Urteil übersetzt werden?', answer: 'In der Regel ja, einschließlich Stempel, Rechtskraftvermerk und Apostille. Ihre Anwaltskanzlei oder das Konsulat kann im Einzelfall etwas anderes sagen.' },
      { question: 'Übernehmen Sie das Verfahren?', answer: 'Nein. Wir sind ein Übersetzungsbüro und keine Anwaltskanzlei. Wir liefern die Übersetzung und kümmern uns um die notarielle Beglaubigung.' },
    ],
    links: [
      { href: '/de/beglaubigte-uebersetzung-tuerkisch', label: 'Beglaubigte Übersetzung ins Türkische' },
      { href: '/de/apostille-tuerkei', label: 'Apostille und Türkei' },
    ],
  },
  {
    locale: 'fr',
    slug: 'procuration-turquie-depuis-etranger',
    title: 'Procuration pour la Turquie depuis l’étranger : la faire accepter du premier coup',
    seoTitle: 'Procuration pour la Turquie : apostille et traduction',
    description: 'Vendre, acheter, hériter ou divorcer en Turquie sans s’y rendre : photo, pouvoirs, apostille et traduction notariée en turc exigés pour une procuration.',
    keywords: ['procuration pour la Turquie', 'procuration notariée Turquie', 'apostille Turquie', 'traduction procuration turc', 'achat immobilier Turquie procuration'],
    image: home + 'legal-review-v2.webp',
    date,
    intro: 'Vous vivez en France, en Belgique, en Suisse, au Canada ou au Maghreb et vous avez une démarche en Turquie ? Une procuration permet à un avocat ou à un proche d’agir à votre place. Encore faut-il qu’elle réponde aux règles turques. Voici les points à vérifier avant de signer.',
    summary: [
      'Deux possibilités : le consulat de Turquie ou un notaire de votre pays.',
      'Pour le registre foncier (Tapu), la photo du mandant doit figurer sur l’acte et être authentifiée.',
      'Un acte étranger doit porter l’apostille, ou une légalisation, puis être traduit en turc avec certification par un notaire.',
    ],
    sections: [
      {
        title: 'Consulat ou notaire local ?',
        paragraphs: [
          'Le consulat de Turquie établit l’acte directement selon la forme turque. Aucune apostille n’est ensuite nécessaire. Il faut un rendez-vous et, si vous ne parlez pas turc, renseignez-vous sur la présence d’un interprète.',
          'Le notaire local rédige l’acte dans la langue officielle du pays. Il faudra ensuite l’apostille et la traduction en turc. Cette voie convient à ceux qui habitent loin du consulat.',
        ],
      },
      {
        title: 'Ce que vérifie le registre foncier turc',
        bullets: [
          'une photo récente du mandant, revêtue du sceau de l’autorité qui dresse l’acte ;',
          'l’apostille ou, pour un pays non membre de la Convention de La Haye, la légalisation par l’autorité locale puis par le consulat de Turquie ;',
          'le pouvoir précis : acheter, vendre, donner, hypothéquer ;',
          'une traduction turque certifiée par un notaire.',
        ],
      },
      {
        title: 'Apostille : votre pays est-il membre ?',
        table: {
          head: ['Pays où l’acte est signé', 'Formalité habituelle'],
          rows: [
            ['France, Belgique, Suisse, Luxembourg', 'Apostille'],
            ['Canada', 'Apostille (depuis janvier 2024)'],
            ['Maroc, Tunisie', 'Apostille'],
            ['Algérie', 'Apostille (depuis juillet 2026)'],
            ['Sénégal', 'Apostille (depuis mars 2023)'],
            ['Liban', 'Légalisation, puis consulat de Turquie'],
          ],
        },
        paragraphs: ['C’est le pays de signature qui compte, et non votre nationalité. Vérifiez la liste officielle de la Conférence de La Haye avant de commencer.'],
      },
      {
        title: 'Quels pouvoirs mentionner ?',
        bullets: [
          'Immobilier : achat ou vente, signature au Tapu, demande d’expertise, encaissement du prix si vous le souhaitez.',
          'Succession : demande de certificat d’héritier, déclaration fiscale, banque, transfert au Tapu.',
          'Divorce ou reconnaissance d’un jugement : le pouvoir doit être mentionné expressément.',
          'Société : constitution, signature des statuts, représentation auprès du registre du commerce.',
        ],
      },
      {
        title: 'Les étapes dans le bon ordre',
        steps: [
          'Demandez un projet de texte à votre avocat en Turquie.',
          'Faites-le traduire si vous ne lisez pas le turc.',
          'Signez devant le notaire, avec votre photo sur l’acte.',
          'Faites apposer l’apostille.',
          'Envoyez-nous un scan complet : nous vérifions sceaux et noms avant l’envoi de l’original.',
          'Traduction assermentée, puis certification par un notaire à Istanbul.',
        ],
      },
      {
        title: 'Les erreurs qui font perdre du temps',
        bullets: ['Signature seulement légalisée en mairie alors que l’organisme turc attend un acte notarié.', 'Photo absente ou non scellée.', 'Traduction faite avant l’apostille.', 'Nom d’usage sur l’acte, nom de naissance sur le passeport.'],
      },
    ],
    faqs: [
      { question: 'Une traduction assermentée faite en France suffit-elle ?', answer: 'Elle peut nécessiter à son tour une apostille, et l’organisme turc peut demander une autre forme. Il est souvent plus simple de faire traduire l’acte en Turquie par un traducteur assermenté, avec certification du notaire.' },
      { question: 'Peut-on travailler à partir d’un scan ?', answer: 'Oui pour le contrôle, le devis et la traduction. L’original est en général demandé pour le notaire et le Tapu.' },
      { question: 'Rédigez-vous la procuration ?', answer: 'Non. Le contenu juridique relève de votre avocat ou de votre notaire. Nous traduisons le projet et l’acte final.' },
    ],
    links: [
      { href: '/fr/traduction-assermentee-turquie', label: 'Traduction assermentée en Turquie' },
      { href: '/fr/traduction-documents-algerie-maroc-tunisie', label: 'Documents d’Algérie, du Maroc et de Tunisie' },
    ],
  },
];
