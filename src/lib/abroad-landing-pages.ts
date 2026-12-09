import type { LandingFaq, LandingPage, LandingSection } from '@/lib/landing-pages';

export const ABROAD_HUB_SLUG = 'yurt-disindan-noter-onayli-tercume';

type CountryConfig = {
  slug: string;
  country: string;
  /** Ayrılma hâli: Almanya’dan */
  from: string;
  /** Bulunma hâli: Almanya’da */
  in: string;
  languages: string;
  cities: string;
  localDocs: readonly string[];
  uses: readonly string[];
  note: string;
  abroadUse: string;
  areaServed: string;
};

const countries: readonly CountryConfig[] = [
  {
    slug: 'almanya-noter-onayli-tercume',
    country: 'Almanya',
    from: 'Almanya’dan',
    in: 'Almanya’da',
    languages: 'Almanca',
    cities: 'Berlin, Köln, Hamburg, Münih, Frankfurt, Stuttgart veya Düsseldorf',
    localDocs: ['Geburtsurkunde (doğum belgesi)', 'Eheurkunde / Heiratsurkunde (evlilik belgesi)', 'Scheidungsurteil (boşanma kararı)', 'Meldebescheinigung (adres belgesi)', 'Führerschein (sürücü belgesi)', 'Zeugnis ve diploma belgeleri'],
    uses: ['Türkiye’de tapu ve veraset işlemleri', 'Alman mahkemesinden alınan boşanma kararının Türkiye’de tanınması', 'Alman sürücü belgesinin Türkiye’de kullanımı', 'Diploma denklik başvuruları'],
    note: 'Almanya’da yaşayan Türk vatandaşlarının en sık getirdiği dosyalar Almanca nüfus ve aile belgeleri ile mahkeme kararlarıdır. Almanca belgelerde Umlaut’lu isimler (ä, ö, ü, ß) pasaport ve nüfus kaydındaki yazımla karşılaştırılarak çevrilir.',
    abroadUse: 'Almanya’daki kurumlar Türkçe belgeler için çoğu zaman Almanya’da yeminli (beeidigt) tercümanın çevirisini isteyebilir. Türkiye’de yapılan noter onaylı tercümeyi kabul edip etmeyeceklerini başvuru öncesinde ilgili kurumdan teyit etmenizi öneririz.',
    areaServed: 'DE',
  },
  {
    slug: 'hollanda-noter-onayli-tercume',
    country: 'Hollanda',
    from: 'Hollanda’dan',
    in: 'Hollanda’da',
    languages: 'Hollandaca',
    cities: 'Amsterdam, Rotterdam, Lahey (Den Haag), Utrecht veya Eindhoven',
    localDocs: ['Geboorteakte (doğum belgesi)', 'Huwelijksakte (evlilik belgesi)', 'Echtscheidingsvonnis (boşanma kararı)', 'Uittreksel BRP (nüfus/adres kaydı)', 'Rijbewijs (sürücü belgesi)', 'Diploma ve cijferlijst'],
    uses: ['Türkiye’de miras ve tapu işlemleri', 'Hollanda’da kıyılan nikâhın veya doğumun Türkiye’deki kayıtlara yansıtılması', 'Boşanma kararının Türkiye’de tanınması', 'Okul ve diploma denklik işlemleri'],
    note: 'Hollandaca resmî belgelerde belge numarası, düzenleyen belediye (gemeente) ve tarih biçimleri Türkçe tercümede kaynakla birebir korunur. İsimlerin Türk nüfus kaydındaki yazımı varsa bunu dosyayla birlikte iletmeniz süreci hızlandırır.',
    abroadUse: 'Türk belgelerini Hollanda’da kullanacaksanız kurum, Türkiye’de yapılan noter onaylı tercümeye ek olarak apostil veya Hollanda’da yeminli tercüman (beëdigd vertaler) çevirisi isteyebilir. Kabul şartını başvuru yapacağınız kurumdan teyit edin.',
    areaServed: 'NL',
  },
  {
    slug: 'belcika-noter-onayli-tercume',
    country: 'Belçika',
    from: 'Belçika’dan',
    in: 'Belçika’da',
    languages: 'Hollandaca ve Fransızca',
    cities: 'Brüksel, Anvers, Gent, Liège veya Genk',
    localDocs: ['Geboorteakte / acte de naissance (doğum belgesi)', 'Huwelijksakte / acte de mariage (evlilik belgesi)', 'Echtscheidingsvonnis / jugement de divorce', 'Uittreksel uit het strafregister / extrait de casier judiciaire', 'Rijbewijs / permis de conduire', 'Diploma ve not dökümü'],
    uses: ['Türkiye’de veraset ve tapu işlemleri', 'Belçika’da gerçekleşen evlilik ve doğumların Türkiye’deki kayıtlara işlenmesi', 'Mahkeme kararlarının Türkiye’de tanınması', 'Eğitim belgelerinin denkliği'],
    note: 'Belçika’dan gelen belgeler bölgeye göre Hollandaca veya Fransızca düzenlenir; bazı belgeler iki dillidir. Dosya, belgenin asıl dilindeki tercümana yönlendirilir ve iki dilli belgelerde hangi bölümün esas alınacağı önceden netleştirilir.',
    abroadUse: 'Belçika’daki kurumlar Türkçe belgeler için apostil ve Belçika’da yeminli tercüman çevirisi isteyebilir. Türkiye’de yapılan noter onaylı tercümenin kabul edilip edilmeyeceğini başvuru yapacağınız kurumdan teyit edin.',
    areaServed: 'BE',
  },
  {
    slug: 'fransa-noter-onayli-tercume',
    country: 'Fransa',
    from: 'Fransa’dan',
    in: 'Fransa’da',
    languages: 'Fransızca',
    cities: 'Paris, Lyon, Strazburg, Marsilya veya Mulhouse',
    localDocs: ['Acte de naissance (doğum belgesi)', 'Acte de mariage (evlilik belgesi)', 'Livret de famille (aile cüzdanı)', 'Jugement de divorce (boşanma kararı)', 'Extrait de casier judiciaire (sabıka kaydı)', 'Permis de conduire ve diploma belgeleri'],
    uses: ['Türkiye’de miras, tapu ve banka işlemleri', 'Fransa’daki nüfus olaylarının Türkiye’deki kayıtlara yansıtılması', 'Boşanma kararının Türkiye’de tanınması', 'Diploma ve transkript denkliği'],
    note: 'Fransızca nüfus belgelerinde kenar şerhleri (mentions marginales) belgenin hukuki anlamını değiştirebilir. Bu şerhler atlanmadan çevrilir; tam suret (copie intégrale) ve özet (extrait) belgeler arasındaki fark tercümede açıkça korunur.',
    abroadUse: 'Fransa’daki kurumlar Türkçe belgeler için apostil ve Fransa’da yeminli tercüman (traducteur assermenté) çevirisi isteyebilir. Türkiye’de yapılan noter onaylı tercümenin kabul şartını ilgili kurumdan teyit edin.',
    areaServed: 'FR',
  },
  {
    slug: 'avusturya-noter-onayli-tercume',
    country: 'Avusturya',
    from: 'Avusturya’dan',
    in: 'Avusturya’da',
    languages: 'Almanca',
    cities: 'Viyana, Linz, Salzburg, Graz veya Innsbruck',
    localDocs: ['Geburtsurkunde (doğum belgesi)', 'Heiratsurkunde (evlilik belgesi)', 'Scheidungsurteil / Scheidungsbeschluss', 'Meldezettel (adres kaydı)', 'Strafregisterbescheinigung (sabıka kaydı)', 'Führerschein ve Zeugnis belgeleri'],
    uses: ['Türkiye’de tapu ve veraset işlemleri', 'Avusturya’daki evlilik ve doğumların Türkiye’deki kayıtlara işlenmesi', 'Boşanma kararlarının Türkiye’de tanınması', 'Sürücü belgesi ve eğitim belgesi işlemleri'],
    note: 'Avusturya belgelerinde kullanılan resmî Almanca terimler Almanya’dakilerden farklı olabilir (ör. Meldezettel). Tercüman, belgenin Avusturya kaynaklı olduğunu dikkate alarak terimleri Türk kurumlarının anlayacağı karşılıklarla çevirir.',
    abroadUse: 'Avusturya’daki kurumlar Türkçe belgeler için apostil ve Avusturya’da yeminli tercüman (allgemein beeideter und gerichtlich zertifizierter Dolmetscher) çevirisi isteyebilir. Kabul şartını ilgili kurumdan teyit edin.',
    areaServed: 'AT',
  },
  {
    slug: 'isvicre-noter-onayli-tercume',
    country: 'İsviçre',
    from: 'İsviçre’den',
    in: 'İsviçre’de',
    languages: 'Almanca, Fransızca ve İtalyanca',
    cities: 'Zürih, Basel, Bern, Cenevre veya Lozan',
    localDocs: ['Geburtsschein / acte de naissance (doğum belgesi)', 'Eheschein / acte de mariage (evlilik belgesi)', 'Scheidungsurteil / jugement de divorce', 'Wohnsitzbestätigung / attestation de domicile', 'Strafregisterauszug / extrait du casier judiciaire', 'Führerausweis / permis de conduire'],
    uses: ['Türkiye’de miras ve tapu işlemleri', 'İsviçre’deki nüfus olaylarının Türkiye’deki kayıtlara yansıtılması', 'Boşanma kararlarının Türkiye’de tanınması', 'Diploma ve meslek belgelerinin denkliği'],
    note: 'İsviçre belgeleri kantona göre Almanca, Fransızca veya İtalyanca düzenlenir. Dosya belgenin diline göre uygun tercümana yönlendirilir; çok dilli belgelerde hangi dilin esas alınacağı önceden netleştirilir.',
    abroadUse: 'İsviçre’deki kurumlar Türkçe belgeler için apostil ve İsviçre’de tanınan bir tercümanın çevirisini isteyebilir. Türkiye’de yapılan noter onaylı tercümenin kabul edilip edilmeyeceğini ilgili kurumdan teyit edin.',
    areaServed: 'CH',
  },
  {
    slug: 'ingiltere-noter-onayli-tercume',
    country: 'İngiltere',
    from: 'İngiltere’den',
    in: 'İngiltere’de',
    languages: 'İngilizce',
    cities: 'Londra, Manchester, Birmingham, Edinburgh veya Glasgow',
    localDocs: ['Birth certificate (doğum belgesi)', 'Marriage certificate (evlilik belgesi)', 'Decree absolute / final order (boşanma kararı)', 'DBS / ACRO police certificate (sabıka kaydı)', 'Driving licence (sürücü belgesi)', 'Degree certificate ve transcript'],
    uses: ['Türkiye’de tapu, veraset ve banka işlemleri', 'Birleşik Krallık’taki evlilik ve doğumların Türkiye’deki kayıtlara işlenmesi', 'Boşanma kararının Türkiye’de tanınması', 'Diploma denklik ve iş başvuruları'],
    note: 'İngiltere’de düzenlenen belgelerin bir kısmı kısa (short) ve tam (full) sürüm olarak verilir. Türk kurumları genellikle anne-baba bilgilerini içeren tam sürümü ister; çeviriye başlamadan önce elinizdeki belgenin hangisi olduğunu kontrol ederiz.',
    abroadUse: 'Birleşik Krallık’taki kurumlar Türkçe belgeler için çoğunlukla İngilizce tercümeyi ve tercümanın doğruluk beyanını ister; bazı başvurularda apostil de istenebilir. Türkiye’de yapılan noter onaylı tercümenin kabul şartını ilgili kurumdan teyit edin.',
    areaServed: 'GB',
  },
  {
    slug: 'abd-noter-onayli-tercume',
    country: 'ABD',
    from: 'ABD’den',
    in: 'ABD’de',
    languages: 'İngilizce',
    cities: 'New York, New Jersey, Chicago, Los Angeles, Houston veya Washington',
    localDocs: ['Birth certificate (doğum belgesi)', 'Marriage certificate (evlilik belgesi)', 'Divorce decree (boşanma kararı)', 'FBI background check (sabıka kaydı)', 'Driver’s license (sürücü belgesi)', 'Diploma ve transcript'],
    uses: ['Türkiye’de tapu, miras ve banka işlemleri', 'ABD’deki evlilik ve doğumların Türkiye’deki kayıtlara işlenmesi', 'Amerikan mahkemesi boşanma kararının Türkiye’de tanınması', 'Diploma denklik başvuruları'],
    note: 'ABD’de nüfus belgeleri eyalet veya ilçe (county) düzeyinde düzenlenir; apostil de belgeyi düzenleyen eyaletin yetkili makamından alınır. Federal belgeler (ör. FBI kaydı) için süreç farklıdır. Belgenizi bize iletmeden önce apostilin doğru makamdan alındığını kontrol etmeniz zaman kazandırır.',
    abroadUse: 'ABD’deki kurumlar Türkçe belgeler için genellikle İngilizce tercümeyi ve tercümanın doğruluk beyanını (certified translation) ister; noter onayı veya apostil şartı kuruma göre değişir. Kabul şartını ilgili kurumdan teyit edin.',
    areaServed: 'US',
  },
  {
    slug: 'kanada-noter-onayli-tercume',
    country: 'Kanada',
    from: 'Kanada’dan',
    in: 'Kanada’da',
    languages: 'İngilizce ve Fransızca',
    cities: 'Toronto, Montreal, Vancouver, Ottawa veya Calgary',
    localDocs: ['Birth certificate / certificat de naissance', 'Marriage certificate / certificat de mariage', 'Divorce certificate / certificat de divorce', 'Police certificate (sabıka kaydı)', 'Driver’s licence / permis de conduire', 'Diploma ve transcript'],
    uses: ['Türkiye’de miras, tapu ve banka işlemleri', 'Kanada’daki nüfus olaylarının Türkiye’deki kayıtlara işlenmesi', 'Boşanma kararlarının Türkiye’de tanınması', 'Eğitim belgelerinin denkliği'],
    note: 'Kanada belgeleri eyalete göre İngilizce veya Fransızca (özellikle Québec) düzenlenir. Kanada Lahey Apostil Sözleşmesi’ne 2024’te katıldığı için eski belgelerde konsolosluk tasdiki, yenilerinde apostil görülebilir; belgenizdeki tasdik türünü birlikte kontrol ederiz.',
    abroadUse: 'Kanada’daki kurumlar Türkçe belgeler için İngilizce veya Fransızca tercümeyi ve tercümanın beyanını isteyebilir; bazı başvurularda Kanada’da yetkili tercüman şartı vardır. Kabul şartını ilgili kurumdan teyit edin.',
    areaServed: 'CA',
  },
  {
    slug: 'avustralya-noter-onayli-tercume',
    country: 'Avustralya',
    from: 'Avustralya’dan',
    in: 'Avustralya’da',
    languages: 'İngilizce',
    cities: 'Sidney, Melbourne, Brisbane, Perth veya Adelaide',
    localDocs: ['Birth certificate (doğum belgesi)', 'Marriage certificate (evlilik belgesi)', 'Divorce order (boşanma kararı)', 'National police check (sabıka kaydı)', 'Driver licence (sürücü belgesi)', 'Degree ve academic transcript'],
    uses: ['Türkiye’de tapu, veraset ve banka işlemleri', 'Avustralya’daki evlilik ve doğumların Türkiye’deki kayıtlara işlenmesi', 'Boşanma kararının Türkiye’de tanınması', 'Diploma denklik işlemleri'],
    note: 'Avustralya’da nüfus belgeleri eyalet kayıt dairelerince düzenlenir. Saat farkı büyük olduğu için dosyanızı WhatsApp veya e-posta ile yazılı iletmeniz, sorularımızı da yazılı yanıtlamanız süreci en hızlı şekilde ilerletir.',
    abroadUse: 'Avustralya’daki kurumlar Türkçe belgeler için çoğunlukla Avustralya’da akredite (NAATI) tercüman çevirisi ister. Türkiye’de yapılan noter onaylı tercümenin kabul edilip edilmeyeceğini başvuru öncesinde ilgili kurumdan teyit edin.',
    areaServed: 'AU',
  },
];

