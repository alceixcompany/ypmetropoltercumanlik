/** Almanca, Rusça, Fransızca ek sayfalar (31.12.2026): Google önerilerinde aranan, sitede karşılığı olmayan konular. */
import type { IntlPage } from '@/lib/intl-pages';

const image = '/yp-metropol/home/document-review-v2.webp';

export const globalIntlPages: readonly IntlPage[] = [
  {
    locale: 'de',
    slug: 'tuerkische-heiratsurkunde-uebersetzen',
    eyebrow: 'HEIRATSURKUNDE',
    title: 'Türkische Heiratsurkunde übersetzen lassen',
    description: 'Türkische Heiratsurkunde übersetzen oder Formül B nutzen? Welche Urkunde Behörden meinen, wann die Übersetzung entfällt und wann eine Apostille nötig ist.',
    intro: 'Wer in der Türkei geheiratet hat, hält meist nur das rote Familienbuch in der Hand. Deutsche Stellen meinen mit „Heiratsurkunde“ aber oft ein anderes Papier. Klären Sie das zuerst, denn manchmal brauchen Sie gar keine Übersetzung.',
    image,
    highlights: ['Formül B zuerst prüfen', 'Familienbuch, Registerauszug, Formül B im Vergleich', 'Deutsche Heiratsurkunde für die Türkei', 'Unterlagen als Scan senden'],
    keywords: ['türkische heiratsurkunde übersetzen lassen', 'türkische heiratsurkunde formül b', 'türkische heiratsurkunde apostille', 'türkische heiratsurkunde in deutschland gültig', 'türkische heiratsurkunde beantragen'],
    sections: [
      { title: 'Welche Urkunde haben Sie?', paragraphs: ['In der Türkei gibt es mehrere Nachweise über eine Eheschließung.'], bullets: ['Evlilik cüzdanı: das Familienbuch von der Trauung', 'Formül B: mehrsprachiger Auszug aus dem Heiratsregister', 'Nüfus kayıt örneği: Auszug aus dem Personenstandsregister mit Familienstand'] },
      { title: 'Formül B: oft ohne Übersetzung', paragraphs: ['Formül B beruht auf einem internationalen Übereinkommen, dem unter anderem Deutschland, Österreich, die Schweiz und die Türkei angehören. Der Auszug ist mehrsprachig vorgedruckt und wird in diesen Staaten in der Regel ohne weitere Übersetzung und ohne Apostille verwendet.', 'Sie bekommen ihn beim türkischen Personenstandsamt (Nüfus Müdürlüğü) oder über ein türkisches Konsulat.'] },
      { title: 'Wann trotzdem übersetzt wird', paragraphs: ['Verlangt das Amt einen vollständigen Registerauszug oder das Familienbuch, wird übersetzt. Deutsche Behörden bestehen dabei häufig auf Übersetzern, die in Deutschland beeidigt sind. Fragen Sie vorher nach, ob eine in Istanbul beglaubigte Übersetzung angenommen wird.'] },
      { title: 'Umgekehrt: deutsche Heiratsurkunde für die Türkei', paragraphs: ['Soll Ihre in Deutschland geschlossene Ehe in der Türkei eingetragen werden, hilft auch hier die internationale Heiratsurkunde vom Standesamt. Wird die normale Urkunde verlangt, übersetzen wir sie samt Apostille ins Türkische und lassen die Übersetzung notariell beglaubigen.'] },
    ],
    faqs: [
      { question: 'Ist das rote Familienbuch in Deutschland ausreichend?', answer: 'Das entscheidet die jeweilige Behörde. Viele Stellen möchten lieber Formül B, weil der Auszug aktuell und mehrsprachig ist.' },
      { question: 'Mein Nachname weicht im Pass ab. Was nun?', answer: 'Wir übernehmen beide Schreibweisen genau so, wie sie in den Dokumenten stehen. Ein Registerauszug, der die Namensänderung zeigt, hilft der Behörde bei der Zuordnung.' },
      { question: 'Was kostet die Übersetzung?', answer: 'Das hängt vom Umfang und von der notariellen Beglaubigung ab. Senden Sie uns einen Scan, dann erhalten Sie vorab ein Angebot.' },
    ],
  },
  {
    locale: 'de',
    slug: 'ehefaehigkeitszeugnis-tuerkei',
    eyebrow: 'HEIRATEN IN DER TÜRKEI',
    title: 'Ehefähigkeitszeugnis für die Türkei',
    description: 'Ehefähigkeitszeugnis für die Heirat in der Türkei: wo Sie es beantragen, welche Unterlagen üblich sind und wann eine türkische Übersetzung nötig ist.',
    intro: 'Für eine Trauung in der Türkei will das Standesamt wissen, ob Sie heiraten dürfen. Bei deutschen Staatsangehörigen geschieht das mit dem Ehefähigkeitszeugnis. Das Papier selbst ist einfach; die Zeitplanung ist es oft nicht.',
    image: '/yp-metropol/document.webp',
    highlights: ['Antrag beim deutschen Standesamt', 'Begrenzte Gültigkeit einplanen', 'Internationales, mehrsprachiges Formular', 'Dolmetscher für die Trauung'],
    keywords: ['ehefähigkeitszeugnis türkei', 'ehefähigkeitszeugnis türkei beantragen', 'ehefähigkeitszeugnis unterlagen türkei', 'internationales ehefähigkeitszeugnis türkei', 'ehefähigkeitszeugnis österreich türkei'],
    sections: [
      { title: 'Wo Sie es beantragen', paragraphs: ['Zuständig ist in Deutschland das Standesamt an Ihrem Wohnsitz. Wer nicht mehr in Deutschland lebt, wendet sich in der Regel an das Standesamt des letzten Wohnsitzes. In Österreich und der Schweiz gelten eigene Zuständigkeiten.', 'Das deutsche Zeugnis gilt sechs Monate. Beantragen Sie es deshalb erst, wenn der Termin in der Türkei absehbar ist.'] },
      { title: 'Unterlagen, die häufig verlangt werden', paragraphs: ['Die genaue Liste erhalten Sie vom Standesamt. Bei einer Vorehe kommen Nachweise dazu.'], bullets: ['Reisepass oder Personalausweis', 'Beglaubigter Ausdruck aus dem Geburtenregister', 'Meldebescheinigung mit Familienstand', 'Scheidungsurteil mit Rechtskraftvermerk oder Sterbeurkunde', 'Unterlagen des türkischen Partners, je nach Standesamt mit deutscher Übersetzung'] },
      { title: 'Braucht das Zeugnis eine Übersetzung?', paragraphs: ['Deutschland und die Türkei verwenden ein international abgestimmtes, mehrsprachiges Formular. Für dieses wird in der Regel weder Übersetzung noch Apostille verlangt. Hat Ihr Zeugnis eine andere Form, fragen Sie beim türkischen Standesamt (Evlendirme Dairesi) nach.', 'Andere Papiere, etwa ein Scheidungsurteil, werden dagegen meist ins Türkische übersetzt und notariell beglaubigt.'] },
      { title: 'Am Tag der Trauung', paragraphs: ['Spricht einer von Ihnen kein Türkisch, verlangt das Standesamt einen Dolmetscher. Wir stellen Dolmetscher für Trauungen in Istanbul. Nennen Sie uns Termin, Standesamt und Sprache.'] },
    ],
    faqs: [
      { question: 'Stellen Sie das Ehefähigkeitszeugnis aus?', answer: 'Nein, das darf nur die zuständige Behörde. Wir übersetzen die Begleitunterlagen und stellen den Dolmetscher.' },
      { question: 'Gilt unsere türkische Ehe danach in Deutschland?', answer: 'Lassen Sie sich nach der Trauung Formül B geben und klären Sie die Eintragung mit Ihrem deutschen Standesamt.' },
      { question: 'Können wir alles vorab online klären?', answer: 'Ja. Senden Sie uns Scans per WhatsApp oder E-Mail. Wir sagen Ihnen, was übersetzt werden muss, bevor Sie reisen.' },
    ],
  },
  {
    locale: 'ru',
    slug: 'apostil-dlya-turcii',
    eyebrow: 'АПОСТИЛЬ',
    title: 'Апостиль для Турции: нужен ли и где ставить',
    description: 'Апостиль для Турции: на какие документы нужен, где его ставят россиянам, украинцам и гражданам Казахстана, когда делать перевод и нотариальное заверение.',
    intro: 'Апостиль ставит только та страна, которая выдала документ. Поэтому российское свидетельство нельзя апостилировать в Стамбуле, а турецкую доверенность нельзя апостилировать в Москве. Разберём, что сделать до поездки, а что можно решить уже в Турции.',
    image,
    highlights: ['Сначала апостиль, затем перевод', 'Проверяем документ по фото', 'Переводим и сам апостиль', 'Нотариальное заверение в Стамбуле'],
    keywords: ['апостиль для турции', 'апостиль документов для турции', 'нужен ли апостиль для турции', 'апостиль в турции для россиян', 'апостиль в турции для украинцев'],
    sections: [
      { title: 'Какие документы обычно просят с апостилем', paragraphs: ['Требование зависит от ведомства, а не от самого документа. Уточните его там, куда вы подаёте бумаги.'], bullets: ['Свидетельства о рождении, браке и разводе', 'Справка о несудимости', 'Диплом и приложение', 'Доверенность, оформленная за рубежом', 'Решение суда'] },
      { title: 'Документ выдан в России, Украине или Казахстане', paragraphs: ['Все три страны и Турция участвуют в Гаагской конвенции об апостиле. Апостиль ставит уполномоченное ведомство страны выдачи: для актов ЗАГС, дипломов и нотариальных документов это разные органы.', 'Если вы уже в Турции, документ придётся отправить на родину или оформить апостиль через представителя. Для некоторых бумаг помогает консульство, поэтому сначала узнайте там.'] },
      { title: 'Документ выдан в Турции', paragraphs: ['Турецкие документы для использования за границей апостилируют в канцелярии губернатора или каймакама, судебные документы относятся к ведению судебных комиссий. Перед подачей уточните, какой орган принимает именно ваш документ.'] },
      { title: 'Правильный порядок', paragraphs: ['Перевод, сделанный до апостиля, часто приходится переделывать: штамп тоже должен быть переведён.'], bullets: ['Получить оригинал', 'Поставить апостиль в стране выдачи', 'Перевести документ вместе с апостилем на турецкий', 'Заверить перевод у турецкого нотариуса', 'Подать в ведомство'] },
      { title: 'Когда апостиль не нужен', paragraphs: ['Паспорт не апостилируют: для турецких процедур делают его нотариальный перевод. Кроме того, отдельные международные соглашения освобождают часть документов от легализации. Подтвердите это в ведомстве, которое принимает документ.'] },
    ],
    faqs: [
      { question: 'Вы ставите апостиль?', answer: 'Апостиль ставит государственный орган. Мы проверяем порядок действий, переводим документ и апостиль и организуем нотариальное заверение в Стамбуле.' },
      { question: 'Подойдёт ли перевод, сделанный в России?', answer: 'Иногда да, но турецкие ведомства часто просят перевод присяжного переводчика, заверенный турецким нотариусом. Спросите до подачи.' },
      { question: 'Можно ли прислать фото документа?', answer: 'Да. Пришлите все страницы вместе с апостилем в WhatsApp или по почте, мы назовём стоимость и срок до начала работы.' },
    ],
  },
  {
    locale: 'fr',
    slug: 'traduction-acte-de-naissance-turc',
    eyebrow: 'ACTE DE NAISSANCE',
    title: 'Traduction d’acte de naissance turc',
    description: 'Traduction d’acte de naissance turc ou français : formulaire plurilingue (Formül A), apostille, traducteur assermenté en France et démarches en Turquie.',
    intro: 'Mariage, nationalité, regroupement familial ou inscription en Turquie : l’acte de naissance revient dans presque tous les dossiers. Avant de le faire traduire, vérifiez s’il n’existe pas déjà en version plurilingue.',
    image,
    highlights: ['Formül A à vérifier en premier', 'Acte français pour une administration turque', 'Noms repris comme sur le passeport', 'Envoi des documents en ligne'],
    keywords: ['traduction acte de naissance turc', 'acte de naissance traduction turc', 'traduire acte de naissance en turc', 'formul a turquie', 'extrait plurilingue acte de naissance turquie'],
    sections: [
      { title: 'L’extrait plurilingue turc : Formül A', paragraphs: ['Les bureaux d’état civil turcs délivrent un extrait de naissance plurilingue appelé Formül A. La France, la Belgique, la Suisse et la Turquie participent à la convention internationale qui l’a créé. Il s’utilise en général sans traduction ni apostille dans ces pays.', 'Si l’administration demande une copie intégrale ou un extrait du registre familial, l’extrait plurilingue ne suffit pas toujours.'] },
      { title: 'Utiliser un document turc en France', paragraphs: ['Les administrations françaises demandent le plus souvent un traducteur assermenté auprès d’une cour d’appel en France. Une traduction notariée à Istanbul peut donc être refusée. Posez la question avant de commander ; nous vous le dirons aussi franchement.'] },
      { title: 'Utiliser un acte français en Turquie', paragraphs: ['Demandez d’abord à votre mairie un extrait plurilingue. Si l’administration turque veut la copie intégrale, nous la traduisons en turc et faisons certifier la traduction par un notaire à Istanbul. Vérifiez auprès d’elle si une apostille est exigée.'], bullets: ['Achat immobilier et succession', 'Mariage en Turquie', 'Titre de séjour familial', 'Inscription scolaire ou universitaire'] },
      { title: 'Les détails qui bloquent un dossier', paragraphs: ['Un prénom sans accent, un ı devenu i, une date inversée : ce sont de petites différences, mais elles suffisent à retarder une demande. Envoyez-nous la page d’identité du passeport avec l’acte.'] },
    ],
    faqs: [
      { question: 'Où obtenir le Formül A ?', answer: 'Auprès d’un bureau d’état civil (nüfus müdürlüğü) en Turquie ou d’un consulat de Turquie. Renseignez-vous sur la procédure qui vous concerne.' },
      { question: 'Faut-il traduire l’apostille ?', answer: 'Oui, si le document en porte une : elle est traduite avec l’acte.' },
      { question: 'Quel est le prix ?', answer: 'Il dépend de la langue, du nombre de pages et de la certification par notaire. Envoyez une photo de l’acte pour recevoir un devis avant le début du travail.' },
    ],
  },
];
