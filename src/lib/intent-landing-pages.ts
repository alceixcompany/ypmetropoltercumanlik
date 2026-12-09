import type { LandingPage } from '@/lib/landing-pages';

const abroadHub = { label: 'Yurt dışından noter onaylı tercüme', href: '/yurt-disindan-noter-onayli-tercume' };
const onlineInterpreter = { label: 'Online tercüman', href: '/online-tercuman' };
const notary = { label: 'Noter onaylı tercüme', href: '/noter-onayli-tercume' };
const apostille = { label: 'Apostil onayı', href: '/apostil-onayi' };
const passport = { label: 'Pasaport tercümesi', href: '/pasaport-tercumesi' };

export const intentLandingPages: readonly LandingPage[] = [
  {
    slug: 'tapu-tercumani',
    kind: 'service',
    eyebrow: 'TAPU İŞLEMLERİ',
    title: 'Tapu Tercümanı',
    description: 'Yabancıların tapu işlemleri için yeminli tercüman: tapu randevusunda tercüman, pasaport ve vekâletname tercümesi. Emlak danışmanlarına kurumsal destek.',
    intro: 'Türkçe bilmeyen yabancı uyruklu alıcı veya satıcıların tapu işlemlerinde, tapu müdürlükleri genellikle yeminli bir tercümanın hazır bulunmasını ister. YP Metropol Tercüme, İstanbul’daki tapu randevularınız için tercüman sağlar ve işlem öncesi gereken belge tercümelerini hazırlar.',
    image: '/yp-metropol/home/interpreting-meeting-v2.webp',
    imageAlt: 'Tapu işleminde yabancı alıcıya yeminli tercüman desteği',
    highlights: ['Tapu randevusunda yeminli tercüman', 'Pasaport ve vekâletname tercümesi', 'İngilizce, Arapça, Rusça, Almanca ve diğer diller', 'Emlak danışmanları ve avukatlarla koordinasyon'],
    keywords: ['tapu tercümanı', 'tapu yeminli tercüman', 'yabancı tapu işlemleri tercüman', 'tapu tercüman istanbul', 'yabancıya konut satışı tercüman'],
    sections: [
      {
        title: 'Tapuda tercüman ne zaman gerekir?',
        paragraphs: [
          'Alıcı ya da satıcı Türkçe bilmiyorsa, tapu müdürlüğü işlem sırasında beyanların doğru anlaşıldığından emin olmak için yeminli tercüman bulunmasını ister. Tercümanın kimlik ve yemin belgesiyle randevuda hazır olması gerekir.',
          'Müdürlüklerin uygulamaları farklılık gösterebileceğinden, randevu öncesinde gerekli belgeleri sizinle veya emlak danışmanınızla birlikte kontrol ederiz.',
        ],
      },
      {
        title: 'Vekâletname ile tapu işlemi',
        paragraphs: [
          'Yabancı alıcı randevuya gelemiyorsa işlem vekil aracılığıyla yapılabilir. Vekâletname Türkiye’de tercüman eşliğinde noterde düzenlenebilir.',
          'Yurt dışında yabancı noterde düzenlenen vekâletname ise genellikle apostil şerhi aldıktan sonra Türkçeye çevrilip Türkiye’de noter onayına sunulur.',
        ],
      },
      {
        title: 'Sık hazırlanan belgeler',
        paragraphs: ['İşleme göre değişmekle birlikte tapu süreçlerinde en sık çevrilen belgeler şunlardır:'],
        bullets: ['Pasaport (noter onaylı tercüme)', 'Vekâletname', 'Evlilik belgesi (ortak mülkiyette)', 'Veraset ve miras belgeleri'],
      },
      {
        title: 'Emlak danışmanları için kurumsal destek',
        paragraphs: ['Düzenli olarak yabancı müşteriyle çalışan emlak ofisleri ve avukatlar, randevu tarihlerini ve belge tercümelerini doğrudan bizimle planlayabilir.'],
      },
    ],
    faqs: [
      { question: 'Tapu tercümanı hangi dillerde sağlanıyor?', answer: 'İngilizce, Arapça, Rusça, Almanca, Farsça başta olmak üzere birçok dilde tercüman planlanabilir. Dil ve tarih belirtildiğinde uygunluk kontrol edilir.' },
      { question: 'Tercüman randevuya ne kadar önce ayarlanmalı?', answer: 'Randevu tarihi belli olur olmaz bildirmeniz önerilir. Kısa süreli talepler için de uygunluk kontrol edilir.' },
      { question: 'Pasaport tercümesi tapu için yeterli mi?', answer: 'Tapu ve vergi işlemlerinde genellikle noter onaylı pasaport tercümesi istenir. Kesin şartı ilgili müdürlükten teyit edin.' },
    ],
    related: [passport, notary, apostille, abroadHub, onlineInterpreter],
  },
  {
    slug: 'yatirim-yoluyla-vatandaslik-tercume',
    kind: 'service',
    eyebrow: 'VATANDAŞLIK BAŞVURUSU',
    title: 'Yatırım Yoluyla Vatandaşlık Belge Tercümesi',
    description: 'Yatırım yoluyla Türk vatandaşlığı başvurusu için doğum, evlilik ve kimlik belgelerinin yeminli ve noter onaylı tercümesi. Avukat ve danışmanlarla koordinasyon.',
    intro: 'Yatırım yoluyla Türk vatandaşlığı başvurularında başvuru sahibi ve aile üyelerinin yabancı belgelerinin Türkçeye çevrilmesi, genellikle noter onayı ve apostil ya da konsolosluk tasdiki ile hazırlanması gerekir. Tüm dosyada isimlerin tutarlı yazılmasına özen gösteririz.',
    image: '/yp-metropol/document.webp',
    imageAlt: 'Vatandaşlık başvurusu için belge tercümesi',
    highlights: ['Doğum, evlilik ve aile belgeleri', 'Tüm dosyada tutarlı isim yazımı', 'Noter onayı ve apostil kontrolü', 'Avukat ve danışmanlarla iş birliği'],
    keywords: ['yatırım yoluyla vatandaşlık tercüme', 'türk vatandaşlığı belge tercümesi', 'vatandaşlık başvurusu tercüme', 'yabancı doğum belgesi tercümesi'],
    sections: [
      {
        title: 'Hangi belgeler çevrilir?',
        paragraphs: ['Belge listesi başvuru türüne ve güncel şartlara göre değişir. En sık çevrilen belgeler:'],
        bullets: ['Başvuru sahibi ve aile üyelerinin pasaportları', 'Doğum belgeleri', 'Evlilik belgesi', 'Varsa boşanma kararı', 'İsim değişikliği belgeleri'],
      },
      {
        title: 'İsim ve bilgi tutarlılığı',
        paragraphs: ['İsim, doğum tarihi ve doğum yeri tüm tercümelerde aynı yazılmalıdır. Pasaporttaki yazımı esas alarak dosyanın tamamında tek bir yazım kullanırız.'],
      },
      {
        title: 'Avukatınızla birlikte çalışıyoruz',
        paragraphs: ['Başvuruyu yürüten avukat veya danışman belgeleri doğrudan bize iletebilir; teslim tarihleri başvuru planına göre ayarlanır.'],
      },
    ],
    faqs: [
      { question: 'Belgelerde apostil gerekir mi?', answer: 'Yabancı belgeler genellikle düzenlendiği ülkede apostil veya konsolosluk tasdiki aldıktan sonra çevrilir. Güncel şartı avukatınızdan veya ilgili kurumdan teyit edin.' },
      { question: 'Belgeleri online gönderebilir miyim?', answer: 'Evet. Taranmış belgeleri WhatsApp veya e-posta ile gönderebilirsiniz; asıl belge gereken durumlar ayrıca bildirilir.' },
    ],
    related: [notary, apostille, passport, abroadHub, { label: 'Tapu tercümanı', href: '/tapu-tercumani' }],
  },
  {
    slug: 'ikamet-izni-belge-tercumesi',
    kind: 'service',
    eyebrow: 'İKAMET İZNİ',
    title: 'İkamet İzni Belge Tercümesi',
    description: 'Aile, öğrenci ve kısa dönem ikamet izni başvuruları için yabancı belgelerin yeminli ve noter onaylı Türkçe tercümesi. Mecidiyeköy ofis, online belge.',
    intro: 'Türkiye’de ikamet izni başvurusunda yabancı belgelerin Türkçeye çevrilmesi ve çoğu zaman noter onayıyla sunulması gerekir. YP Metropol Tercüme, aile, öğrenci ve kısa dönem ikamet izni dosyaları için gereken tercümeleri hazırlar.',
    image: '/yp-metropol/document.webp',
    imageAlt: 'İkamet izni başvurusu için belge tercümesi',
    highlights: ['Aile ve öğrenci ikamet izni belgeleri', 'Noter onaylı tercüme', 'Apostil kontrolü', 'Online belge gönderimi'],
    keywords: ['ikamet izni belge tercümesi', 'ikamet izni tercüme', 'aile ikamet izni evlilik belgesi tercümesi', 'yabancı belge noter onaylı tercüme'],
    sections: [
      {
        title: 'Sık çevrilen belgeler',
        paragraphs: ['Belge listesi ikamet izni türüne ve göç idaresinin güncel şartlarına göre değişir. En sık çevrilenler:'],
        bullets: ['Evlilik belgesi (aile ikamet izni)', 'Çocukların doğum belgeleri', 'Sabıka kaydı', 'Öğrenim ve kayıt belgeleri', 'Gelir belgeleri'],
      },
      {
        title: 'Tercüme formatı',
        paragraphs: ['Genellikle yeminli tercüman tarafından hazırlanmış ve noter onaylı tercüme istenir. Yurt dışında düzenlenen belgelerde apostil veya konsolosluk tasdiki aranabilir. Güncel şartı göç idaresinden teyit edin.'],
      },
    ],
    faqs: [
      { question: 'Tercüme ne kadar sürede hazır olur?', answer: 'Süre belge sayısı ve dile göre değişir. Belgeyi gönderdiğinizde net süre bildirilir.' },
      { question: 'Randevu tarihim yakın, acil yapılabilir mi?', answer: 'Belgenin dili ve uzunluğu incelendikten sonra mümkün olan en hızlı teslim planı paylaşılır.' },
    ],
    related: [notary, apostille, passport, abroadHub, { label: 'Yabancı evlilik işlemleri', href: '/yabanci-evlilik' }],
  },
];

export const intentSeoTitles: Record<string, string> = {
  'tapu-tercumani': 'Tapu Tercümanı – Yabancıların Tapu İşlemleri İçin Tercüman',
  'yatirim-yoluyla-vatandaslik-tercume': 'Yatırım Yoluyla Vatandaşlık Belge Tercümesi – Noter Onaylı',
  'ikamet-izni-belge-tercumesi': 'İkamet İzni Belge Tercümesi – Yeminli ve Noter Onaylı',
};