const hubLink = { label: 'Yurt dışından noter onaylı tercüme rehberi', href: '/' + ABROAD_HUB_SLUG };

const countryLinks = countries.map((c) => ({ label: '' + c.from + ' noter onaylı tercüme', href: '/' + c.slug }));

const commonRelated = [
  { label: 'Noter onaylı tercüme', href: '/noter-onayli-tercume' },
  { label: 'Apostil onayı', href: '/apostil-onayi' },
  { label: 'Yeminli tercüme', href: '/yeminli-tercume' },
  { label: 'Online tercüman (toplantı)', href: '/online-tercuman' },
];

function countryFaqs(c: CountryConfig): readonly LandingFaq[] {
  return [
    {
      question: '' + c.from + ' belgemi nasıl gönderebilirim?',
      answer: 'Belgenin okunaklı taramasını veya fotoğrafını WhatsApp ya da e-posta ile gönderin. Hedef dili, belgeyi hangi kuruma sunacağınızı ve ne zamana ihtiyacınız olduğunu yazmanız yeterlidir; inceleme sonrası süre ve fiyat bilgisi paylaşılır.',
    },
    {
      question: '' + c.in + ' düzenlenen belge Türkiye’de kullanılacaksa apostil gerekir mi?',
      answer: 'Türkiye ve ' + c.country + ' Lahey Apostil Sözleşmesi’ne taraftır. Türkiye’de resmî bir kuruma sunulacak ' + c.country + ' kaynaklı belgeler için genellikle belgenin düzenlendiği ülkede apostil şerhi alınması istenir. Tercümeye başlamadan önce belgenizde apostil olup olmadığını birlikte kontrol ederiz; kesin şartı belgeyi kabul edecek kurumdan teyit edin.',
    },
    {
      question: 'Türkiye’ye gelmem gerekiyor mu?',
      answer: 'Çoğu tercüme ve noter onayı işleminde gelmeniz gerekmez. Belgenin aslının gerektiği durumlar (ör. Türk belgesinin aslına apostil alınması) dosya incelendiğinde size bildirilir; bu durumda Türkiye’deki bir yakınınız aracılığıyla da ilerlenebilir.',
    },
    {
      question: 'Türkiye’de yapılan noter onaylı tercüme ' + c.in + ' geçerli mi?',
      answer: c.abroadUse,
    },
    {
      question: 'Tercümeyi nasıl teslim alırım?',
      answer: 'Taranmış nüsha e-posta ile paylaşılabilir. Islak imzalı ve mühürlü basılı nüshanın Türkiye’deki bir yakınınıza teslimi veya gönderimi teklif aşamasında birlikte planlanır.',
    },
  ];
}

function createCountryPage(c: CountryConfig): LandingPage {
  const sections: LandingSection[] = [
    {
      title: '' + c.from + ' noter onaylı tercüme nasıl işler?',
      paragraphs: [
        '' + c.cities + ' gibi şehirlerde yaşıyor ve Türkiye’de kullanılacak bir belge için noter onaylı Türkçe tercümeye ihtiyaç duyuyorsanız, süreci Türkiye’ye gelmeden başlatabilirsiniz.',
        'Belgenizin taramasını gönderdiğinizde dil, belge türü ve kullanım amacı incelenir; yeminli tercüman çeviriyi hazırlar, ardından Türkiye’deki noterde onay süreci yürütülür.',
      ],
      bullets: ['Belgeyi WhatsApp veya e-posta ile gönderin', 'Kurum ve kullanım amacını belirtin', 'Süre ve fiyat teklifini onaylayın', 'Yeminli tercüme ve noter onayı', 'Dijital ve basılı teslim planı'],
    },
    {
      title: '' + c.in + ' düzenlenen ve sık çevrilen belgeler',
      paragraphs: [c.note],
      bullets: c.localDocs,
    },
    {
      title: 'Bu tercümeler Türkiye’de hangi işlemlerde istenir?',
      paragraphs: ['' + c.country + ' kaynaklı belgeler Türkiye’de bir kuruma sunulacaksa çoğu zaman yeminli tercüman tarafından Türkçeye çevrilmesi ve noter onayı istenir. ' + c.languages + '-Türkçe tercümeler belgenin alanına uygun tercümanla hazırlanır.'],
      bullets: c.uses,
    },
    {
      title: 'Doğru sıra: apostil, tercüme, noter',
      paragraphs: [
        '' + c.country + ' kaynaklı bir belge Türkiye’de kullanılacaksa genellikle önce belgenin düzenlendiği ülkede apostil şerhi alınır, ardından belge ve apostil şerhi birlikte Türkçeye çevrilip Türkiye’de noter onayına sunulur.',
        'Türk belgelerinizi yurt dışında kullanacaksanız sıra farklıdır: belgenin aslına Türkiye’de apostil alınması, tercümenin noter onayı ve gerekirse tercümeye de apostil eklenmesi gerekebilir. Hangi adımın gerektiğini belgeyi kabul edecek kurum belirler.',
      ],
    },
    {
      title: 'Türk belgelerini ' + c.in + ' kullanmak',
      paragraphs: [c.abroadUse, 'Nüfus kayıt örneği, diploma, sabıka kaydı ve vekâletname gibi Türk belgelerinin noter onaylı tercümesi ve apostil süreci için de dosyanızı aynı şekilde online iletebilirsiniz.'],
    },
  ];

  return {
    slug: c.slug,
    kind: 'service',
    eyebrow: 'YURT DIŞINDAN TERCÜME',
    title: '' + c.from + ' Noter Onaylı Tercüme',
    description: '' + c.in + ' yaşayanlar için ' + c.languages + '-Türkçe yeminli ve noter onaylı tercüme. Belgenizi online gönderin, süreci Türkiye’ye gelmeden tamamlayın.',
    intro: 'YP Metropol Tercüme, ' + c.in + ' yaşayan Türk vatandaşları ve Türkiye’de işlem yapacak herkes için ' + c.languages + ' belgelerin Türkçeye yeminli tercümesini ve noter onayını Mecidiyeköy’deki ofisinden online belge akışıyla yürütür.',
    image: '/yp-metropol/home/hero-office-v2.webp',
    imageAlt: '' + c.from + ' gönderilen belgeler için noter onaylı Türkçe tercüme',
    highlights: ['Türkiye’ye gelmeden online belge gönderimi', '' + c.languages + '-Türkçe yeminli tercüman', 'Apostil ve noter sırası için ön kontrol', 'WhatsApp üzerinden yazılı iletişim'],
    keywords: [
      '' + c.country.toLocaleLowerCase('tr') + ' noter onaylı tercüme',
      '' + c.from.toLocaleLowerCase('tr') + ' noter onaylı tercüme',
      '' + c.country.toLocaleLowerCase('tr') + ' türkçe tercüme',
      'yurt dışından noter onaylı tercüme',
      'online noter onaylı tercüme',
    ],
    sections,
    faqs: countryFaqs(c),
    areaServed: c.areaServed,
    related: [hubLink, ...countryLinks.filter((l) => l.href !== '/' + c.slug).slice(0, 5), ...commonRelated],
  };
}

const hubPage: LandingPage = {
  slug: ABROAD_HUB_SLUG,
  kind: 'service',
  eyebrow: 'YURT DIŞINDAN TERCÜME',
  title: 'Yurt Dışından Noter Onaylı Tercüme',
  description: 'Yurt dışında yaşayanlar için online noter onaylı Türkçe tercüme. Belgenizi WhatsApp veya e-posta ile gönderin, Türkiye’ye gelmeden tamamlayın.',
  intro: 'Yurt dışında yaşıyor ve Türkiye’de kullanılacak bir belge için noter onaylı tercümeye ihtiyaç duyuyorsanız, YP Metropol Tercüme süreci Mecidiyeköy’deki ofisinden online belge akışıyla yürütür. Belgenizi gönderirsiniz; yeminli tercüme, noter onayı ve gerekiyorsa apostil sırası sizin için planlanır.',
  image: '/yp-metropol/home/hero-office-v2.webp',
  imageAlt: 'Yurt dışından gönderilen belgeler için noter onaylı Türkçe tercüme',
  highlights: ['Türkiye’ye gelmeden online süreç', '20’den fazla dilde yeminli tercüman', 'Apostil ve noter sırası için ön kontrol', 'Dijital ve basılı teslim seçenekleri'],
  keywords: ['yurt dışından noter onaylı tercüme', 'online noter onaylı tercüme', 'yurt dışında yaşayanlar için tercüme', 'yurt dışı belge tercümesi', 'apostilli belge tercümesi', 'yabancı belge türkçe tercüme'],
  sections: [
    {
      title: 'Yurt dışından noter onaylı tercüme nasıl yapılır?',
      paragraphs: [
        'Belgenizin okunaklı taramasını veya fotoğrafını WhatsApp ya da e-posta ile gönderin. Belgenin dili, türü ve hangi kuruma sunulacağı incelenir; süre ve fiyat teklifi paylaşılır.',
        'Onayınızın ardından yeminli tercüman çeviriyi hazırlar, tercüme Türkiye’de notere onaylatılır. Dijital nüsha e-posta ile paylaşılabilir; basılı nüshanın teslimi birlikte planlanır.',
      ],
      bullets: ['Belgeyi online gönderin', 'Kurum ve kullanım amacını belirtin', 'Teklifi onaylayın', 'Yeminli tercüme ve noter onayı', 'Teslim'],
    },
    {
      title: 'Yurt dışında düzenlenen belgeyi Türkiye’de kullanmak',
      paragraphs: [
        'Yabancı ülkede düzenlenen doğum, evlilik, boşanma, sabıka veya eğitim belgesi Türkiye’de resmî bir kuruma sunulacaksa genellikle önce belgenin düzenlendiği ülkede apostil şerhi alınır.',
        'Ardından belge ve apostil şerhi birlikte Türkçeye çevrilir ve Türkiye’de noter onayına sunulur. Apostil Sözleşmesi’ne taraf olmayan ülkelerde konsolosluk tasdiki gerekebilir.',
      ],
    },
    {
      title: 'Türk belgelerini yurt dışında kullanmak',
      paragraphs: [
        'Nüfus kayıt örneği, diploma, sabıka kaydı veya vekâletname gibi Türk belgeleri yurt dışında kullanılacaksa belgenin aslına Türkiye’de apostil alınması, tercümenin noter onayı ve gerekirse tercümeye de apostil eklenmesi gerekebilir.',
        'Bazı ülkelerde kurumlar yalnızca kendi ülkelerindeki yeminli tercümanın çevirisini kabul eder. Başvuru öncesinde kabul şartını ilgili kurumdan teyit etmenizi öneririz.',
      ],
    },
    {
      title: 'En sık çevrilen belgeler',
      paragraphs: ['Yurt dışında yaşayanların Türkiye’deki işlemleri için en çok tercüme ettirdiği belgeler aşağıdadır. Listede olmayan belgeler için de dosyanızı gönderebilirsiniz.'],
      bullets: ['Doğum ve evlilik belgeleri', 'Boşanma kararları', 'Sabıka kaydı / polis belgesi', 'Diploma ve not dökümü', 'Sürücü belgesi', 'Yabancı noterde düzenlenen vekâletname', 'Veraset ve miras belgeleri'],
    },
    {
      title: 'Hangi işlemlerde gerekir?',
      paragraphs: ['Yurt dışında düzenlenen belgelerin noter onaylı Türkçe tercümesi Türkiye’de genellikle aşağıdaki işlemlerde istenir. Kesin şartı işlem yapacağınız kurumdan teyit edin.'],
      bullets: ['Tapu satış ve devir işlemleri', 'Miras ve veraset işlemleri', 'Yurt dışındaki evlilik, doğum ve boşanmaların Türkiye’deki kayıtlara işlenmesi', 'Yabancı mahkeme kararlarının tanınması ve tenfizi', 'Diploma denklik başvuruları', 'Banka ve noter işlemleri'],
    },
    {
      title: 'Online toplantılarda tercüman desteği',
      paragraphs: [
        'Belge tercümesinin yanında, yurt dışından katıldığınız online görüşme ve toplantılara da tercüman desteği sağlanır. Türkiye’deki bir avukat, şirket, emlak danışmanı veya aile üyesiyle yapacağınız görüşmede tercüman toplantıya çevrim içi olarak katılır.',
        'Görüşmenin konusu, dili, süresi ve kullanılacak platform önceden paylaşıldığında uygun tercüman planlanır.',
      ],
      bullets: ['Zoom, Microsoft Teams, Google Meet gibi platformlar', 'İş görüşmesi ve şirket toplantıları', 'Avukat ve danışman görüşmeleri', 'Aile ve miras konularında görüşmeler'],
    },
    {
      title: 'Vekâletname ile işlem yapacaklar için',
      paragraphs: [
        'Türkiye’deki işlemleriniz için Türk konsolosluğunda Türkçe düzenlenen vekâletnameler genellikle tercüme gerektirmez.',
        'Yabancı bir noterde yabancı dilde düzenlenen vekâletname ise apostil şerhi alındıktan sonra Türkçeye çevrilip Türkiye’de noter onayına sunulur. Vekâletnamede adınızın ve kimlik bilgilerinizin Türk kayıtlarıyla aynı yazıldığını kontrol etmenizi öneririz.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Yurt dışından noter onaylı tercüme yaptırmak için Türkiye’ye gelmem gerekir mi?',
      answer: 'Çoğu işlemde gerekmez. Belgenizi online gönderirsiniz; tercüme ve noter onayı Türkiye’de yürütülür. Belgenin aslının gerektiği durumlar dosya incelendiğinde bildirilir.',
    },
    {
      question: 'Hangi ülkelerden belge kabul ediyorsunuz?',
      answer: 'Belgenin düzenlendiği ülkeden bağımsız olarak dosyanızı inceleyebiliriz. Almanya, Hollanda, Belçika, Fransa, Avusturya, İsviçre, İngiltere, ABD, Kanada ve Avustralya’dan gelen belgeler en sık çalıştığımız dosyalar arasındadır.',
    },
    {
      question: 'Apostil şerhi de tercüme edilmeli mi?',
      answer: 'Evet. Türkiye’de kullanılacak apostilli bir belgede apostil şerhi de belgenin parçası olarak Türkçeye çevrilir.',
    },
    {
      question: 'Ne kadar sürer ve ücreti nedir?',
      answer: 'Süre ve ücret; belgenin dili, uzunluğu, sayfa sayısı, noter onayı ve teslim şekline göre belirlenir. Belgeyi gönderdiğinizde net bilgi paylaşılır.',
    },
    {
      question: 'Saat farkı sorun olur mu?',
      answer: 'Süreç WhatsApp ve e-posta üzerinden yazılı ilerlediği için saat farkı genellikle sorun olmaz; sorularınızı uygun olduğunuz saatte yazabilirsiniz.',
    },
  ],
  areaServed: 'worldwide',
  related: [...countryLinks, ...commonRelated, { label: 'Yabancı evlilik işlemleri', href: '/yabanci-evlilik' }],
};

const onlineInterpreterPage: LandingPage = {
  slug: 'online-tercuman',
  kind: 'service',
  eyebrow: 'SÖZLÜ TERCÜME',
  title: 'Online Tercüman',
  description: 'Zoom, Microsoft Teams ve Google Meet toplantılarına online tercüman desteği. Yurt dışından veya farklı şehirlerden katılımcılarla görüşmeleriniz için.',
  intro: 'YP Metropol Tercüme, online toplantı ve görüşmelerinize tercümanın çevrim içi katılımıyla sözlü tercüme desteği sağlar. Katılımcılar farklı ülkelerde olsa bile görüşme, konusuna ve diline hâkim bir tercümanla aynı oturumda yürütülür.',
  image: '/yp-metropol/home/interpreting-meeting-v2.webp',
  imageAlt: 'Online toplantıya katılan profesyonel tercüman',
  highlights: ['Toplantıya çevrim içi katılan tercüman', '20’den fazla dilde sözlü tercüme', 'Konuya göre uzman tercüman eşleştirmesi', 'Yurt dışından katılımcılar için uygun'],
  keywords: ['online tercüman', 'online toplantı tercümanı', 'zoom tercüman', 'online sözlü tercüme', 'uzaktan tercüman', 'online simultane tercüme'],
  sections: [
    {
      title: 'Online tercüman nasıl çalışır?',
      paragraphs: [
        'Toplantı tarihi, saati, dili, konusu ve kullanılacak platform paylaşıldıktan sonra uygun tercüman planlanır. Tercüman toplantı bağlantısıyla oturuma katılır ve konuşmaları karşılıklı olarak aktarır.',
        'Sunum, gündem veya teknik terim listesi gibi hazırlık dokümanlarının önceden iletilmesi, tercümanın konuya hazırlanmasını ve görüşmenin akıcı ilerlemesini sağlar.',
      ],
      bullets: ['Tarih, saat, dil ve konu bilgisini iletin', 'Platform ve toplantı bağlantısını paylaşın', 'Varsa hazırlık dokümanlarını gönderin', 'Tercüman toplantıya çevrim içi katılır'],
    },
    {
      title: 'Hangi toplantılarda tercüman katılabilir?',
      paragraphs: ['Online tercüman desteği, farklı dilleri konuşan tarafların bir araya geldiği bireysel ve kurumsal görüşmelerde kullanılır.'],
      bullets: ['Şirket toplantıları ve iş görüşmeleri', 'Yurt dışındaki iş ortakları ve tedarikçilerle görüşmeler', 'Avukat, danışman ve emlak görüşmeleri', 'Eğitim, seminer ve webinarlar', 'Mülakat ve işe alım görüşmeleri', 'Aile ve miras konularında görüşmeler'],
    },
    {
      title: 'Ardıl ve simultane seçenekleri',
      paragraphs: [
        'Az katılımlı görüşmelerde genellikle ardıl tercüme tercih edilir: konuşmacı kısa bölümler hâlinde konuşur, tercüman bu bölümleri aktarır.',
        'Çok katılımlı toplantı ve etkinliklerde simultane tercüme ihtiyacı, kullanılan platformun dil kanalı desteği ve etkinlik yapısına göre birlikte değerlendirilir.',
      ],
    },
    {
      title: 'Kullanılan platformlar',
      paragraphs: ['Zoom, Microsoft Teams, Google Meet gibi yaygın toplantı platformlarında tercüman desteği planlanabilir. Farklı bir platform kullanıyorsanız teklif aşamasında belirtmeniz yeterlidir.'],
    },
    {
      title: 'Gizlilik ve hazırlık',
      paragraphs: ['Toplantı içeriği ve paylaşılan dokümanlar yalnızca görevlendirilen tercümanla paylaşılır. Hassas görüşmelerde gizlilik beklentilerinizi önceden bildirmeniz önerilir.'],
    },
  ],
  faqs: [
    { question: 'Tercüman toplantıya nasıl katılır?', answer: 'Toplantı bağlantısını paylaştığınızda tercüman belirlenen saatte oturuma çevrim içi olarak katılır.' },
    { question: 'Hangi dillerde online tercüman sağlanıyor?', answer: 'İngilizce, Almanca, Arapça, Rusça, Fransızca başta olmak üzere 20’den fazla dilde tercüman desteği planlanabilir. Dil çifti ve tarih belirtildiğinde uygunluk kontrol edilir.' },
    { question: 'Yurt dışındayım, görüşmeye tercüman ekleyebilir miyim?', answer: 'Evet. Katılımcıların hangi ülkede olduğundan bağımsız olarak tercüman online toplantıya katılabilir; saat dilimini teklif aşamasında belirtmeniz yeterlidir.' },
    { question: 'Ücret nasıl belirlenir?', answer: 'Ücret; dil çifti, toplantı süresi, konunun uzmanlık düzeyi ve ardıl ya da simultane ihtiyacına göre belirlenir. Bilgileri ilettiğinizde net teklif hazırlanır.' },
    { question: 'Ne kadar önceden haber vermeliyim?', answer: 'Mümkün olduğunca erken bildirmeniz uygun tercümanın planlanmasını kolaylaştırır. Kısa süreli talepler için de uygunluk kontrol edilir.' },
  ],
  areaServed: 'worldwide',
  related: [
    hubLink,
    { label: 'Sözlü tercüme', href: '/sozlu-tercume' },
    { label: 'Ardıl tercüme', href: '/ardil-tercume' },
    { label: 'Simultane tercüme', href: '/simultane-tercume' },
    { label: 'Kurumsal tercüme', href: '/kurumsal-tercume' },
    { label: 'Almanya’dan noter onaylı tercüme', href: '/almanya-noter-onayli-tercume' },
  ],
};

export const abroadLandingPages: readonly LandingPage[] = [hubPage, onlineInterpreterPage, ...countries.map(createCountryPage)];

export const abroadSeoTitles: Record<string, string> = {
  [ABROAD_HUB_SLUG]: 'Yurt Dışından Noter Onaylı Tercüme – Online, Türkiye’ye Gelmeden',
  'online-tercuman': 'Online Tercüman – Zoom, Teams ve Online Toplantılara Tercüman',
  ...Object.fromEntries(countries.map((c) => [c.slug, '' + c.from + ' Noter Onaylı Türkçe Tercüme – Online'])),
};
